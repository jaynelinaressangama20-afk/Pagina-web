import { Link } from 'react-router-dom'

function Navbar () {
return (
<nav className="navbar">
    <h2>Mi Pagina web</h2>
    
  <ul>
    <li><Link to="/">Inicio</Link></li>
    <li><Link to="/nosotros">Nosotros</Link></li>
    <li><Link to="/contacto">Contacto</Link></li>
  </ul>
</nav>
 );
}

export default Navbar;