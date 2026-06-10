import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter({
			pages: 'build', // Carpeta donde se generará la web compilada
			assets: 'build',
			fallback: 'index.html', // Necesario para que GitHub Pages maneje rutas dinámicas
			precompress: false,
			strict: true
		}),
		// Si tu repositorio se llama "visor-catastral", descomenta la siguiente línea:
		// paths: { base: process.argv.includes('dev') ? '' : '/visor-catastral' }
	}
};

export default config;