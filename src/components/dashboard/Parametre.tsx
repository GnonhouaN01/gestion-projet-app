export default function Parametre() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Paramètres</h1>
      <div className="bg-white rounded-2xl p-6 border border-gray-200 space-y-6">
        <div>
          <span className="block text-md font-medium text-gray-700">Notifications</span>
          <p className="text-sm text-gray-500">Recevoir des alertes par email</p>
        </div>
        <hr />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
          Sauvegarder les modifications
        </button>
      </div>
    </div>
  );
}