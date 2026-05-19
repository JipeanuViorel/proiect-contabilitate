export const dynamic = "force-dynamic"

import prisma from "@/lib/prisma"
import Link from "next/link"

export default async function FacturiPage() {
  const facturi = await prisma.factura.findMany({ 
    include: { client: true },
    orderBy: { creatLa: 'desc' }
  })

  return (
    <div>
      <header style={{ marginBottom: "2rem", display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Facturi Emise</h1>
          <p style={{ color: "var(--text-secondary)" }}>Istoricul facturilor emise către clienți.</p>
        </div>
        <Link href="/facturi/nou" className="btn btn-primary">+ Emite Factură</Link>
      </header>
      
      <div className="glass-panel">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem' }}>Serie / Număr</th>
                <th style={{ padding: '1rem' }}>Data</th>
                <th style={{ padding: '1rem' }}>Client</th>
                <th style={{ padding: '1rem' }}>Total</th>
                <th style={{ padding: '1rem' }}>Acțiuni</th>
              </tr>
            </thead>
            <tbody>
              {facturi.map(f => (
                <tr key={f.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem', fontWeight: 'bold' }}>{f.serie} {f.numar}</td>
                  <td style={{ padding: '1rem' }}>{f.data.toLocaleDateString('ro-RO')}</td>
                  <td style={{ padding: '1rem' }}>{f.client.nume}</td>
                  <td style={{ padding: '1rem', color: 'var(--accent-green)', fontWeight: 'bold' }}>{f.totalGeneral.toFixed(2)} RON</td>
                  <td style={{ padding: '1rem' }}>
                    <Link href={`/facturi/${f.id}`} className="btn" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '0.5rem 1rem' }}>
                      Vizualizează / Printează
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {facturi.length === 0 && <p style={{ padding: '1rem', color: 'var(--text-secondary)', textAlign: 'center' }}>Nicio factură emisă momentan.</p>}
        </div>
      </div>
    </div>
  )
}
