/**
 * @file Utilidades geoespaciales para operaciones sobre geometrías GeoJSON.
 */

/**
 * Calcula el centroide aproximado de un polígono GeoJSON
 * mediante el promedio aritmético de sus vértices (excluye el punto de cierre).
 *
 * @param {number[][][]} coordinates - Anillos del polígono GeoJSON; se usa el anillo exterior [0].
 * @returns {[number, number]} Coordenadas [longitud, latitud] del centroide.
 */
export function getPolygonCentroid(coordinates) {
	const ring = coordinates[0];
	const n = ring.length - 1;
	let sumLng = 0;
	let sumLat = 0;

	for (let i = 0; i < n; i++) {
		sumLng += ring[i][0];
		sumLat += ring[i][1];
	}

	return [sumLng / n, sumLat / n];
}
