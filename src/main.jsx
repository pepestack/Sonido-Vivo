import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import { GoogleOAuthProvider } from "@react-oauth/google";
import App from "./App.jsx";
import { GOOGLE_CLIENT_ID } from "./services/sesionService";
import 'bootstrap-icons/font/bootstrap-icons.css';
import '@fortawesome/fontawesome-free/css/all.min.css'
import "./App.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* sin VITE_GOOGLE_CLIENT_ID la app funciona igual, solo sin "Continuar con Google" */}
    {GOOGLE_CLIENT_ID ? (
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
        <App />
      </GoogleOAuthProvider>
    ) : (
      <App />
    )}
  </StrictMode>,
)
