import { useEffect, useState } from "react";
import "./LoadingScreen.css";

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Hide the loading screen after a short delay
    const timer = setTimeout(() => {
      setFading(true);
      setTimeout(() => setLoading(false), 800); // Wait for fade out animation
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className={`loading-screen ${fading ? "fade-out" : ""}`}>
      <div className="loading-content">
        <svg className="logo-mark" viewBox="0 0 32 28" aria-hidden="true" focusable="false" style={{ width: 48, height: 48, marginBottom: 20 }}>
          <path d="M3 22.5 6.6 8.2l7.2 6.1L16 4.7l2.2 9.6 7.2-6.1L29 22.5H3Z" fill="none" stroke="var(--gold-primary, #c7a35a)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M5.4 24.5h21.2" stroke="var(--gold-primary, #c7a35a)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="6.6" cy="8.2" r="1.2" fill="var(--gold-primary, #c7a35a)" />
          <circle cx="16" cy="4.7" r="1.2" fill="var(--gold-primary, #c7a35a)" />
          <circle cx="25.4" cy="8.2" r="1.2" fill="var(--gold-primary, #c7a35a)" />
        </svg>
        <div className="loading-text display-serif">Aurum Estates.</div>
      </div>
    </div>
  );
}
