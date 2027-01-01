import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer section">
      <div className="card-grid">
        <section>
          <h2>Contact us</h2>
          <address>
            123 Example Street<br />
            <a href="tel:+10000000000">+1 000 000 0000</a><br />
            <a href="mailto:hello@example.com">hello@example.com</a>
          </address>
        </section>

        <nav aria-label="Footer navigation">
          <h2>Explore</h2>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/menu">Menu</a></li>
            <li><a href="/reservations">Reservations</a></li>
            <li><a href="/order-online">Order online</a></li>
            <li><a href="/login">Login</a></li>
          </ul>
        </nav>

        <section>
          <h2>Follow us</h2>
          <ul>
            <li><a href="https://www.instagram.com/">Instagram</a></li>
            <li><a href="https://www.facebook.com/">Facebook</a></li>
          </ul>
        </section>
      </div>
    </footer>
  );
}

export default Footer;