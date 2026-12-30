const amenities = [
  { icon: "📍", title: "Zona Dorada", text: "En la mejor zona de Mazatlán" },
  {
    icon: "🏖️",
    title: "A 3 cuadras de la playa",
    text: "Llega caminando al mar",
  },
  { icon: "🏊", title: "Alberca", text: "Para disfrutar el sol todo el día" },
  {
    icon: "🎾",
    title: "5 canchas de tenis",
    text: "3 de superficie dura y 2 de arcilla",
  },
  {
    icon: "🛡️",
    title: "Comunidad segura",
    text: "Un ambiente tranquilo y familiar",
  },
  {
    icon: "🌴",
    title: "Desde 1969",
    text: "Más de 50 años recibiendo huéspedes",
  },
];

function Amenities() {
  return (
    <section className="amenities">
      <h2>Amenidades</h2>
      <div className="amenities-grid">
        {amenities.map((amenity) => (
          <div key={amenity.title} className="amenity">
            <span className="amenity-icon">{amenity.icon}</span>
            <h3>{amenity.title}</h3>
            <p>{amenity.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Amenities;
