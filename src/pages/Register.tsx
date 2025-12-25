import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase/firebaseConfig";


export default function Register() {
    
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async(e: React.SubmitEvent<HTMLFormElement>) =>{
        
        e.preventDefault();
        setError("");
        
        try {
            await createUserWithEmailAndPassword(auth,email,password);
            navigate("/dashboard");
        } catch (error) {
            setError("Email ou mot de passe incorrect.")
            console.log("%" + error,"couleur : rouge;");
        }
        
    };

     return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-[450px] w-full border border-gray-100">
        
        {/* En-tête */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Inscription</h1>
          <p className="text-gray-500">Bienvenue sur la page d'inscription</p>
        </div>

        {/* Message d'erreur */}
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Champ Email */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-semibold text-gray-700 ml-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="votre@email.com"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
            />
          </div>

          {/* Champ Mot de passe */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-semibold text-gray-700 ml-1">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              required
              placeholder="••••••••••"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          {/* Bouton inscription */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98] mt-2"
          >
            S'inscrire
          </button>
        </form>

        {/* Lien Inscription */}
        <p className="text-center mt-8 text-gray-600 text-sm">
          Vous n'avez pas de compte ?{" "}
          <Link to="/login" className="text-blue-600 font-bold hover:underline">
            Connexion
          </Link>
        </p>
      </div>
    </div>
  );
}
