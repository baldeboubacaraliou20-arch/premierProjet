import { NavLink } from "react-router-dom";
import { FaChartPie, FaUsers, FaCar, FaRoute, FaExclamationCircle, FaFileAlt } from "react-icons/fa";

export default function Sidebars() {
  const baseLink =
    "flex items-center gap-3 px-4 py-3 rounded-lg transition font-medium";

  const inactive =
    "text-gray-600 hover:bg-blue-50 hover:text-blue-600";

  const active =
    "bg-blue-600 text-white shadow";

  return (
    <aside className="w-64 bg-white shadow-lg min-h-screen">
      <h1 className="text-xl font-bold text-center py-6 border-b text-blue-600">
        Admin Panel
      </h1>

      <nav className="flex flex-col p-4 gap-2">
        <NavLink to="/" end className={({ isActive }) => `${baseLink} ${isActive ? active : inactive}`}>
          <FaChartPie /> Dashboard
        </NavLink>
        <NavLink to="/users" className={({ isActive }) => `${baseLink} ${isActive ? active : inactive}`}>
          <FaUsers /> Utilisateurs
        </NavLink>
        <NavLink to="/vehicles" className={({ isActive }) => `${baseLink} ${isActive ? active : inactive}`}>
          <FaCar /> Véhicules
        </NavLink>
        <NavLink to="/trips" className={({ isActive }) => `${baseLink} ${isActive ? active : inactive}`}>
          <FaRoute /> Trajets
        </NavLink>
        <NavLink to="/validation" className={({ isActive }) => `${baseLink} ${isActive ? active : inactive}`}>
          <FaExclamationCircle /> Validation
        </NavLink>
        <NavLink to="/rapports" className={({ isActive }) => `${baseLink} ${isActive ? active : inactive}`}>
          <FaFileAlt /> Rapports
        </NavLink>
        <NavLink to="/alertes" className={({ isActive }) => `${baseLink} ${isActive ? active : inactive}`}>
          <FaExclamationCircle /> Alertes
        </NavLink>
      </nav>
    </aside>
  );
}
