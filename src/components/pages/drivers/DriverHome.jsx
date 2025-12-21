import DriverNavbar from "./DriverNavbar";
import DriverFooter from "./DriverFooter";
import "./DriverStyle.css";

const DriverHome = () => {
  return (
    <>
      <DriverNavbar />

      <main className="driver-home">

        {/* Bienvenue */}
        <section className="welcome-section">
          <h1>Bienvenue, Chauffeur</h1>
          <p>Gérez vos courses et suivez vos revenus en temps réel.</p>
          <button className="primary-btn">Passer hors ligne</button>
        </section>

        {/* Statistiques */}
        <section className="stats-section">
          <div className="stat-card">
            Courses aujourd’hui <span>5</span>
          </div>
          <div className="stat-card">
            Gains du jour <span>120 000 GNF</span>
          </div>
          <div className="stat-card">
            Gains du mois <span>1 450 000 GNF</span>
          </div>
          <div className="stat-card">
            Note ⭐ <span>4.7</span>
          </div>
        </section>

        {/* Demandes */}
        <section className="requests-section">
          <h2>Demandes de courses</h2>

          <div className="request-card">
            <p><strong>Départ :</strong> Hamdallaye</p>
            <p><strong>Destination :</strong> Kaloum</p>
            <p><strong>Prix :</strong> 50 000 GNF</p>
            <div className="request-actions">
              <button className="accept-btn">Accepter</button>
              <button className="reject-btn">Refuser</button>
            </div>
          </div>

          <div className="request-card empty">
            Aucune autre demande pour le moment.
          </div>
        </section>

        {/* Actions rapides */}
        <section className="quick-actions">
          <div className="action-card">Mes courses</div>
          <div className="action-card">Revenus</div>
          <div className="action-card">Historique</div>
          <div className="action-card">Profil</div>
          <div className="action-card">Support</div>
        </section>

      </main>

      <DriverFooter />
    </>
  );
};

export default DriverHome;
