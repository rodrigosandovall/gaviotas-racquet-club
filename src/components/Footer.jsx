function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <h2>Contacto</h2>
      <p>
        WhatsApp:{" "}
        <a
          href="https://wa.me/526692447714"
          target="_blank"
          rel="noopener noreferrer"
        >
          669 244 7714
        </a>
      </p>
      <p>
        📞 Teléfono: <a href="tel:+526699135939">669 913 5939</a>
      </p>
      <p className="copyright">
        © {year} Gaviotas Racquet Club · Mazatlán, Sinaloa
      </p>
    </footer>
  );
}

export default Footer;
