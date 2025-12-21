import { FaBell, FaUserCircle } from "react-icons/fa";

export default function Headers() {
  return (
    <header className="bg-blue shadow flex items-center justify-between px-6 py-4">
      <h2 className="text-xl font-semibold text-gray-700">
        Tableau de bord Administrateur
      </h2>

      <div className="flex items-center gap-6">
        <FaBell className="text-gray-500 text-lg cursor-pointer" />
        <div className="flex items-center gap-2">
          <FaUserCircle className="text-2xl text-blue-600" />
          <span className="font-medium text-gray-700">Admin</span>
        </div>
      </div>
    </header>
  );
}
