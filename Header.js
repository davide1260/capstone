import logo from './Logo.svg';
import Nav from './Nav';

function Header() {
  return (
    <header>
      <img src={logo} alt="Restaurant logo" />
      <Nav />
    </header>
  );
}

export default Header;