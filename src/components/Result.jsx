import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "./UploadImage.css";

function Result() {
  const navigate = useNavigate();

  const data = useMemo(() => {
    try {
      const raw = sessionStorage.getItem("prediccion");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  const previewUrl = sessionStorage.getItem("previewUrl");

  // ✅ Si no hay data, NO crashea: muestra fallback.
  if (!data) {
    return (
      <div className="analysis-container">
        <div className="upload-card">
          <h2 className="module-title">📊 RESULTADOS DEL MODELO</h2>
          <p style={{ marginTop: 12 }}>
            No hay resultados guardados (quizá recargaste la página o no se completó el análisis).
          </p>
          <button className="reset-btn" onClick={() => navigate("/")}>
            Volver a analizar
          </button>
        </div>
      </div>
    );
  }

  const { resultado, severidad, confianza } = data;

  return (
    <div className="analysis-container">
      <div className="upload-card">
        <h2 className="module-title">📊 RESULTADOS DEL MODELO</h2>

        {previewUrl && <img src={previewUrl} alt="Imagen analizada" className="preview-img" />}

        <div className="result-box">
          <p><b>Clasificación:</b> {resultado ?? "—"}</p>
          {severidad ? <p><b>Severidad:</b> {severidad}</p> : null}
          <p><b>Confianza:</b> {typeof confianza === "number" ? `${confianza.toFixed(2)}%` : `${confianza ?? "—"}%`}</p>
        </div>

        <button
          className="reset-btn"
          onClick={() => {
            sessionStorage.removeItem("prediccion");
            sessionStorage.removeItem("previewUrl");
            navigate("/");
          }}
        >
          Realizar otro análisis
        </button>
      </div>
    </div>
  );
}

export default Result;
