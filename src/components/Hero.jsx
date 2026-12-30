const message = encodeURIComponent("Hola, me interesa rentar un departamento");
const whatsappUrl = `https://wa.me/526692447714?text=${message}`;

function Hero() {
  return (
    <header className="hero">
      <h1>Gaviotas Racquet Club</h1>
      <p>Departamentos en renta a 3 cuadras de la playa, en Mazatlán</p>
      <a className="button" href={whatsappUrl}>
        Consultar por WhatsApp
      </a>
    </header>
  );
}

export default Hero;
