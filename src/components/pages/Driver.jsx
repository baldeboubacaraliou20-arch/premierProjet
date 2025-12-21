import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaUser, FaEnvelope, FaLock, FaPhone, FaCar, FaRoute, FaFilePdf, 
  FaSignInAlt, FaUserPlus 
} from "react-icons/fa";

function RegistreDriver() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    password: "",
    telephone: "",
    vehicule: "",
    trajet: "",
    permis: null,
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "permis") {
      setFormData({ ...formData, permis: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.permis) {
      setError("Veuillez joindre votre permis de conduire (PDF).");
      return;
    }

    alert("Inscription envoyée ! En attente de validation.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col">
      

      {/* Contenu principal */}
      <main className="flex-grow flex flex-col items-center justify-center bg-gray-100 p-6">
            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
                <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
                    Inscription Chauffeur
                </h2>

                {error && (
                     <p className="bg-red-100 text-red-600 text-sm p-2 mb-4 rounded">
                    {error}
                     </p>
                 )}

                 <form onSubmit={handleSubmit} className="space-y-4">
                     {/* Nom */}
                     <div className="relative">
                        <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            name="nom"
                            placeholder="Nom complet"
                            value={formData.nom}
                            onChange={handleChange}
                            className="w-full pl-10 p-2 border rounded focus:ring-2 focus:ring-blue-500"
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
                            className="w-full pl-10 p-2 border rounded focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                        {/* Email */}
                     <div className="relative">
                        <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full pl-10 p-2 border rounded focus:ring-2 focus:ring-blue-500"
                            required
                        />
                     </div>

                        
                        {/* Véhicule */}
                    <div className="relative">
                        <FaCar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <select
                            name="vehicule"
                            value={formData.vehicule}
                            onChange={handleChange}
                            className="w-full pl-10 p-2 border rounded focus:ring-2 focus:ring-blue-500"
                            required
                        >
                            <option value="">Sélectionner un véhicule</option>
                            <option value="Pick-up">Pick-up</option>
                            <option value="Bus">Bus</option>
                            <option value="Taxi-ville">Taxi-ville</option>
                            <option value="Moto">Moto</option>
                        </select>
                    </div>

                        {/* Trajet */}
                    <div className="relative">
                        <FaRoute className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <select
                            name="trajet"
                            value={formData.trajet}
                            onChange={handleChange}
                            className="w-full pl-10 p-2 border rounded focus:ring-2 focus:ring-blue-500"
                            required
                        >
                            <option value="">Sélectionner un trajet</option>
                            <option value="Conakry-Boké">Conakry - Boké</option>
                            <option value="Conakry-Kindia">Conakry - Kindia</option>
                            <option value="Conakry-Mamou">Conakry - Mamou</option>
                        </select>
                    </div>

                        {/* Permis */}
                    <div className="relative">
                        <FaFilePdf className="absolute left-3 top-3 text-red-600" />
                        <input
                            type="file"
                            name="permis"
                            accept="application/pdf"
                            onChange={handleChange}
                            className="w-full pl-10 p-2 border rounded
                            file:mr-3 file:py-1 file:px-3
                            file:bg-blue-600 file:text-white
                            file:rounded hover:file:bg-blue-700"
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
                            className="w-full pl-10 p-2 border rounded focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    
                        {/* Bouton inscription */}
                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                        >
                            <FaUserPlus /> S’inscrire
                        </button>
                    </form>

                    {/* Bouton login */}
                    <div className="mt-6 left-3 top-3 text-red-600">
                        <button
                            onClick={() => navigate("/login")}
                            className="mt-4 w-full flex items-center justify-center gap-2 border border-blue-600 text-blue-600 py-2 rounded hover:bg-blue-50"
                        >
                            <FaSignInAlt /> Se connecter
                        </button>
                    </div>
                    
            </div>
      </main>

      
    </div>
  );
}

export default RegistreDriver;
