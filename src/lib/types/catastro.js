/**
 * @file Tipos JSDoc del dominio catastral.
 * Define la estructura de los datos GeoJSON consumidos por el visor y los stores.
 */

/**
 * Atributos catastrales de un lote/predio.
 * @typedef {Object} LoteProperties
 * @property {string} id_catastral - Código único del predio (ej. "080501001001").
 * @property {string} titular - Nombre del titular; "NNN" indica titular desconocido.
 * @property {string} uso - Clasificación de uso de suelo (Residencial, Comercial, etc.).
 * @property {number} area_m2 - Superficie del predio en metros cuadrados.
 */

/**
 * Feature GeoJSON de un lote catastral.
 * @typedef {Object} LoteFeature
 * @property {'Feature'} type
 * @property {LoteProperties} properties
 * @property {{ type: 'Polygon', coordinates: number[][][] }} geometry
 */

/**
 * Colección GeoJSON con todos los lotes del catastro.
 * @typedef {Object} LotesGeoJSON
 * @property {'FeatureCollection'} type
 * @property {LoteFeature[]} features
 */

export {};
