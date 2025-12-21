import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSignInAlt,FaEnvelope,FaLock,FaHome,FaCar,} from "react-icons/fa";

const Login =() => {

    const navigate = useNavigate();//change la navigation sans recharger la page
    //recupère les valeur saisie
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    //le tableau des utilisateurs pour la simulation
    const users = [
    { email: "admin@exemple.com", password: "admin123", role: "admin" },
    { email: "driver@gmail.com", password: "driver123", role: "chauffeur" },
    { email: "user@gmail.com", password: "user123", role: "passager" },
  ];
  //la fonction qui s'execute une fois cliquer sur ce connecter
  const handleLogin = (e) => {
        e.preventDefault();
        const user = users.find(
        (u) => u.email === email && u.password === password 
        );
        // la vérification
            if (user) {
                if (user.role === "admin"){
                    navigate("/admin");

                } else if (user.role === "chauffeur") {
                    navigate("/driver-menu");

                } else navigate("/passenger-menu");
            
            } else {
                setError("Email, mot de passe ou rôle incorrect !");
            }
    };
    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
                
                {/* Titre de la page */}
                <h2 className="text-2xl font-bold text-center mb-2">
                Connexion
                </h2>

                

                {/* Image d'authentification */}
                <div className="flex justify-center mb-6">
                    <img
                        src="/autent.png"
                        alt="Authentification"
                        className="w-40 h-auto"
                    />
                </div>

                {/* Message d'erreur */}

                {error && (
                <div className="bg-red-100 text-red-700 p-2 mb-4 rounded text-center">
                    {error}
                </div>
                )}

                {/* Formulaire */}
                <form onSubmit={handleLogin} className="space-y-4">
                
                    {/* Email */}
                    <div className="relative">
                        <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                        />
                    </div>

                    {/* Mot de passe */}
                    <div className="relative">
                        <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="password"
                            placeholder="Mot de passe"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-10 p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    {/* Rôle
                    <div className="relative">
                        <FaUserShield className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full pl-10 p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                            <option value="passager">Passager</option>
                            <option value="chauffeur">Chauffeur</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div> */}

                    {/* Bouton connexion */}
                    <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition"
                    >
                        <FaSignInAlt />
                        Se connecter
                    </button>
                </form>

                {/* Boutons d'inscription */}

                <div className="mt-6 flex flex-col space-y-3">
                    <button
                        onClick={() => navigate("/accueill")}
                        className="w-full flex items-center justify-center gap-2 bg-green-600 text-white p-3 rounded hover:bg-green-700 transition"
                    >
                        <FaHome />
                        La page d'accueil
                    </button>
                    {/* 
                    <button
                        onClick={() => navigate("/Driver")}
                        className="w-full flex items-center justify-center gap-2 bg-gray-600 text-white p-3 rounded hover:bg-gray-700 transition"
                    >
                        <FaUsers />
                        S’inscrire en tant que Passager
                    </button>
                    */}
                </div> 
                

            </div>
    </div>

    );
};

export default Login;