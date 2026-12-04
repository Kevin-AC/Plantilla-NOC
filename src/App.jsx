import { useState } from "react";
import NewOperatorForm from "./Components/Form";
import { PreviewPanel } from "./Components/PreviewPanel";

const INITIAL_STATE = {
  sitio: "",
  ciudad: "",
  anillo: "",
  nombreSitio: "",
  ipEquipo: "",
};

function App() {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const idSitio = formData.sitio.trim() || "[xxxxxxxx]";
  const anillo = formData.anillo.trim() || "[xxxxx]";
  const ciudad = formData.ciudad.trim() || "[xxxxxxxx]";
  const nombreSitio = formData.nombreSitio.trim() || "[xxxxxxxxx]";
  const ipEquipo = formData.ipEquipo.trim() || "[xxxxxxxxxxx]";

  const generatedText = [
    `Se presenta apertura doble con afectacion de sitio ${idSitio} en el anillo ${anillo}`,
    "",
    `Anillo: ${anillo}`,
    `Ciudad: ${ciudad}`,
    `Nombre del sitio: ${nombreSitio}`,
    `Ip: ${ipEquipo}`,
    "",
    "Contacto NOC IP-RAN",
    "Email: test@gmail.com",
    "Telefono: 323242412410",
    "Disponible 24/7",
  ].join("\n");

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
    setFormData(INITIAL_STATE);
    setCopied(false);
  };

  return (
    <main className="min-h-screen bg-nexus-void text-nexus-ink font-mono flex items-center justify-center p-6">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <NewOperatorForm
          formData={formData}
          copied={copied}
          onChange={handleChange}
          onCopy={copyToClipboard}
        />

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