const WHATSAPP_NUMBER = "526692447714";

function ApartmentCard({ apartment }) {
  const message = encodeURIComponent(
    `Hola, me interesa rentar el ${apartment.name}`,
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <article className="apartment-card">
      <img src={apartment.image} alt={`Fotos del ${apartment.name}`} />
      <div className="apartment-info">
        <h3>{apartment.name}</h3>
        {apartment.guests && <p>👥 Hasta {apartment.guests} personas</p>}
        {apartment.pricePerNight && (
          <p className="price">${apartment.pricePerNight} / noche</p>
        )}
        <a
          className="button"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Preguntar disponibilidad
        </a>
      </div>
    </article>
  );
}

export default ApartmentCard;
