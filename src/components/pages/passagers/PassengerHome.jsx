import PassengerNavbar from "./PassengerNavbar";
import PassengerFooter from "./PassengerFooter";
import "./PassengerStyle.css";

const PassengerHome = () => {
  return (
    <>
      <PassengerNavbar />

      <main className="passenger-home">

        {/* Bienvenue */}
        <section className="welcome-section">
          <h1>Bienvenue, Passager</h1>
          <p>Gérez vos trajets et suivez vos demandes en temps réel.</p>
          <button className="primary-btn">Nouvelle demande</button>
        </section>

        {/* Types de transport */}
        <section className="transport-types">
          <h2>Types de transport</h2>
          <div className="transport-cards">
            <div className="transport-card">Transport de personnes</div>
            <div className="transport-card">Transport de marchandises</div>
            <div className="transport-card">Transport en groupe</div>
            <div className="transport-card">Transport express</div>
          </div>
        </section>

        {/* Tableau de bord rapide */}
        <section className="dashboard-section">
          <div className="dashboard-card">Transports en cours <span>2</span></div>
          <div className="dashboard-card">Transports planifiés <span>3</span></div>
          <div className="dashboard-card">Transports terminés <span>15</span></div>
          <div className="dashboard-card">Dépenses ce mois <span>2 500 000 GNF</span></div>
        </section>

        {/* Exemples de demandes */}
        <section className="requests-section">
          <h2>Demandes récentes</h2>

          <div className="request-card">
            <p><strong>Départ :</strong> Hamdallaye</p>
            <p><strong>Destination :</strong> Kaloum</p>
            <p><strong>Prix :</strong> 50 000 GNF</p>
            <div className="request-actions">
              <button className="status-btn accepted">Accepté</button>
              <button className="status-btn pending">En attente</button>
            </div>
          </div>

          <div className="request-card empty">
            Aucune autre demande pour le moment.
          </div>
        </section>

        {/* Actions rapides */}
        <section className="quick-actions">
          <div className="action-card">Mes trajets</div>
          <div className="action-card">Paiements</div>
          <div className="action-card">Historique</div>
          <div className="action-card">Profil</div>
          <div className="action-card">Support</div>
        </section>

      </main>

      <PassengerFooter />
    </>
  );
};

export default PassengerHome;
