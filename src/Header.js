import './Header.css';
import logo from './Logo.svg';
import Nav from './Nav';

function Header() {
  return (
    <header className="site-header section">
      <img src={logo} alt="Restaurant logo" />
      <Nav />
    </header>
  );
}

export default Header;