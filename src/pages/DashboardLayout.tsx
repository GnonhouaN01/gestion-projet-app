import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import { Outlet, useNavigate } from "react-router-dom";
import Aside from "../components/Aside";
import Navbar from "../components/Navbar";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-gray-50 flex overflow-hidden">
      {/* Sidebar (Aside) */}
      <Aside 
        handleLogout={handleLogout} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />
      
      {/* Overlay pour mobile : ferme le menu quand on clique à côté */}
      {isSidebarOpen && (
        <button
          className="fixed inset-0 bg-black/50 z-20 md:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="flex-1 flex flex-col min-w-0 overflow-auto">
        {/* On passe toggleSidebar à la Navbar pour ouvrir le menu */}
        <Navbar toggleSidebar={toggleSidebar} />

        <div className="p-4 md:p-8">
          <Outlet /> 
        </div>
      </main>
    </div>
  );
}