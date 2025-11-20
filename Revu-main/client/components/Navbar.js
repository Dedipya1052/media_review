// components/Navbar.js
import Link from "next/link";

export default function Navbar({ keycloak }) {
  return (
    <nav className="bg-black border-b border-white/10 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-white">
          Revu
        </Link>

        {/* Menu Links */}
        <div className="flex items-center space-x-6">
          <Link href="/" className="text-white/80 hover:text-white transition">
            Home
          </Link>
          <Link href="/users" className="text-white/80 hover:text-white transition">
            Users
          </Link>
          <Link href="/media" className="text-white/80 hover:text-white transition">
            Media
          </Link>
          <Link href="/shared" className="text-white/80 hover:text-white transition">
            Shared
          </Link>
          <Link href="/upload" className="text-white/80 hover:text-white transition">
            Upload
          </Link>
          <Link href="/message" className="text-white/80 hover:text-white transition">
            Chat Room
          </Link>
        </div>

        {/* Auth Buttons */}
        <div>
          {keycloak?.authenticated ? (
            <button
              onClick={() => keycloak.logout({ redirectUri: window.location.origin })}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => keycloak.login()}
              className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
