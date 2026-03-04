import Contacto from './components/Contacto';
import Estudios from './components/Estudios';
import Experiencia from './components/Experiencia';

function App() {
  const persona = {
    nombre: "José Carlos García Mora",
    puesto: "Junior Frontend Developer",
    direccion: "Av. Universidad #333, Colima, CP 28040",
    telefono: "(313) 123-4567",
    email: "garcia@ucol.mx",
    github: "https://github.com/Charles7611?tab=repositories"
  };

  const educacion = [
    {
      id: 1,
      escuela: "Facultad de Ingeniería Civil",
      ubicacion: "Coquimatlán",
      grado: "Ing. Civil",
      periodo: "Agosto 2014 a Junio 2019",
      descripcion: ["Integrante de equipo de futbol que participó en el torneo universitario",
        "Clasificado y participante en las Olimpiadas Nacionales de ingeniería Civil",
        "Participante en el programa de veranos de investigación, colaborando en proyectos científicos",
        "Instructor de clases de apoyo en Matemáticas y Física"
      ]
    }
  ];

  const empleos = [
    {
      id: 1,
      empresa: "Altho proyecto",
      ubicacion: "Manzanillo",
      puesto: "Residente de obra",
      periodo: "Junio 2020 a enero 2022",
      logros: ["Residente de obra de proyecto de tablaroca condominio Ponto Horizonte", "Proyectista remodelación de oficinas Cima Shipping", "Proyectista proyecto casa-habitación"],
      skills: "Dominio de normativas, interpretación y diseño de planos, presupuesto y costos, control de calidad, gestión de equipos"
    },
    {
      id: 2,
      empresa: "H. Ayuntamiento de Manzanillo",
      ubicacion: "Manzanillo",
      puesto: "supervisor de obra",
      periodo: "Febrero 2022 a Abril 2024",
      logros: ["Residente de obra de infraestructura crítica del municipio de Manzanillo"],
      skills: "Dominio de normativas, interpretación y diseño de planos, presupuesto y costos, control de calidad, gestión de equipos"
    }
  ];

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: 'auto', fontFamily: 'Arial' }}>
      <Contacto info={persona} />
      <hr />
      <Estudios lista={educacion} />
      <Experiencia lista={empleos} />
      
      <section style={{ marginTop: '30px' }}>
        <h3 style={{ color: '#4CAF50' }}>Across the Internet</h3>
        <p>
          <strong>GitHub: </strong>
          <a 
            href={persona.github} 
            target="_blank" 
            rel="noopener noreferrer" 
            style={{ color: '#2196F3', textDecoration: 'none' }}
          >
            {persona.github}
          </a>
        </p>
      </section>
    </div>
  );
}

export default App;
