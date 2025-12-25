import { useAuth } from "../../context/AuthContext"

export default function WelcomeHome() {
    const {user} = useAuth();

    const userName = user?.email?.split('@')[0]|| "utilisateur";

    const stats = [
        { label: "Projets Actifs", value: "12", icon: "📁", color: "bg-blue-500" },
        { label: "Tâches terminées", value: "48", icon: "✅", color: "bg-green-500" },
        { label: "Messages", value: "5", icon: "✉️", color: "bg-purple-500" },
    ];
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
        {/* Section Header */}
        <div>
            <h1 className="text-3xl font-bold text-gray-900">
            Bonjour, <span className="capitalize text-blue-600">{userName}</span> 👋
            </h1>
            <p className="text-gray-500 mt-2">
            Voici ce qui se passe sur votre compte aujourd'hui.
            </p>
        </div>

        {/* Grille de Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat) => (
            <div key={stat.label} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className={`${stat.color} w-12 h-12 rounded-xl flex items-center justify-center text-xl`}>
                {stat.icon}
                </div>
                <div>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
            </div>
            ))}
        </div>

        {/* Section "Actions Rapides" ou "Contenu Récent" */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Dernière activité</h3>
            <div className="space-y-4">
                {[1, 2, 3].map((_) =>  (
                <div key={_} className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                    <p className="text-gray-600">Mise à jour du projet <span className="font-semibold italic">"E-commerce"</span></p>
                    <span className="text-gray-400 ml-auto">Il y a 2h</span>
                </div>
                ))}
            </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-blue-200 flex flex-col justify-between">
            <div>
                <h3 className="text-lg font-bold">Besoin d'aide ?</h3>
                <p className="text-blue-100 mt-1 text-sm">Consultez notre documentation ou contactez le support client.</p>
            </div>
            <button className="mt-6 bg-white text-blue-600 px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors w-max">
                Voir la doc
            </button>
            </div>
        </div>
        </div>
    );
}
