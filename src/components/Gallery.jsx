const photos = [
  { src: "/images/gallery/alberca.jpg", alt: "Alberca rodeada de palmeras" },
  {
    src: "/images/gallery/palapa.jpg",
    alt: "Palapa junto a las canchas de tenis",
  },
  {
    src: "/images/gallery/arcoiris.jpg",
    alt: "Arcoíris sobre las canchas de tenis",
  },
  { src: "/images/gallery/jardin.jpg", alt: "Alberca con jardín y flores" },
  {
    src: "/images/gallery/edificios.jpg",
    alt: "Edificios de departamentos y alberca",
  },
  {
    src: "/images/gallery/cena.jpg",
    alt: "Cena de huéspedes junto a la alberca",
  },
];

function Gallery() {
  return (
    <section className="gallery">
      <h2>Galería</h2>
      <div className="gallery-grid">
        {photos.map((photo) => (
          <img key={photo.src} src={photo.src} alt={photo.alt} />
        ))}
      </div>
    </section>
  );
}

export default Gallery;
