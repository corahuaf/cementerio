<!--
  Panel de detalle del predio seleccionado.

  Responsive:
  - Móvil: bottom sheet con esquinas superiores redondeadas y asa visual.
  - Escritorio: tarjeta lateral con scroll interno si el contenido excede el panel.
-->
<script>
	import { loteSeleccionado } from '$lib/stores/storeCatastro.js';

	/** Deselecciona el lote activo y oculta la ficha. */
	function cerrar() {
		$loteSeleccionado = null;
	}
</script>

{#if $loteSeleccionado}
	<div
		class="pointer-events-auto flex max-h-[min(55dvh,28rem)] flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white/95 shadow-2xl backdrop-blur-md sm:max-h-[min(50dvh,26rem)] md:max-h-full md:rounded-2xl"
		role="region"
		aria-label="Detalle del predio seleccionado"
	>
		<!-- Asa visual del bottom sheet (solo móvil) -->
		<div class="flex justify-center pt-2 md:hidden" aria-hidden="true">
			<div class="h-1 w-10 rounded-full bg-slate-300"></div>
		</div>

		<div
			class="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 md:p-6"
		>
			<div class="mb-4 flex items-start justify-between gap-2 border-b border-slate-200 pb-4 sm:mb-5">
				<h2 class="text-lg font-bold text-slate-800 sm:text-xl">Detalle del Predio</h2>
				<div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
					<span
						class="hidden rounded-full bg-sky-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-sky-800 sm:inline sm:px-3 sm:text-xs"
					>
						Ficha Activa
					</span>
					<button
						type="button"
						onclick={cerrar}
						aria-label="Cerrar ficha"
						class="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 active:bg-slate-200"
					>
						<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
							><path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M6 18L18 6M6 6l12 12"
							></path></svg
						>
					</button>
				</div>
			</div>

			<div class="space-y-4 sm:space-y-6">
				<!-- Código catastral -->
				<div>
					<span class="text-xs font-bold uppercase tracking-wider text-slate-500"
						>Código de Referencia</span
					>
					<div
						class="mt-1 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:gap-3"
					>
						<svg
							class="h-5 w-5 shrink-0 text-slate-400"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							aria-hidden="true"
							><path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
							></path></svg
						>
						<p class="break-all font-mono text-base font-semibold text-slate-700 sm:text-lg">
							{$loteSeleccionado.id_catastral || 'No asignado'}
						</p>
					</div>
				</div>

				<!-- Titular -->
				<div>
					<span class="text-xs font-bold uppercase tracking-wider text-slate-500"
						>Titular Registrado</span
					>
					{#if $loteSeleccionado.titular === 'NNN'}
						<div
							class="mt-1 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-700 sm:gap-3"
						>
							<svg
								class="h-5 w-5 shrink-0"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								aria-hidden="true"
								><path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
								></path></svg
							>
							<span class="font-bold">Titular Desconocido</span>
						</div>
					{:else}
						<div
							class="mt-1 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:gap-3"
						>
							<svg
								class="h-5 w-5 shrink-0 text-slate-400"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								aria-hidden="true"
								><path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
								></path></svg
							>
							<p class="text-sm font-bold text-slate-800 sm:text-base">
								{$loteSeleccionado.titular || 'N/A'}
							</p>
						</div>
					{/if}
				</div>

				<!-- Uso y área: 1 columna en móvil pequeño, 2 en sm+ -->
				<div class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
					<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4">
						<span class="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500"
							>Uso de Suelo</span
						>
						<p class="text-sm font-semibold text-slate-800">{$loteSeleccionado.uso || 'N/A'}</p>
					</div>
					<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4">
						<span class="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500"
							>Área Total</span
						>
						<p class="text-sm font-semibold text-slate-800">
							{$loteSeleccionado.area_m2 ? `${$loteSeleccionado.area_m2} m²` : 'N/A'}
						</p>
					</div>
				</div>
			</div>
		</div>
	</div>
{/if}
