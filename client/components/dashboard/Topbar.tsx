import { FaBell, FaUserCircle } from "react-icons/fa";

export default function Topbar() {
  return (
    <div className="flex justify-end items-center gap-4 p-4 bg-white shadow">
      <FaBell className="text-xl" />
      <FaUserCircle className="text-2xl text-green-600" />
    </div>
  );
}
