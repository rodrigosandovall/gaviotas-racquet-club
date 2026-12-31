const address = "Calle Ibis 502, El Dorado, 82110 Mazatlán, Sinaloa, México";
const encodedAddress = encodeURIComponent(address);

const mapUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;

function Location() {
  return (
    <section className="location">
      <h2>Ubicación</h2>
      <p>📍 {address} · A 3 cuadras de la playa</p>
      <iframe
        title="Mapa de Gaviotas Racquet Club"
        src={mapUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      ></iframe>
      <a
        className="button"
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Cómo llegar
      </a>
    </section>
  );
}

export default Location;
