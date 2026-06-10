<!--
  Página principal: mapa a pantalla completa con paneles superpuestos.

  Diseño responsive:
  - Móvil (< md): buscador arriba; ficha como bottom sheet al seleccionar un lote.
  - Escritorio (≥ md): panel lateral izquierdo con buscador y ficha apilados.

  pointer-events-none en contenedores + pointer-events-auto en controles
  permite interactuar con el mapa sin bloquear clics en zonas vacías del overlay.
-->
<script>
	import VisorMapa from '$lib/components/VisorMapa.svelte';
	import Buscador from '$lib/components/Buscador.svelte';
	import FichaLateral from '$lib/components/FichaLateral.svelte';
</script>

<div class="relative h-[calc(100dvh-var(--header-height))] min-h-0 w-full overflow-hidden">
	<!-- Capa base: visor MapLibre -->
	<div class="absolute inset-0 z-0">
		<VisorMapa />
	</div>

	<!--
		Panel de controles.
		Móvil: columna full-height; ficha se empuja al fondo con mt-auto.
		Escritorio: ancho fijo lateral (min entre 420px y 38vw).
	-->
	<div
		class="pointer-events-none absolute inset-0 z-10 flex flex-col md:inset-y-0 md:left-0 md:right-auto md:w-[min(420px,38vw)] md:max-w-full md:p-4"
	>
		<!-- Buscador -->
		<div
			class="pointer-events-auto relative z-20 shrink-0 p-3 pb-0 drop-shadow-xl sm:p-4 sm:pb-0 md:p-0"
		>
			<Buscador />
		</div>

		<!-- Separador flexible solo en escritorio -->
		<div class="hidden min-h-2 flex-1 md:block" aria-hidden="true"></div>

		<!--
			Ficha lateral / bottom sheet.
			mt-auto en móvil ancla la ficha al borde inferior.
		-->
		<div
			class="pointer-events-none mt-auto w-full shrink-0 px-3 pb-[max(0.75rem,var(--safe-bottom))] pt-2 sm:px-4 md:mt-0 md:max-h-none md:flex-1 md:overflow-hidden md:px-0 md:pb-0 md:pt-4"
		>
			<FichaLateral />
		</div>
	</div>
</div>
