<!--
  Layout principal de la aplicación.
  Encabezado fijo + área de contenido que ocupa el resto del viewport.
  La altura del header se define en app.css (--header-height) y escala por breakpoint.
-->
<script>
	import '../app.css';

	let { children } = $props();
</script>

<div class="flex h-[100dvh] w-screen flex-col overflow-hidden bg-slate-100 font-sans">
	<header class="z-30 h-[var(--header-height)] flex-shrink-0 bg-slate-900 text-white shadow-md">
		<div class="flex h-full items-center justify-between px-3 sm:px-4 md:px-6">
			<div class="flex min-w-0 items-center gap-2 sm:gap-3 md:gap-4">
				<div
					class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 sm:h-9 sm:w-9 md:h-10 md:w-10"
					aria-hidden="true"
				>
					<svg
						class="h-5 w-5 text-sky-400 sm:h-5 sm:w-5 md:h-6 md:w-6"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						><path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
						></path></svg
					>
				</div>
				<div class="min-w-0">
					<h1
						class="truncate text-sm font-bold leading-tight tracking-wide sm:text-base md:text-lg"
					>
						Plataforma Geoespacial Catastral
					</h1>
					<p class="hidden truncate text-xs text-slate-400 sm:block">
						Municipalidad Provincial de Urubamba
					</p>
				</div>
			</div>
		</div>
	</header>

	<main class="relative min-h-0 flex-grow">
		{@render children()}
	</main>
</div>
