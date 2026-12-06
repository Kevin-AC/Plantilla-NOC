import { useState } from "react";
import CrearCasoForm from "./Components/CrearCaso";
import CierreForm from "./Components/CerrarCaso";
import { PreviewPanel } from "./Components/PreviewPanel";

const INITIAL_CREAR = {
  sitio: "",
  anillo: "",
  ciudad: "",
  nombreSitio: "",
  ipEquipo: "",
};

const INITIAL_CIERRE = {
  incidente: "",
  fmeInforma: "",
  mpls: "OK",
  arp: "OK",
  potencias: "OK",
  vecinos: "OK",
};

function App() {
  const [templateType, setTemplateType] = useState("crear"); // "crear" | "cierre"
  const [crearData, setCrearData] = useState(INITIAL_CREAR);
  const [cierreData, setCierreData] = useState(INITIAL_CIERRE);
  const [copied, setCopied] = useState(false);

  const handleCrearChange = (e) => {
    const { name, value } = e.target;
    setCrearData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCierreChange = (e) => {
    const { name, value } = e.target;
    setCierreData((prev) => ({ ...prev, [name]: value }));
  };

  const generatedCrearText = [
    `Se presenta apertura doble con afectacion de sitio ${crearData.sitio.trim() || "[xxxxxxxx]"
    } en el anillo ${crearData.anillo.trim() || "[xxxxx]"}`,
    "",
    `Anillo: ${crearData.anillo.trim() || "[xxxxx]"}`,
    `Ciudad: ${crearData.ciudad.trim() || "[xxxxxxxx]"}`,
    `Nombre del sitio: ${crearData.nombreSitio.trim() || "[xxxxxxxxx]"}`,
    `Ip: ${crearData.ipEquipo.trim() || "[xxxxxxxxxxx]"}`,
    "",
    "Contacto NOC IP-RAN",
    "Email: test@gmail.com",
    "Telefono: 323242412410",
    "Disponible 24/7",
  ].join("\n");

  const generatedCierreText = [
    `- Restablecimiento corte fibra: ${cierreData.incidente.trim() || "***"}`,
    "Se observan servicios operativos.",
    "",
    `FME informa: ${cierreData.fmeInforma.trim() || ""}`.trimEnd(),
    `INC: ${cierreData.incidente.trim() || ""}`.trimEnd(),
    "Por parte de IPRAN, se realizan las siguientes validaciones:",
    "",
    `MPLS: ${cierreData.mpls.trim() || "OK"}`,
    `ARP: ${cierreData.arp.trim() || "OK"}`,
    `POTENCIAS: ${cierreData.potencias.trim() || "OK"}`,
    `VECINOS: ${cierreData.vecinos.trim() || "OK"}`,
  ].join("\n");

  const generatedText =
    templateType === "crear" ? generatedCrearText : generatedCierreText;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Error al copiar al portapapeles:", err);
    }
  };

  const handleReset = () => {
    if (templateType === "crear") {
      setCrearData(INITIAL_CREAR);
    } else {
      setCierreData(INITIAL_CIERRE);
    }
    setCopied(false);
  };

  const handleSwitchTemplate = (type) => {
    setTemplateType(type);
    setCopied(false);
  };

  return (
    <main className="min-h-screen bg-nexus-void text-nexus-ink font-mono flex flex-col items-center justify-center p-6 gap-5">
      {/* MENÚ / SELECTOR DE PLANTILLA */}
      <nav
        aria-label="Selector de plantilla"
        className="w-full max-w-4xl flex flex-wrap items-center justify-between gap-3 bg-nexus-panel border border-nexus-border px-4 py-3"
      >
        <div className="flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-nexus-muted">
          <span className="text-nexus-lime">&gt;</span>
          <span>Modo Plantilla</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleSwitchTemplate("crear")}
            className={`px-4 py-2 text-xs tracking-[0.16em] uppercase transition-colors cursor-pointer border ${templateType === "crear"
                ? "bg-nexus-lime text-nexus-void border-nexus-lime font-semibold"
                : "bg-nexus-input text-nexus-muted border-nexus-border hover:text-nexus-ink hover:border-nexus-lime/60"
              }`}
          >
            01 // Crear Caso
          </button>

          <button
            type="button"
            onClick={() => handleSwitchTemplate("cierre")}
            className={`px-4 py-2 text-xs tracking-[0.16em] uppercase transition-colors cursor-pointer border ${templateType === "cierre"
                ? "bg-nexus-lime text-nexus-void border-nexus-lime font-semibold"
                : "bg-nexus-input text-nexus-muted border-nexus-border hover:text-nexus-ink hover:border-nexus-lime/60"
              }`}
          >
            02 // Cierre
          </button>
        </div>
      </nav>

      {/* PANEL FORMULARIO + VISTA PREVIA */}
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {templateType === "crear" ? (
          <CrearCasoForm
            formData={crearData}
            
            onChange={handleCrearChange}
            onCopy={copyToClipboard}
          />
        ) : (
          <CierreForm
            formData={cierreData}
            
            onChange={handleCierreChange}
            onCopy={copyToClipboard}
          />
        )}

        <PreviewPanel
          text={generatedText}
          copied={copied}
          onCopy={copyToClipboard}
          onReset={handleReset}
        />
      </div>
    </main>
  );
}

export default App;