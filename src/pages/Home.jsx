import React, { useState } from "react";
import axios from "axios";

function DataAcquisitionModule() {
  const [imagenPavimento, setImagenPavimento] = useState(null);
  const [previewURL, setPreviewURL] = useState(null);
  const [analizando, setAnalizando] = useState(false);
  const [mensajeEstado, setMensajeEstado] = useState("🟢 Estado: Sistema en modo de espera.");
  const [resultadoDL, setResultadoDL] = useState(null);

  const PALETA = {
    UNIDAD_FONDO: "#f8f9fa",
    BORDE_PRINCIPAL: "#5d6d7e",
    ACCION_PRINCIPAL: "#2980b9",
    EXITO: "#2ecc71",
    ERROR: "#e74c3c",
    ADVERTENCIA: "#f39c12",
    TEXTO_OSCURO: "#2c3e50",
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMensajeEstado("❌ ERROR: Solo se aceptan imágenes.");
      setImagenPavimento(null);
      setPreviewURL(null);
      return;
    }

    setImagenPavimento(file);
    setPreviewURL(URL.createObjectURL(file));
    setResultadoDL(null);
    setMensajeEstado(`🖼 Imagen cargada: ${file.name}`);
  };

  const handleAnalizar = async (e) => {
    e.preventDefault();

    if (!imagenPavimento) {
      setMensajeEstado("❌ ERROR: Seleccione una imagen primero.");
      return;
    }

    setAnalizando(true);
    setMensajeEstado("⏳ Procesando imagen en el modelo de Deep Learning...");

    const formData = new FormData();
    formData.append("file", imagenPavimento);

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setResultadoDL(response.data);
      setMensajeEstado("✅ Análisis completado.");

    } catch (error) {
      console.error(error);
      setMensajeEstado("💥 Error al comunicarse con el modelo DL.");
    } finally {
      setAnalizando(false);
    }
  };

  const reiniciarAnalisis = () => {
    setImagenPavimento(null);
    setPreviewURL(null);
    setResultadoDL(null);
    setMensajeEstado("🟢 Estado: Sistema en modo de espera.");
  };

  return (
    <form onSubmit={handleAnalizar} style={{
      width: "90%",
      maxWidth: "750px",
      margin: "40px auto",
      padding: "40px",
      backgroundColor: PALETA.UNIDAD_FONDO,
      borderRadius: "12px",
      border: `3px solid ${PALETA.BORDE_PRINCIPAL}`,
      boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
      textAlign: "center",
      fontFamily: "Roboto, Arial, sans-serif",
    }}>

      <h3 style={{
        borderBottom: `3px solid ${PALETA.BORDE_PRINCIPAL}`,
        paddingBottom: "10px",
        marginBottom: "25px",
        fontSize: "1.6rem",
      }}>
        ⚙️ MÓDULO DE ADQUISICIÓN Y ANÁLISIS (DL)
      </h3>

      <div
        style={{
          border: imagenPavimento ? `3px solid ${PALETA.EXITO}` : `3px dashed ${PALETA.ACCION_PRINCIPAL}`,
          backgroundColor: imagenPavimento ? "#e8f6f3" : "#f4f6f8",
          padding: "40px 20px",
          marginBottom: "30px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
        onClick={() => document.getElementById("file-input").click()}
      >
        <input
          id="file-input"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: "none" }}
        />

        <p style={{ fontSize: "2.5rem" }}>{imagenPavimento ? "🖼️" : "⬆️"}</p>
        <p style={{ fontSize: "1.3rem", fontWeight: "bold" }}>
          {imagenPavimento ? "MUESTRA LISTA" : "CLIC O ARRASTRE LA MUESTRA"}
        </p>

        {previewURL && (
          <img
            src={previewURL}
            alt="preview"
            style={{
              width: "100%",
              maxWidth: "380px",
              marginTop: "15px",
              borderRadius: "8px",
              border: `2px solid ${PALETA.BORDE_PRINCIPAL}`,
            }}
          />
        )}
      </div>

      <p style={{ fontWeight: "bold", marginBottom: "15px" }}>{mensajeEstado}</p>

      {!resultadoDL && (
        <button type="submit" disabled={analizando}
          style={{
            backgroundColor: PALETA.ACCION_PRINCIPAL,
            color: "white",
            padding: "16px 40px",
            borderRadius: "8px",
            border: "none",
            fontSize: "1.3rem",
            fontWeight: "900",
            cursor: "pointer",
          }}>
          {analizando ? "🚀 PROCESANDO..." : "⚡ INICIAR ANÁLISIS DE GRIETAS"}
        </button>
      )}

      {resultadoDL && (
        <>
          <div style={{
            marginTop: "25px",
            padding: "20px",
            borderRadius: "10px",
            backgroundColor: "#eef2f4",
            border: `2px solid ${PALETA.BORDE_PRINCIPAL}`,
            textAlign: "left",
          }}>
            <h3>📊 RESULTADOS DEL MODELO</h3>
            <p><strong>Clasificación:</strong> {resultadoDL.resultado}</p>
            {resultadoDL.severidad && (
              <p><strong>Severidad:</strong> {resultadoDL.severidad}</p>
            )}
            <p><strong>Confianza:</strong> {resultadoDL.confianza}%</p>
          </div>

          <button
            type="button"
            onClick={reiniciarAnalisis}
            style={{
              marginTop: "15px",
              padding: "12px 25px",
              backgroundColor: "#5d6d7e",
              color: "white",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              fontSize: "1.1rem",
              fontWeight: "bold",
            }}
          >
            🔄 Realizar otro análisis
          </button>
        </>
      )}

    </form>
  );
}

export default DataAcquisitionModule;
