import { useEffect, useState } from "react";
import '@fortawesome/fontawesome-free/css/all.min.css';
import "../styles/globals.css";
import Navbar from "../components/Navbar";
import keycloak from "../lib/keycloak";

export default function MyApp({ Component, pageProps }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    keycloak
      .init({ 
        onLoad: "login-required", 
        checkLoginIframe: false 
      })
      .then(authenticated => {
        setIsAuthenticated(authenticated);
        if (authenticated) {
          try {
            const token = keycloak.tokenParsed || {};
            // Auto-register/sync user in backend (ensures users/orgs exist)
            fetch((process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000') + '/users', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                keycloak_id: token.sub,
                username: token.preferred_username || token.name || 'user',
                email: token.email || `${token.sub}@local`
              })
            }).catch(() => {});
          } catch (_) {}
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Keycloak init failed:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <Navbar keycloak={keycloak} />
      <Component {...pageProps} keycloak={keycloak} />
    </div>
  );
}
