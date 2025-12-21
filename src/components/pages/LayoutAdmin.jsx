import Sidebars from "./SideBar";
import Headers from "./Heade";

export default function LayoutAdmins({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebars />

      <div className="flex-1 flex flex-col">
        <Headers />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}