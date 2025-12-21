import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DriverStyle.css";

const DriverNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const navigate = useNavigate();

  // Mettre à jour isMobile si la fenêtre change de taille
  const handleResize = () => setIsMobile(window.innerWidth <= 768);
  window.addEventListener("resize", handleResize);

  const handleLinkClick = () => setMenuOpen(false);

  const handleLogout = () => {
    // Ici tu peux supprimer token/session si nécessaire
    // localStorage.removeItem("token");
    navigate("/Login"); // Redirection vers page d'accueil
  };

  return (
    <nav className="driver-navbar">
      <div className="nav-logo">TransportPro</div>

      {/* Menu desktop / mobile */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li onClick={handleLinkClick}>Accueil</li>
        <li onClick={handleLinkClick}>Courses</li>
        <li onClick={handleLinkClick}>Historique</li>
        <li onClick={handleLinkClick}>Revenus</li>
        <li onClick={handleLinkClick}>Notifications</li>

        {isMobile && (
          <li
            className="mobile-logout"
            onClick={() => {
              handleLogout();
              handleLinkClick();
            }}
          >
            Déconnexion
          </li>
        )}
      </ul>

      {/* Hamburger */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>

      {/* Actions desktop */}
      {!isMobile && (
        <div className="nav-actions">
          <button className="logout-btn" onClick={handleLogout}>
            Déconnexion
          </button>
          <div className="profile-menu">Profil ⌄</div>
        </div>
      )}
    </nav>
  );
};

export default DriverNavbar;
