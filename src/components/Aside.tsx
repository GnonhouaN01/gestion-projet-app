import { Link, useLocation } from "react-router-dom";

interface AsideProps {
  readonly handleLogout: () => void;
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

export default function Aside({ handleLogout, isOpen, onClose }: AsideProps) {
  const location = useLocation();

  const linkStyle = (path: string) => 
    `flex items-center p-3 rounded-lg transition-all font-medium ${
      location.pathname === path 
      ? "bg-blue-600 text-white shadow-md" 
      : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 
      transform transition-transform duration-300 ease-in-out
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
      md:relative md:translate-x-0 md:flex flex-col
    `}>
      <div className="p-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-blue-600 tracking-tight">MonApp</h2>
        {/* Bouton fermer sur mobile uniquement */}
        <button onClick={onClose} className="md:hidden text-gray-500">✕</button>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {/* On ferme le menu après un clic sur mobile via onClose */}
        <Link to="/dashboard" className={linkStyle("/dashboard")} onClick={onClose}>
          Tableau de bord
        </Link>
        <Link to="/dashboard/projet" className={linkStyle("/dashboard/projet")} onClick={onClose}>
          Mes Projets
        </Link>
        <Link to="/dashboard/parametre" className={linkStyle("/dashboard/parametre")} onClick={onClose}>
          Paramètres
        </Link>
      </nav>

      <div className="p-4 border-t border-gray-100">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-colors font-semibold"
        >
          Déconnexion
        </button>
      </div>
    </aside>
  );
}