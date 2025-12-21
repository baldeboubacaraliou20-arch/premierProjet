import { FaCar, FaRoute, FaUsers, FaFileAlt, FaCog } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const DriverHome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 pt-24 px-4">
      
      {/* Titre */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          👋 Bienvenue, Chauffeur
        </h1>
        <p className="text-gray-600 mt-2">
          Gérez vos trajets, véhicules et passagers depuis votre tableau de bord.
        </p>
      </div>

      {/* Cartes statistiques */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Trajets" value="12" icon={<FaRoute />} />
        <StatCard title="Véhicules" value="2" icon={<FaCar />} />
        <StatCard title="Passagers" value="45" icon={<FaUsers />} />
        <StatCard title="Documents" value="5" icon={<FaFileAlt />} />
      </div>

      {/* Actions principales */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Actions rapides
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <ActionCard
            title="Mes Trajets"
            description="Voir et gérer vos trajets"
            icon={<FaRoute />}
            onClick={() => navigate("/driver-trips")}
          />

          <ActionCard
            title="Mes Véhicules"
            description="Gérer vos véhicules enregistrés"
            icon={<FaCar />}
            onClick={() => navigate("/driver-vehicles")}
          />

          <ActionCard
            title="Passagers"
            description="Consulter vos passagers"
            icon={<FaUsers />}
            onClick={() => navigate("/driver-passengers")}
          />

          <ActionCard
            title="Documents"
            description="Permis, carte grise, assurances"
            icon={<FaFileAlt />}
            onClick={() => navigate("/driver-documents")}
          />

          <ActionCard
            title="Paramètres"
            description="Modifier vos informations"
            icon={<FaCog />}
            onClick={() => navigate("/driver-settings")}
          />

        </div>
      </div>
    </div>
  );
};

/* Carte statistique */
const StatCard = ({ title, value, icon }) => (
  <div className="bg-white shadow rounded-lg p-5 flex items-center gap-4">
    <div className="text-blue-600 text-3xl">{icon}</div>
    <div>
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

/* Carte action */
const ActionCard = ({ title, description, icon, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white shadow rounded-lg p-6 cursor-pointer hover:shadow-lg transition"
  >
    <div className="text-blue-600 text-3xl mb-4">{icon}</div>
    <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
    <p className="text-gray-600 text-sm mt-1">{description}</p>
  </div>
);

export default DriverHome;
