import { useNavigate } from "react-router-dom";
import { FaSignInAlt, FaCar, FaUsers } from "react-icons/fa";

const Home =() =>{
    const navigate = useNavigate();
    
    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 ">

            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

                {/* Titre de la page */}
                <h2 className="text-2xl font-bold text-center mb-2">
                    Accueil
                </h2>

                {/* Texte de bienvenue */}
                <p className="text-center text-gray-600 mb-6">
                    Bienvenue sur la plateforme de gestion du transport urbain et interurbain.
                    Veuillez vous authentifier ou vous inscrire pour continuer.
                </p>

                {/* Boutons d'inscription */}

                     <div className="mt-6 flex flex-col space-y-3">
                        <button
                            onClick={() => navigate("/login")}
                            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white p-3 rounded hover:bg-green-700 transition"
                        >
                            <FaSignInAlt />
                            Se connecter
                        </button>

                        <button
                            onClick={() => navigate("/register-driver")}
                            className="w-full flex items-center justify-center gap-2 bg-green-600 text-white p-3 rounded hover:bg-green-700 transition"
                        >
                            <FaCar />
                            S’inscrire en tant que Chauffeur
                        </button>

                        <button
                            onClick={() => navigate("/Passager")}
                            className="w-full flex items-center justify-center gap-2 bg-gray-600 text-white p-3 rounded hover:bg-gray-700 transition"
                        >
                            <FaUsers />
                            S’inscrire en tant que Passager
                        </button>
                    </div> 
            </div>


        </div>
    );
};
export default Home;