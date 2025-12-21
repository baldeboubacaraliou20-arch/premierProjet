import LayoutAdmin from "../components/LayoutAdmin";

export default function Validation() {
  return (
    <LayoutAdmin>
      <h2 className="text-xl font-semibold mb-6">Validation des Chauffeurs</h2>
      <div className="bg-white rounded-xl shadow p-6">
        <p>Liste des chauffeurs en attente de validation.</p>
      </div>
    </LayoutAdmin>
  );
}
