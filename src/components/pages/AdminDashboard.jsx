import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaCar, FaDollarSign, FaChartLine } from "react-icons/fa";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const [chauffeurs, setChauffeurs] = useState([
    { id: 1, nom: "Hamady Diallo", email: "hamady@mail.com", tel: "62000000", statut: "En attente", date: "21/12/2025" },
    { id: 2, nom: "Boubacar Baldé", email: "boubacar@mail.com", tel: "62000001", statut: "En attente", date: "21/12/2025" },
  ]);

  const [courses, setCourses] = useState([
    { id: 1, depart: "Hamdallaye", destination: "Kaloum", prix: "50 000 GNF", statut: "En cours", chauffeur: "Hamady", passager: "Bintou" },
    { id: 2, depart: "Matoto", destination: "Gbessia", prix: "40 000 GNF", statut: "Terminée", chauffeur: "Boubacar", passager: "Ali" },
  ]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => navigate("/Login");

  const handleValidateChauffeur = (id) =>
    setChauffeurs(chauffeurs.map(c => (c.id === id ? { ...c, statut: "Validé" } : c)));
  const handleRefuseChauffeur = (id) =>
    setChauffeurs(chauffeurs.map(c => (c.id === id ? { ...c, statut: "Refusé" } : c)));

  return (
    <div className="admin-dashboard">
      {/* Navbar */}
      <nav className="admin-navbar">
        <div className="nav-logo">TransportPro</div>

        <ul className={`nav-links ${menuOpen ? "active" : isMobile ? "hidden" : ""}`}>
          <li onClick={() => setMenuOpen(false)}>Accueil</li>
          <li onClick={() => setMenuOpen(false)}>Chauffeurs</li>
          <li onClick={() => setMenuOpen(false)}>Passagers</li>
          <li onClick={() => setMenuOpen(false)}>Trajets</li>
          <li onClick={() => setMenuOpen(false)}>Revenus</li>
          <li onClick={() => setMenuOpen(false)}>Rapports</li>
          {isMobile && <li className="mobile-logout" onClick={() => { handleLogout(); setMenuOpen(false); }}>Déconnexion</li>}
        </ul>

        {isMobile && (
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </div>
        )}

        {!isMobile && (
          <div className="nav-actions">
            <button className="logout-btn" onClick={handleLogout}>Déconnexion</button>
            <div className="profile-menu">Profil ⌄</div>
          </div>
        )}
      </nav>

      {/* Main */}
      <main className="main-content">
        {/* Statistiques */}
        <section className="stats-section">
          <div className="stat-card">
            <div>Chauffeurs actifs</div>
            <FaUser className="icon" />
            <div className="value">24</div>
          </div>
          <div className="stat-card">
            <div>Passagers inscrits</div>
            <FaUser className="icon" />
            <div className="value">120</div>
          </div>
          <div className="stat-card">
            <div>Courses aujourd'hui</div>
            <FaCar className="icon" />
            <div className="value">35</div>
          </div>
          <div className="stat-card">
            <div>Revenus du jour</div>
            <FaDollarSign className="icon" />
            <div className="value">1 200 000 GNF</div>
          </div>
        </section>

        {/* Validation chauffeurs */}
        <section className="chauffeurs-section">
          <h2>Chauffeurs en attente</h2>
          <table className="chauffeurs-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Email</th>
                <th>Téléphone</th>
                <th>Date</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {chauffeurs.map(c => (
                <tr key={c.id}>
                  <td data-label="Nom">{c.nom}</td>
                  <td data-label="Email">{c.email}</td>
                  <td data-label="Téléphone">{c.tel}</td>
                  <td data-label="Date">{c.date}</td>
                  <td data-label="Statut" className={c.statut === "Validé" ? "text-green" : c.statut === "Refusé" ? "text-red" : "text-yellow"}>
                    {c.statut}
                  </td>
                  <td data-label="Actions">
                    {c.statut === "En attente" && (
                      <>
                        <button className="validate-btn" onClick={() => handleValidateChauffeur(c.id)}>Valider</button>
                        <button className="refuse-btn" onClick={() => handleRefuseChauffeur(c.id)}>Refuser</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Courses récentes */}
        <section className="courses-section">
          <h2>Courses récentes</h2>
          <table className="courses-table">
            <thead>
              <tr>
                <th>Départ</th>
                <th>Destination</th>
                <th>Prix</th>
                <th>Statut</th>
                <th>Chauffeur</th>
                <th>Passager</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(c => (
                <tr key={c.id}>
                  <td data-label="Départ">{c.depart}</td>
                  <td data-label="Destination">{c.destination}</td>
                  <td data-label="Prix">{c.prix}</td>
                  <td data-label="Statut">{c.statut}</td>
                  <td data-label="Chauffeur">{c.chauffeur}</td>
                  <td data-label="Passager">{c.passager}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Actions rapides */}
        <section className="quick-actions">
          <button className="action-btn"><FaUser /> Ajouter Chauffeur</button>
          <button className="action-btn"><FaUser /> Ajouter Passager</button>
          <button className="action-btn"><FaChartLine /> Générer Rapport</button>
          <button className="action-btn">Paramètres</button>
          <button className="action-btn">Support</button>
        </section>
      </main>

      {/* Footer */}
      <footer className="admin-footer">
        © 2025 TransportPro — Tous droits réservés | Aide | Confidentialité | Conditions
      </footer>
    </div>
  );
};

export default AdminDashboard;
