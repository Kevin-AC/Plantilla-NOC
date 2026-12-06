export default function CierreForm({ formData,  onChange, onCopy }) {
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
                <span className="text-nexus-subtle text-[11px]">NOC // IP-RAN</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* INC / CORTE FIBRA */}
                <div>
                    <label
                        htmlFor="incidente"
                        className="flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-nexus-muted mb-1.5"
                    >
                        <span className="text-nexus-lime">&gt;</span> INC / Corte Fibra
                    </label>
                    <input
                        id="incidente"
                        name="incidente"
                        type="text"
                        placeholder="INC000123456"
                        value={formData.incidente}
                        onChange={onChange}
                        className="w-full bg-nexus-input border border-nexus-border px-3.5 py-2 text-sm text-nexus-ink placeholder:text-nexus-subtle focus:outline-none focus:border-nexus-lime transition-colors"
                    />
                </div>

                {/* FME INFORMA */}
                <div>
                    <label
                        htmlFor="fmeInforma"
                        className="flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-nexus-muted mb-1.5"
                    >
                        <span className="text-nexus-lime">&gt;</span> FME Informa
                    </label>
                    <input
                        id="fmeInforma"
                        name="fmeInforma"
                        type="text"
                        placeholder="Empalme realizado y continuidad verificada..."
                        value={formData.fmeInforma}
                        onChange={onChange}
                        className="w-full bg-nexus-input border border-nexus-border px-3.5 py-2 text-sm text-nexus-ink placeholder:text-nexus-subtle focus:outline-none focus:border-nexus-lime transition-colors"
                    />
                </div>

                {/* VALIDACIONES IPRAN */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                        <label
                            htmlFor="mpls"
                            className="flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-nexus-muted mb-1.5"
                        >
                            <span className="text-nexus-lime">&gt;</span> MPLS
                        </label>
                        <input
                            id="mpls"
                            name="mpls"
                            type="text"
                            placeholder="OK"
                            value={formData.mpls}
                            onChange={onChange}
                            className="w-full bg-nexus-input border border-nexus-border px-3 py-2 text-sm text-nexus-ink placeholder:text-nexus-subtle focus:outline-none focus:border-nexus-lime transition-colors"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="arp"
                            className="flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-nexus-muted mb-1.5"
                        >
                            <span className="text-nexus-lime">&gt;</span> ARP
                        </label>
                        <input
                            id="arp"
                            name="arp"
                            type="text"
                            placeholder="OK"
                            value={formData.arp}
                            onChange={onChange}
                            className="w-full bg-nexus-input border border-nexus-border px-3 py-2 text-sm text-nexus-ink placeholder:text-nexus-subtle focus:outline-none focus:border-nexus-lime transition-colors"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="potencias"
                            className="flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-nexus-muted mb-1.5"
                        >
                            <span className="text-nexus-lime">&gt;</span> Potencias
                        </label>
                        <input
                            id="potencias"
                            name="potencias"
                            type="text"
                            placeholder="OK / -18.4 dBm"
                            value={formData.potencias}
                            onChange={onChange}
                            className="w-full bg-nexus-input border border-nexus-border px-3 py-2 text-sm text-nexus-ink placeholder:text-nexus-subtle focus:outline-none focus:border-nexus-lime transition-colors"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="vecinos"
                            className="flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-nexus-muted mb-1.5"
                        >
                            <span className="text-nexus-lime">&gt;</span> Vecinos
                        </label>
                        <input
                            id="vecinos"
                            name="vecinos"
                            type="text"
                            placeholder="OK"
                            value={formData.vecinos}
                            onChange={onChange}
                            className="w-full bg-nexus-input border border-nexus-border px-3 py-2 text-sm text-nexus-ink placeholder:text-nexus-subtle focus:outline-none focus:border-nexus-lime transition-colors"
                        />
                    </div>
                </div>

                
            </form>
        </div>
    );
}