const Estudios = ({ lista }: any) => (
  <section>
    <h3 style={{ color: '#4CAF50' }}>Estudios</h3>
    {lista.map((edu: any) => (
      <div key={edu.id} style={{ marginBottom: '20px' }}>

        <h4 style={{ color: '#2196F3', margin: '0' }}>
          {edu.escuela}, {edu.ubicacion} - {edu.grado}
        </h4>
        <small>{edu.periodo}</small>
        
        <ul style={{ marginTop: '10px' }}>
          {edu.descripcion.map((item: string, index: number) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    ))}
  </section>
);

export default Estudios;