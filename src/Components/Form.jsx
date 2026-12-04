export default function NewOperatorForm({ formData, copied, onChange, onCopy }) {
    const handleSubmit = async (e) => {
        e.preventDefault();
        await onCopy();
    };

    return (
        <div className="relative w-full bg-nexus-panel border border-nexus-border px-8 py-7">
            {/* Esquina neón superior izquierda */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px w-5 h-5 border-t-2 border-l-2 border-nexus-lime"
            />
            {/* Esquina neón inferior derecha */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -right-px w-5 h-5 border-b-2 border-r-2 border-nexus-lime"
            />

            {/* Encabezado */}
            <div className="flex items-center justify-between text-xs tracking-[0.16em] uppercase pb-4 mb-6 border-b border-nexus-border">
                <span className="text-nexus-ink font-medium">Plantilla Cierre</span>
                <span className="text-nexus-subtle text-[11px]">NOC // IP-RAM</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* ID SITIO */}
                <div>
                    <label
                        htmlFor="sitio"
                        className="flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-nexus-muted mb-1.5"
                    >
                        <span className="text-nexus-lime">&gt;</span> ID Sitio
                    </label>
                    <input
                        id="sitio"
                        name="sitio"
                        type="text"
                        required
                        placeholder="S1234"
                        value={formData.sitio}
                        onChange={onChange}
                        className="w-full bg-nexus-input border border-nexus-border px-3.5 py-2 text-sm text-nexus-ink placeholder:text-nexus-subtle focus:outline-none focus:border-nexus-lime transition-colors"
                    />
                </div>

                {/* ANILLO */}
                <div>
                    <label
                        htmlFor="anillo"
                        className="flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-nexus-muted mb-1.5"
                    >
                        <span className="text-nexus-lime">&gt;</span> Anillo
                    </label>
                    <input
                        id="anillo"
                        name="anillo"
                        type="text"
                        required
                        placeholder="ANILLO-SUR-02"
                        value={formData.anillo}
                        onChange={onChange}
                        className="w-full bg-nexus-input border border-nexus-border px-3.5 py-2 text-sm text-nexus-ink placeholder:text-nexus-subtle focus:outline-none focus:border-nexus-lime transition-colors"
                    />
                </div>

                {/* CIUDAD */}
                <div>
                    <label
                        htmlFor="ciudad"
                        className="flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-nexus-muted mb-1.5"
                    >
                        <span className="text-nexus-lime">&gt;</span> Ciudad
                    </label>
                    <input
                        id="ciudad"
                        name="ciudad"
                        type="text"
                        required
                        placeholder="Medellín"
                        value={formData.ciudad}
                        onChange={onChange}
                        className="w-full bg-nexus-input border border-nexus-border px-3.5 py-2 text-sm text-nexus-ink placeholder:text-nexus-subtle focus:outline-none focus:border-nexus-lime transition-colors"
                    />
                </div>

                {/* NOMBRE DEL SITIO */}
                <div>
                    <label
                        htmlFor="nombreSitio"
                        className="flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-nexus-muted mb-1.5"
                    >
                        <span className="text-nexus-lime">&gt;</span> Nombre del sitio
                    </label>
                    <input
                        id="nombreSitio"
                        name="nombreSitio"
                        type="text"
                        required
                        placeholder="Estación Central"
                        value={formData.nombreSitio}
                        onChange={onChange}
                        className="w-full bg-nexus-input border border-nexus-border px-3.5 py-2 text-sm text-nexus-ink placeholder:text-nexus-subtle focus:outline-none focus:border-nexus-lime transition-colors"
                    />
                </div>

                {/* IP */}
                <div>
                    <label
                        htmlFor="ipEquipo"
                        className="flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-nexus-muted mb-1.5"
                    >
                        <span className="text-nexus-lime">&gt;</span> IP de equipo
                    </label>
                    <input
                        id="ipEquipo"
                        name="ipEquipo"
                        type="text"
                        required
                        placeholder="172.16.45.10"
                        value={formData.ipEquipo}
                        onChange={onChange}
                        className="w-full bg-nexus-input border border-nexus-border px-3.5 py-2 text-sm text-nexus-ink placeholder:text-nexus-subtle focus:outline-none focus:border-nexus-lime transition-colors"
                    />
                </div>

                {/* Enviar y copiar */}
                <button
                    type="submit"
                    className="w-full bg-nexus-lime hover:bg-nexus-lime-bright text-nexus-void font-semibold text-xs tracking-[0.18em] uppercase py-3.5 mt-2 transition-colors cursor-pointer"
                >
                    {copied ? "Copiado ✓" : "Copiar"}
                </button>
            </form>
        </div>
    );
}