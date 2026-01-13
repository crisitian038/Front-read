import './Navbar.css'
import logo from '../../assets/icons/logo.png' // Este import está perfecto

export default function Navbar() {
  return (
    <header>
      {/* TOP BAR - Cambié class por className */}
      <div className="header-top">
            <div className="container">
                <div className="header-top-contact">
                    <i className="fas fa-phone-alt"></i> 800 0440 189 | <i className="fas fa-envelope"></i>
                    admin@rededucativamexico.org
                </div>
                <div className="header-top-links">
                    <a href="./login.html"><i className="fas fa-user"></i> Acceso</a>
                    <button id="themeToggle" aria-label="Alternar tema"><i className="fas fa-moon"></i></button>
                </div>
            </div>
        </div>

      {/* NAVBAR */}
      <div className="header-main">
            <div className="container">
                <div className="logo-container">
                    {/* CORRECCIÓN AQUÍ: Usamos la variable {logo} y cerramos con /> */}
                    <div className="logo">
                        <img src={logo} alt="Red Educativa México logo" />
                    </div>
                    <div className="logo-text">
                        <h1>Red Educativa México</h1>
                        <span>Calidad y Evaluación Educativa</span>
                    </div>
                </div>

                <div className="mobile-menu-btn" id="mobileMenuBtn">
                    <i className="fas fa-bars"></i>
                </div>

                <nav>
                    <ul id="mainNav">
                        <li><a href="#" id="nav-inicio">Inicio</a></li>
                        <li><a href="#" id="nav-nosotros" className="active">Nosotros</a></li>
                        <li><a href="#" id="nav-servicios">Oferta Educativa</a></li>
                        <li><a href="#" id="nav-ruta286">Ruta 286</a></li>
                        <li><a href="#" id="nav-sucursales">Sucursales</a></li>
                        <li><a href="#" id="nav-noticias">Noticias</a></li>
                        <li><a href="#" id="nav-contacto">Contacto</a></li>
                    </ul>
                </nav>
            </div>
        </div>
    </header>
  )
}