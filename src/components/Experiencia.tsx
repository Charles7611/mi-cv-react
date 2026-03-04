const Experiencia = ({ lista }: any) => (
  <section>
    <h3 style={{ color: '#4CAF50' }}>Experiencia</h3>
    {lista.map((exp: any) => (
      <div key={exp.id} style={{ marginBottom: '20px' }}>
        <h4 style={{ color: '#2196F3', margin: '0' }}>{exp.empresa}, {exp.ubicacion} - {exp.puesto}</h4>
        <small>{exp.periodo}</small>
        <ul>
          {exp.logros.map((logro: string, index: number) => (
            <li key={index}>{logro}</li>
          ))}
        </ul>
        <p><strong>Skills:</strong> {exp.skills}</p>
      </div>
    ))}
  </section>
);
export default Experiencia;