import React from 'react';

function About() {
  
  // Definición de Estilos para el Componente
  const estiloContenedor = {
    width: '90%',
    maxWidth: '850px',
    margin: '40px auto',
    padding: '30px 40px',
    backgroundColor: '#f8f9fa', // Fondo claro para documentación
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    fontFamily: 'Roboto, Arial, sans-serif',
    borderLeft: '5px solid #2980b9', // Barra lateral Azul/Acero
  };

  const estiloTitulo = {
    color: '#34495e',
    fontSize: '2.2rem',
    borderBottom: '2px solid #5d6d7e',
    paddingBottom: '10px',
    marginBottom: '25px',
    textTransform: 'uppercase',
    fontWeight: '700',
  };

  const estiloSubtitulo = {
    color: '#2980b9',
    fontSize: '1.4rem',
    marginTop: '20px',
    marginBottom: '10px',
    fontWeight: '600',
  };

  const estiloParrafo = {
    color: '#5d6d7e',
    fontSize: '1.05rem',
    lineHeight: '1.6',
    marginBottom: '15px',
  };

  const estiloLista = {
    listStyleType: 'none',
    paddingLeft: '0',
  };
  
  const estiloItemLista = {
    marginBottom: '8px',
    color: '#5d6d7e',
    fontSize: '1.05rem',
  };
  
  const estiloEtiquetaClave = {
      color: '#2c3e50',
      fontWeight: 'bold',
      marginRight: '8px',
  };

  return (
    <div style={estiloContenedor}>
      
      <h1 style={estiloTitulo}>
        MEMORIA DESCRIPTIVA DEL PROYECTO
      </h1>
      
      {/* SECCIÓN 1: IDENTIFICACIÓN ACADÉMICA */}
      <h2 style={estiloSubtitulo}>
        I. IDENTIFICACIÓN ACADÉMICA
      </h2>
      <ul style={estiloLista}>
        <li style={estiloItemLista}>
          <span style={estiloEtiquetaClave}>INSTITUCIÓN:</span> 
          Universidad Nacional de Cañete (UNDC).
        </li>
        <li style={estiloItemLista}>
          <span style={estiloEtiquetaClave}>FACULTAD/ESCUELA:</span> 
          Ingeniería de Sistemas.
        </li>
        <li style={estiloItemLista}>
          <span style={estiloEtiquetaClave}>NIVEL:</span> 
          8vo Ciclo (Octavo Ciclo Académico).
        </li>
        <li style={estiloItemLista}>
          <span style={estiloEtiquetaClave}>CURSO:</span> 
          Deep Learning.
        </li>
        <li style={estiloItemLista}>
          <span style={estiloEtiquetaClave}>TEMA CLAVE:</span> 
          Visión por Computadora y Segmentación Semántica.
        </li>
      </ul>
      
      {/* SECCIÓN 2: OBJETO Y ALCANCE DEL PROYECTO */}
      <h2 style={estiloSubtitulo}>
        II. OBJETO DEL PROYECTO
      </h2>
      <p style={estiloParrafo}>
        El presente proyecto consiste en el desarrollo de un Sistema Basado en Deep Learning (Aprendizaje Profundo) diseñado para la **detección y clasificación automatizada de grietas en pavimentos**. 
        Este sistema tiene como finalidad asistir en la evaluación de la infraestructura vial, permitiendo una identificación rápida y precisa de fallas estructurales.
      </p>

      {/* SECCIÓN 3: ESPECIFICACIONES TÉCNICAS (DEEP LEARNING) */}
      <h2 style={estiloSubtitulo}>
        III. ESPECIFICACIONES TÉCNICAS Y MODELOS
      </h2>
      <p style={estiloParrafo}>
        La metodología técnica implementada se centra en la aplicación de arquitecturas avanzadas de Redes Neuronales Convolucionales (CNN) para el análisis de imágenes de alta resolución:
      </p>
      <ul style={estiloLista}>
        <li style={estiloItemLista}>
          <span style={estiloEtiquetaClave}>MODELO DE SEGMENTACIÓN (DeepCrack):</span> 
          Utilizado como arquitectura base para la **segmentación precisa** del área de la grieta, diferenciándola del fondo del pavimento.
        </li>
        <li style={estiloItemLista}>
          <span style={estiloEtiquetaClave}>MODELO DE CLASIFICACIÓN (EfficientNet):</span> 
          Implementado para realizar una **clasificación eficiente** de las grietas detectadas (e.g., longitudinal, transversal, en bloque, piel de cocodrilo), optimizando el rendimiento computacional.
        </li>
      </ul>
      <p style={{...estiloParrafo, color: '#e74c3c', fontWeight: 'bold', borderTop: '1px dashed #ccc', paddingTop: '10px'}}>
        RESULTADO ESPERADO: Generar un informe de diagnóstico de pavimento con el tipo y la ubicación de las fallas detectadas por el modelo DL.
      </p>
      
    </div>
  );
}

export default About;