import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="w-full py-4 px-6 md:px-12 flex items-center justify-between bg-transparent">
      <Link to="/" className="flex items-center gap-3">
        <span className="font-bold text-xl text-blue-600">DocChat</span>
      </Link>
      <nav className="flex items-center gap-4">
        <Link to="/about" className="text-gray-700 hover:underline">About</Link>
        <Link to="/faq" className="text-gray-700 hover:underline">FAQ</Link>
        <Link to="/team" className="text-gray-700 hover:underline">Team</Link>
        <Link to="/profile" className="text-gray-700 hover:underline">Profile</Link>
        <Link
          to="/chat"
          className="ml-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Get Started
        </Link>
      </nav>
    </header>
  );
}