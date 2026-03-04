const Contacto = ({ info }: any) => (
  <header>
    <h1>{info.nombre}</h1>
    <h3 style={{ color: '#4CAF50' }}>{info.puesto}</h3>
    <p>{info.direccion}<br />{info.telefono}<br />{info.email}</p>
  </header>
);
export default Contacto;