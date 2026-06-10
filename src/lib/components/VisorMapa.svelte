<!--
  Visor de mapa interactivo con MapLibre GL.

  Responsabilidades:
  - Cargar y renderizar el GeoJSON de lotes catastrales.
  - Gestionar capas de relleno, borde y resaltado del lote activo.
  - Sincronizar clics del mapa con el store loteSeleccionado.
  - Redimensionar el mapa al cambiar el tamaño de la ventana (responsive).

  MapLibre se importa dinámicamente para reducir el bundle inicial.
-->
<script>
	import { onMount } from 'svelte';
	import { loteSeleccionado, instanciaMapa, mapaData } from '$lib/stores/storeCatastro.js';
	import { MAPA_CONFIG } from '$lib/config/mapa.js';
	import { base } from '$app/paths';

	/** Contenedor DOM donde MapLibre monta el canvas WebGL. */
	/** @type {HTMLDivElement} */
	let mapContainer;

	/** Filtro MapLibre que no coincide con ningún lote (estado sin selección). */
	/** @type {import('maplibre-gl').FilterSpecification} */
	const FILTRO_VACIO = ['==', 'id_catastral', ''];

	onMount(() => {
		/** @type {import('maplibre-gl').Map | undefined} */
		let map;
		/** @type {(() => void) | null} */
		let unsubscribeLote = null;

		/**
		 * Actualiza los filtros de las capas de resaltado según el lote seleccionado.
		 * @param {import('$lib/types/catastro.js').LoteProperties | null} lote
		 */
		function actualizarResaltado(lote) {
			if (!map) return;

			const { rellenoActivo, bordeActivo } = MAPA_CONFIG.capas;

			/** @type {import('maplibre-gl').FilterSpecification} */
			const filtro = lote?.id_catastral
				? ['==', 'id_catastral', lote.id_catastral]
				: FILTRO_VACIO;

			map.setFilter(rellenoActivo, filtro);
			map.setFilter(bordeActivo, filtro);
		}

		/** Recalcula dimensiones del canvas cuando cambia el tamaño del viewport. */
		function manejarResize() {
			map?.resize();
		}

		(async () => {
			const maplibregl = (await import('maplibre-gl')).default;
			await import('maplibre-gl/dist/maplibre-gl.css');

			map = new maplibregl.Map({
				container: mapContainer,
				style: MAPA_CONFIG.estilo,
				center: MAPA_CONFIG.centro,
				zoom: MAPA_CONFIG.zoomInicial,
				pitch: 0
			});

			$instanciaMapa = map;
			window.addEventListener('resize', manejarResize);
			window.addEventListener('orientationchange', manejarResize);

			map.on('load', async () => {
				const mapa = map;
				if (!mapa) return;

				const { fuente, capas, geojsonUrl } = MAPA_CONFIG;

				try {
					const response = await fetch(`${base}/data/lotes.geojson`);

					if (!response.ok) {
						throw new Error(`HTTP ${response.status}: ${response.statusText}`);
					}

					const data = await response.json();
					$mapaData = data;

					mapa.addSource(fuente, { type: 'geojson', data });

					// Capa base: relleno semitransparente
					mapa.addLayer({
						id: capas.relleno,
						type: 'fill',
						source: fuente,
						paint: {
							'fill-color': '#0ea5e9',
							'fill-opacity': 0.15
						}
					});

					// Capa base: contorno de lotes
					mapa.addLayer({
						id: capas.borde,
						type: 'line',
						source: fuente,
						paint: {
							'line-color': '#0284c7',
							'line-width': 1
						}
					});

					// Capa activa: relleno resaltado (controlada por filtro)
					mapa.addLayer({
						id: capas.rellenoActivo,
						type: 'fill',
						source: fuente,
						paint: {
							'fill-color': '#f59e0b',
							'fill-opacity': 0.5
						},
						filter: FILTRO_VACIO
					});

					// Capa activa: borde resaltado
					mapa.addLayer({
						id: capas.bordeActivo,
						type: 'line',
						source: fuente,
						paint: {
							'line-color': '#b45309',
							'line-width': 3
						},
						filter: FILTRO_VACIO
					});

					// Clic en un lote: seleccionar
					mapa.on('click', capas.relleno, (e) => {
						if (e.features?.length) {
							$loteSeleccionado = /** @type {import('$lib/types/catastro.js').LoteProperties} */ (
								e.features[0].properties
							);
						}
					});

					// Clic fuera de lotes: deseleccionar
					mapa.on('click', (e) => {
						const features = mapa.queryRenderedFeatures(e.point, { layers: [capas.relleno] });
						if (features.length === 0) {
							$loteSeleccionado = null;
						}
					});

					mapa.on('mouseenter', capas.relleno, () => {
						mapa.getCanvas().style.cursor = 'pointer';
					});
					mapa.on('mouseleave', capas.relleno, () => {
						mapa.getCanvas().style.cursor = '';
					});

					unsubscribeLote = loteSeleccionado.subscribe(actualizarResaltado);
					manejarResize();
				} catch (error) {
					console.error('Error cargando el archivo GeoJSON:', error);
				}
			});
		})();

		return () => {
			window.removeEventListener('resize', manejarResize);
			window.removeEventListener('orientationchange', manejarResize);
			unsubscribeLote?.();
			map?.remove();
			$instanciaMapa = null;
		};
	});
</script>

<div
	bind:this={mapContainer}
	class="h-full w-full touch-pan-x touch-pan-y bg-slate-100"
	role="application"
	aria-label="Mapa catastral interactivo"
></div>
