import { useAuth } from "../context/AuthContext";

// 1. Définition de l'interface pour les props
interface NavbarProps {
  readonly toggleSidebar: () => void;
}

export default function Navbar({ toggleSidebar }: NavbarProps) {
  const { user } = useAuth();
  
  // Extraction du nom à partir de l'email
  const userName = user?.email?.split('@')[0] || "Utilisateur";
  const initial = user?.email?.charAt(0).toUpperCase() || "U";

  return (
    <header className="bg-white border-b border-gray-200 py-4 px-4 md:px-8 flex justify-between items-center sticky top-0 z-10">
      
      {/* Partie Gauche : Burger + Titre */}
      <div className="flex items-center gap-4">
        {/* Bouton Menu Mobile (visible uniquement sur < 768px) */}
        <button 
          onClick={toggleSidebar}
          className="p-2 rounded-md hover:bg-gray-100 text-gray-600 md:hidden transition-colors"
          aria-label="Ouvrir le menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox=" 0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
        
        <h1 className="text-xl font-semibold text-gray-800 hidden sm:block">
          Dashboard
        </h1>
      </div>

      {/* Partie Droite : Profil Utilisateur */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end hidden sm:flex">
          <span className="text-sm font-bold text-gray-800 leading-none">
            {userName}
          </span>
          <span className="text-xs text-green-500 font-medium">En ligne</span>
        </div>

        <div className="group relative">
          <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold border-2 border-blue-100 shadow-sm cursor-pointer hover:scale-105 transition-transform">
            {initial}
          </div>
          
          {/* Petit indicateur de statut sur l'avatar */}
          <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 border-2 border-white rounded-full"></div>
        </div>
      </div>
    </header>
  );
}