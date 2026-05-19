export const dynamic = "force-dynamic"

import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function Home() {
  const clientsCount = await prisma.client.count();
  const productsCount = await prisma.produs.count();
  const invoicesCount = await prisma.factura.count();

  // Calculare suma totala din facturi
  const invoices = await prisma.factura.findMany({
    select: { totalGeneral: true }
  });
  const totalIncome = invoices.reduce((sum, inv) => sum + inv.totalGeneral, 0);

  return (
    <div>
      <header style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Dashboard</h1>
        <p style={{ color: "var(--text-secondary)" }}>Bine ai venit! Aici este o privire de ansamblu asupra afacerii tale.</p>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem", marginBottom: "2rem" }}>
        <div className="glass-panel">
          <h3 style={{ color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Total Încasări</h3>
          <p className="text-gradient" style={{ fontSize: "2rem", fontWeight: "bold" }}>
            {totalIncome.toFixed(2)} RON
          </p>
        </div>
        
        <div className="glass-panel">
          <h3 style={{ color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Facturi Emise</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold", color: "var(--accent-blue)" }}>{invoicesCount}</p>
        </div>

        <div className="glass-panel">
          <h3 style={{ color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Clienți Activi</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold", color: "var(--accent-green)" }}>{clientsCount}</p>
        </div>
      </div>

      <div className="glass-panel" style={{ minHeight: "300px" }}>
        <h2 style={{ marginBottom: "1rem" }}>Acțiuni Rapide</h2>
        <div style={{ display: "flex", gap: "1rem" }}>
          <Link href="/facturi/nou" className="btn btn-primary">
            + Emite Factură Nouă
          </Link>
          <Link href="/clienti" className="btn" style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-color)" }}>
            Adaugă Client
          </Link>
        </div>
      </div>
    </div>
  );
}
