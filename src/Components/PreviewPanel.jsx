export function PreviewPanel({ text, copied, onCopy, onReset }) {
    return (
        <section className="relative w-full h-auto bg-nexus-panel border border-nexus-border px-8 py-7">
            {/* Esquinas neón inversas para equilibrar visualmente con el formulario */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -right-px w-5 h-5 border-t-2 border-r-2 border-nexus-lime"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -left-px w-5 h-5 border-b-2 border-l-2 border-nexus-lime"
            />

            <div>
                {/* Encabezado */}
                <div className="flex items-center justify-between text-xs tracking-[0.16em] uppercase pb-4 mb-6 border-b border-nexus-border">
                    <span className="text-nexus-ink font-medium">Vista Previa</span>
                    <span className="text-nexus-lime text-[11px]">
                        {copied ? "Copiado ✓" : "Listo"}
                    </span>
                </div>

                {/* Bloque de salida */}
                <div className="bg-nexus-input border border-nexus-border p-4 min-h-[240px]">
                    <pre className="whitespace-pre-wrap break-words text-sm text-nexus-ink leading-relaxed font-mono">
                        {text}
                    </pre>
                </div>
            </div>

            {/* Acciones */}
            <div className="mt-6 flex items-center gap-3">
                <button
                    type="button"
                    onClick={onCopy}
                    className="flex-1 bg-nexus-lime hover:bg-nexus-lime-bright text-nexus-void font-semibold text-xs tracking-[0.18em] uppercase py-3.5 transition-colors cursor-pointer"
                >
                    {copied ? "Copiado al portapapeles" : "Copiar texto"}
                </button>

                <button
                    type="button"
                    onClick={onReset}
                    className="px-4 py-3.5 border border-nexus-border hover:border-nexus-lime text-nexus-muted hover:text-nexus-ink text-xs tracking-[0.14em] uppercase transition-colors cursor-pointer"
                >
                    Limpiar
                </button>
            </div>
        </section>
    );
}