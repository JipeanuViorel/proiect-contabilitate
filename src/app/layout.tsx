import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Proiect Contabilitate",
  description: "Aplicație de contabilitate și facturare pentru proiectul de practică.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body>
        <div className="layout-wrapper">
          <aside className="sidebar">
            <div style={{ marginBottom: "2rem" }}>
              <h2 className="text-gradient" style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                ContaApp
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
                Proiect Practică - Viorel J.
              </p>
            </div>
            
            <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <Link href="/" style={{ padding: "0.75rem 1rem", borderRadius: "8px", background: "rgba(255,255,255,0.05)" }}>
                Dashboard
              </Link>
              <Link href="/clienti" style={{ padding: "0.75rem 1rem", borderRadius: "8px" }}>
                Gestiune Clienți
              </Link>
              <Link href="/produse" style={{ padding: "0.75rem 1rem", borderRadius: "8px" }}>
                Produse / Servicii
              </Link>
              <Link href="/facturi" style={{ padding: "0.75rem 1rem", borderRadius: "8px" }}>
                Facturare
              </Link>
            </nav>
          </aside>
          
          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
