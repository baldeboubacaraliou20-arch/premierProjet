import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaBuilding,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaBoxes,
  FaUsers,
  FaSignInAlt,
} from "react-icons/fa";

const RegisterPassenger = () => {
  const navigate = useNavigate();

  const [typePassager, setTypePassager] = useState("individuel");
  const [activite, setActivite] = useState("");
  const [formData, setFormData] = useState({
    nom: "",
    entreprise: "",
    email: "",
    telephone: "",
    password: "",
    typeMarchandise: "",
    poids: "",
    effectif: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const passengerData = {
      role: "passager",
      typePassager,
      activite: typePassager === "entreprise" ? activite : "personnel",
      ...formData,
    };

    console.log("Inscription passager :", passengerData);

    alert("Inscription réussie !");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            
            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

                <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
                    Inscription Passager
                </h2>

                {/* Type de passager */}
                <div className="flex gap-4 mb-6">
                    <button
                        type="button"
                        onClick={() => setTypePassager("individuel")}
                        className={`flex-1 p-3 rounded flex items-center justify-center gap-2
                            ${typePassager === "individuel"
                            ? "bg-blue-600 text-white"
                            : "border"}`}
                        >
                        <FaUser /> Individuel
                    </button>

                    <button
                        type="button"
                        onClick={() => setTypePassager("entreprise")}
                        className={`flex-1 p-3 rounded flex items-center justify-center gap-2
                            ${typePassager === "entreprise"
                            ? "bg-green-600 text-white"
                            : "border"}`}
                        >
                        <FaBuilding /> Entreprise
                    </button>
                </div>

                {/* Activité entreprise */}
                {typePassager === "entreprise" && (
                    <div className="mb-6">
                    <label className="block font-semibold mb-2">
                        Activité de l’entreprise
                    </label>
                    <select
                        value={activite}
                        onChange={(e) => setActivite(e.target.value)}
                        className="w-full p-3 border rounded"
                        required
                    >
                        <option value="">-- Sélectionner --</option>
                        <option value="marchandises">Transport de marchandises</option>
                        <option value="equipe">Déplacement d’équipe</option>
                        <option value="les_deux">Les deux</option>
                    </select>
                    </div>
                )}

                {/* Formulaire */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Nom / Responsable */}
                    <div className="relative">
                    <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        name="nom"
                        placeholder={
                        typePassager === "entreprise"
                            ? "Nom du responsable"
                            : "Nom complet"
                        }
                        value={formData.nom}
                        onChange={handleChange}
                        className="w-full pl-10 p-3 border rounded"
                        required
                    />
                    </div>

                    {/* Nom entreprise */}
                    {typePassager === "entreprise" && (
                    <div className="relative">
                        <FaBuilding className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                        type="text"
                        name="entreprise"
                        placeholder="Nom de l’entreprise"
                        value={formData.entreprise}
                        onChange={handleChange}
                        className="w-full pl-10 p-3 border rounded"
                        required
                        />
                    </div>
                    )}

                    {/* Champs marchandises */}
                    {(activite === "marchandises" || activite === "les_deux") && (
                    <>
                        <div className="relative">
                        <FaBoxes className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            name="typeMarchandise"
                            placeholder="Type de marchandise"
                            value={formData.typeMarchandise}
                            onChange={handleChange}
                            className="w-full pl-10 p-3 border rounded"
                            required
                        />
                        </div>

                        <input
                        type="number"
                        name="poids"
                        placeholder="Poids estimé (kg)"
                        value={formData.poids}
                        onChange={handleChange}
                        className="w-full p-3 border rounded"
                        required
                        />
                    </>
                    )}

                    {/* Champs équipe */}
                    {(activite === "equipe" || activite === "les_deux") && (
                    <div className="relative">
                        <FaUsers className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                        type="number"
                        name="effectif"
                        placeholder="Nombre de personnes"
                        value={formData.effectif}
                        onChange={handleChange}
                        className="w-full pl-10 p-3 border rounded"
                        required
                        />
                    </div>
                    )}

                    {/* Email */}
                    <div className="relative">
                    <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-10 p-3 border rounded"
                        required
                    />
                    </div>

                    {/* Téléphone */}
                    <div className="relative">
                    <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="tel"
                        name="telephone"
                        placeholder="Téléphone"
                        value={formData.telephone}
                        onChange={handleChange}
                        className="w-full pl-10 p-3 border rounded"
                        required
                    />
                    </div>

                    {/* Mot de passe */}
                    <div className="relative">
                    <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="password"
                        name="password"
                        placeholder="Mot de passe"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full pl-10 p-3 border rounded"
                        required
                    />
                    </div>

                    {/* Bouton */}
                    <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition"
                    >
                    Créer un compte passager
                    </button>
                </form>

                {/* Login */}
                <button
                    onClick={() => navigate("/")}
                    className="mt-4 w-full flex items-center justify-center gap-2 border border-blue-600 text-blue-600 p-2 rounded"
                >
                    <FaSignInAlt /> Se connecter
                </button>

         </div>

    </div>
  );
};

export default RegisterPassenger;
