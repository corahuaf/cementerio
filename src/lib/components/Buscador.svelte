<!--
  Buscador de lotes catastrales.

  Filtra en tiempo real por código catastral o titular.
  Al seleccionar un resultado: actualiza el store, limpia la búsqueda
  y centra el mapa en el centroide del polígono.
-->
<script>
	import { mapaData, loteSeleccionado, instanciaMapa } from '$lib/stores/storeCatastro.js';
	import { MAPA_CONFIG } from '$lib/config/mapa.js';
	import { getPolygonCentroid } from '$lib/utils/geo.js';

	/** Texto ingresado por el usuario en el campo de búsqueda. */
	let textoBusqueda = $state('');

	/** Resultados filtrados (máximo 5 coincidencias). */
	/** @type {import('$lib/types/catastro.js').LoteFeature[]} */
	let resultados = $state([]);

	/** Máximo de sugerencias mostradas en el dropdown. */
	const MAX_RESULTADOS = 5;

	/**
	 * Filtra los features del GeoJSON según el texto de búsqueda.
	 * Coincide parcialmente (case-insensitive) en id_catastral y titular.
	 */
	function buscar() {
		if (textoBusqueda.trim() === '' || !$mapaData) {
			resultados = [];
			return;
		}

		const query = textoBusqueda.toLowerCase();

		resultados = $mapaData.features
			.filter((feature) => {
				const props = feature.properties;
				const idMatch = props.id_catastral?.toLowerCase().includes(query) ?? false;
				const titularMatch = props.titular?.toLowerCase().includes(query) ?? false;

				return idMatch || titularMatch;
			})
			.slice(0, MAX_RESULTADOS);
	}

	/**
	 * Selecciona un lote del dropdown y navega el mapa hacia él.
	 * @param {import('$lib/types/catastro.js').LoteFeature} feature
	 */
	function seleccionarResultado(feature) {
		$loteSeleccionado = feature.properties;
		resultados = [];
		textoBusqueda = '';

		if ($instanciaMapa && feature.geometry.type === 'Polygon') {
			$instanciaMapa.flyTo({
				center: getPolygonCentroid(feature.geometry.coordinates),
				zoom: MAPA_CONFIG.zoomSeleccion,
				essential: true,
				duration: 2000
			});
		}
	}

	/**
	 * Etiqueta legible del titular; traduce el marcador "NNN".
	 * @param {string | undefined} titular
	 */
	function etiquetaTitular(titular) {
		return titular === 'NNN' ? 'Titular Desconocido' : titular;
	}
</script>

<div class="relative z-10 w-full">
	<label class="sr-only" for="buscador-catastral">Buscar lote catastral</label>
	<div
		class="flex min-h-11 items-center overflow-hidden rounded-xl border border-gray-300 bg-white shadow-sm focus-within:border-transparent focus-within:ring-2 focus-within:ring-sky-700 sm:rounded-lg"
	>
		<div class="shrink-0 pl-3 text-gray-500 sm:pl-4" aria-hidden="true">
			<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
				><path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
				></path></svg
			>
		</div>
		<input
			id="buscador-catastral"
			type="search"
			bind:value={textoBusqueda}
			oninput={buscar}
			placeholder="Buscar código o titular..."
			autocomplete="off"
			class="w-full min-w-0 py-3 pl-2 pr-3 text-base text-gray-700 outline-none sm:text-sm"
		/>
	</div>

	{#if resultados.length > 0}
		<ul
			role="listbox"
			aria-label="Resultados de búsqueda"
			class="absolute z-50 mt-1 max-h-[min(16rem,40dvh)] w-full overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-xl sm:max-h-60 sm:rounded-lg"
		>
			{#each resultados as feature (feature.properties.id_catastral)}
				<li class="border-b last:border-b-0" role="option" aria-selected="false">
					<button
						type="button"
						class="block min-h-11 w-full cursor-pointer px-3 py-3 text-left transition-colors hover:bg-gray-50 focus:bg-gray-100 focus:outline-none active:bg-gray-100 sm:px-3"
						onclick={() => seleccionarResultado(feature)}
					>
						<span class="block font-bold text-sky-900 sm:inline">
							{feature.properties.id_catastral || 'Sin Código'}
						</span>
						<span class="mt-0.5 block text-sm text-gray-600 sm:mt-0 sm:inline sm:pl-1">
							{#if feature.properties.id_catastral}
								<span class="hidden sm:inline">- </span>
							{/if}
							{etiquetaTitular(feature.properties.titular)}
						</span>
					</button>
				</li>
			{/each}
		</ul>
	{/if}
</div>
