import React, { useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./UploadImage.css";

function UploadImage() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mensajeEstado, setMensajeEstado] = useState("🟢 Estado: Sistema en modo de espera.");
  const [error, setError] = useState(null);

  const inputRef = useRef(null);
  const navigate = useNavigate();

  const selectImage = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;

    if (!f.type.startsWith("image/")) {
      setError("❌ Solo se aceptan archivos de imagen.");
      setFile(null);
      setPreview(null);
      return;
    }

    setError(null);
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setMensajeEstado("✅ Imagen lista para análisis.");
  };

  const analyze = async () => {
    if (!file) {
      setError("Selecciona una imagen primero");
      return;
    }

    setLoading(true);
    setError(null);
    setMensajeEstado("🟡 Analizando imagen...");

    const formData = new FormData();
    formData.append("file", file); // ✅ IMPORTANTE: 'file'

    try {
      const res = await axios.post("http://127.0.0.1:5000/predict", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Guardar resultado para la página /result
      sessionStorage.setItem("prediccion", JSON.stringify(res.data));
      // Guardar preview para mostrar en /result
      sessionStorage.setItem("previewUrl", preview);

      setMensajeEstado("✅ Análisis completado.");
      navigate("/result");
    } catch (err) {
      console.error(err);
      setError("❌ Error al conectar con el backend. Verifica que Flask esté en http://127.0.0.1:5000");
      setMensajeEstado("🔴 Error en el análisis.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analysis-container">
      <div className="upload-card">
        <h2 className="module-title">⚙️ MÓDULO DE ADQUISICIÓN Y ANÁLISIS (DL)</h2>

        <div className={`dropzone ${preview ? "ready" : ""}`} onClick={() => inputRef.current?.click()}>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/tiff,image/webp"
            onChange={selectImage}
            style={{ display: "none" }}
          />

          {!preview ? (
            <>
              <div className="drop-icon">⬆️</div>
              <div className="drop-title">CLIC O ARRASTRE LA MUESTRA</div>
              <div className="drop-subtitle">** requisito DL: imágenes JPG, PNG, TIFF **</div>
            </>
          ) : (
            <>
              <div className="drop-title">MUESTRA LISTA</div>
              <div className="drop-subtitle">** requisito DL: imágenes JPG, PNG, TIFF **</div>
              <img src={preview} alt="preview" className="preview-img" />
            </>
          )}
        </div>

        <div className={`status ${error ? "status-error" : loading ? "status-loading" : "status-ok"}`}>
          {error ? error : mensajeEstado}
        </div>

        <button className="analyze-btn" onClick={analyze} disabled={loading || !file}>
          {loading ? "🚀 EJECUTANDO..." : "⚡ INICIAR ANÁLISIS DE GRIETAS"}
        </button>
      </div>
    </div>
  );
}

export default UploadImage;
