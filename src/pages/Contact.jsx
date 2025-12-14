import React from 'react';

function Contact() {
  
  // Lista de integrantes del equipo
  const integrantes = [
    { nombre: 'Quispe Romaní Angela Isabel', rol: 'Líder de Documentación y QA' },
    { nombre: 'Sotomayor Chavez Victor Marcelo', rol: 'Desarrollador Frontend/UX' },
    { nombre: 'Fernandez Asto Jhossep Dilson', rol: 'Desarrollador Backend/API' },
    { nombre: 'Castañeda Caycho Gian Marco', rol: 'Especialista en Modelos DL/MLOps' },
  ];

  // Definición de Estilos
  const estiloContenedor = {
    width: '90%',
    maxWidth: '750px',
    margin: '40px auto',
    padding: '30px 40px',
    backgroundColor: '#f8f9fa', 
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    fontFamily: 'Roboto, Arial, sans-serif',
    borderTop: '5px solid #2980b9', // Barra superior azul
  };

  const estiloTitulo = {
    color: '#34495e',
    fontSize: '2rem',
    borderBottom: '2px solid #5d6d7e',
    paddingBottom: '10px',
    marginBottom: '25px',
    textTransform: 'uppercase',
    fontWeight: '700',
    textAlign: 'center',
  };

  const estiloEquipoLista = {
    listStyleType: 'none',
    padding: '0',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px', // Espacio vertical entre cada miembro
  };

  const estiloMiembro = {
    backgroundColor: '#ecf0f1',
    padding: '15px 20px',
    borderRadius: '6px',
    borderLeft: '5px solid #1abc9c', // Barra de identificación verde (Equipo)
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  };

  const estiloNombre = {
    color: '#2c3e50',
    fontSize: '1.15rem',
    fontWeight: '600',
    flexGrow: '1',
  };

  const estiloRol = {
    color: '#2980b9', // Azul para destacar el rol técnico
    fontSize: '0.95rem',
    fontWeight: 'bold',
    backgroundColor: '#d6e9f8',
    padding: '5px 10px',
    borderRadius: '4px',
    minWidth: '150px',
    textAlign: 'center',
  };

  const estiloInformacionAdicional = {
    marginTop: '25px',
    paddingTop: '15px',
    borderTop: '1px dashed #bdc3c7',
    color: '#5d6d7e',
    fontSize: '1rem',
    textAlign: 'center',
  };

  return (
    <div style={estiloContenedor}>
      
      <h1 style={estiloTitulo}>
        IDENTIFICACIÓN DEL EQUIPO TÉCNICO
      </h1>
      
      <p style={{...estiloInformacionAdicional, marginTop: '0', borderTop: 'none', marginBottom: '30px'}}>
        Alumnos de Ingeniería de Sistemas (8vo Ciclo) de la Universidad Nacional de Cañete, responsables del desarrollo del **Sistema DL para Grietas en Pavimentos**.
      </p>

      <ul style={estiloEquipoLista}>
        {integrantes.map((miembro, index) => (
          <li key={index} style={estiloMiembro}>
            <span style={estiloNombre}>
              {miembro.nombre}
            </span>
            <span style={estiloRol}>
              {miembro.rol}
            </span>
          </li>
        ))}
      </ul>
      
      <div style={estiloInformacionAdicional}>
        <p>
          Para consultas académicas sobre el proyecto, por favor dirigirse a la coordinación del curso de **Deep Learning** (8vo Ciclo).
        </p>
      </div>
      
    </div>
  );
}

export default Contact;