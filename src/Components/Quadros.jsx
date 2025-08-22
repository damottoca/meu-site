function Quadros() {
  const estilo = {
    backgroundColor: '#d77',
    width: '100px',
    height: '100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '10px',
    fontSize: '24px',
    color: 'white',
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '10px',
    }}>
      <div style={estilo}>1</div>
      <div style={estilo}>2</div>
      <div style={estilo}>3</div>
      <div style={estilo}>4</div>
    </div>
  );
}
export default Quadros;
