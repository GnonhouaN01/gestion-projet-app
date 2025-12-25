export default function Projets() {
  const projects = [
    { id: 1, name: "Site Web E-commerce", status: "En cours" },
    { id: 2, name: "Application Mobile", status: "Terminé" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Liste des projets</h1>
      <div className="grid gap-4">
        {projects.map(p => (
          <div key={p.id} className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm flex justify-between items-center">
            <span className="font-medium text-gray-700">{p.name}</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">{p.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}