/**
 * @file Stores globales de estado del catastro.
 *
 * Comparten datos entre el visor de mapa, el buscador y la ficha lateral.
 * Se usan stores clásicos de Svelte para interoperar con MapLibre (callbacks imperativos).
 *
 * @module storeCatastro
 */

import { writable } from 'svelte/store';

/** @typedef {import('$lib/types/catastro.js').LotesGeoJSON} LotesGeoJSON */
/** @typedef {import('$lib/types/catastro.js').LoteProperties} LoteProperties */

/** GeoJSON completo cargado desde `/data/lotes.geojson`. Null hasta que el mapa termina de cargar. */
/** @type {import('svelte/store').Writable<LotesGeoJSON | null>} */
export const mapaData = writable(null);

/** Lote actualmente seleccionado (clic en mapa o resultado de búsqueda). Null si no hay selección. */
/** @type {import('svelte/store').Writable<LoteProperties | null>} */
export const loteSeleccionado = writable(null);

/** Referencia a la instancia activa de MapLibre; usada para flyTo y resize. Null fuera del ciclo de vida del mapa. */
/** @type {import('svelte/store').Writable<import('maplibre-gl').Map | null>} */
export const instanciaMapa = writable(null);
