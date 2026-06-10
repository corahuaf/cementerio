/**
 * Configuración centralizada del visor MapLibre.
 * Modificar estos valores para cambiar la vista inicial o la fuente de datos.
 */
export const MAPA_CONFIG = {
	/** URL del estilo base (Carto Positron) */
	estilo: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
	/** Centro inicial [longitud, latitud] — Urubamba, Cusco */
	centro: /** @type {[number, number]} */ ([-72.116, -13.304]),
	/** Nivel de zoom al cargar el mapa */
	zoomInicial: 17,
	/** Zoom al seleccionar un lote desde la búsqueda */
	zoomSeleccion: 19,
	/** Ruta del GeoJSON de lotes (carpeta static/) */
	geojsonUrl: '/data/lotes.geojson',
	/** IDs de capas del mapa */
	capas: {
		relleno: 'lotes-fill',
		borde: 'lotes-borders',
		rellenoActivo: 'lotes-highlighted-fill',
		bordeActivo: 'lotes-highlighted-border'
	},
	/** Fuente GeoJSON registrada en el mapa */
	fuente: 'lotes-catastrales'
};
