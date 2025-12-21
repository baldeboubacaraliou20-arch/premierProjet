import LayoutAdmins from "./LayoutAdmin";



export default function DashboardAdmin() {
  return (
    <LayoutAdmins>
      {/* KPI */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { title: "Chauffeurs actifs", value: 42 },
          { title: "Passagers", value: 320 },
          { title: "Entreprises", value: 18 },
          { title: "Trajets aujourd’hui", value: 96 },
        ].map((kpi, i) => (
          <div key={i} className="bg-white rounded-xl shadow p-6 text-center">
            <p className="text-gray-500">{kpi.title}</p>
            <h3 className="text-3xl font-bold text-blue-600 mt-2">{kpi.value}</h3>
          </div>
        ))}
      </div>

      {/* Activité & Alertes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-semibold mb-4">Activité récente</h3>
          <ul className="space-y-3 text-sm">
            <li>🆕 Chauffeur inscrit</li>
            <li>🏢 Entreprise enregistrée</li>
            <li>🚗 Véhicule ajouté</li>
          </ul>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-semibold mb-4">Alertes</h3>
          <ul className="space-y-3 text-sm">
            <li className="text-orange-600">⚠ Chauffeur non validé</li>
            <li className="text-red-600">⛔ Document expiré</li>
          </ul>
        </div>
      </div>

      {/* Tableau */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="font-semibold mb-4">Dernières opérations</h3>
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Type</th>
              <th className="p-2 text-left">Utilisateur</th>
              <th className="p-2 text-left">Statut</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="p-2">20/12/2025</td>
              <td className="p-2">Inscription</td>
              <td className="p-2">Chauffeur</td>
              <td className="p-2 text-green-600">Validé</td>
            </tr>
          </tbody>
        </table>
      </div>
    </LayoutAdmins>
  );
}
