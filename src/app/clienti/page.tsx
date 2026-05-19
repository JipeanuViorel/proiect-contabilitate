export const dynamic = "force-dynamic"

import prisma from "@/lib/prisma"
import ClientForm from "@/components/ClientForm"
import { deleteClient } from "./actions"

export default async function ClientiPage() {
  const clienti = await prisma.client.findMany({ orderBy: { creatLa: 'desc' } })

  return (
    <div>
      <header style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Gestiune Clienți</h1>
        <p style={{ color: "var(--text-secondary)" }}>Adaugă și administrează clienții pentru facturare.</p>
      </header>
      
      <div className="glass-panel" style={{ marginBottom: "2rem" }}>
        <h2 style={{ marginBottom: "1rem" }}>Adaugă Client Nou</h2>
        <ClientForm />
      </div>

      <div className="glass-panel">
        <h2 style={{ marginBottom: "1rem" }}>Lista Clienți ({clienti.length})</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem' }}>Nume</th>
                <th style={{ padding: '1rem' }}>CUI</th>
                <th style={{ padding: '1rem' }}>Adresă</th>
                <th style={{ padding: '1rem' }}>Telefon</th>
                <th style={{ padding: '1rem' }}>Acțiuni</th>
              </tr>
            </thead>
            <tbody>
              {clienti.map(client => (
                <tr key={client.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem', fontWeight: 'bold' }}>{client.nume}</td>
                  <td style={{ padding: '1rem' }}>{client.cui || '-'}</td>
                  <td style={{ padding: '1rem' }}>{client.adresa || '-'}</td>
                  <td style={{ padding: '1rem' }}>{client.telefon || '-'}</td>
                  <td style={{ padding: '1rem' }}>
                    <form action={async () => { 'use server'; await deleteClient(client.id) }}>
                      <button type="submit" className="btn" style={{ background: 'var(--accent-red)', color: 'white', padding: '0.5rem 1rem' }}>
                        Șterge
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {clienti.length === 0 && <p style={{ padding: '1rem', color: 'var(--text-secondary)', textAlign: 'center' }}>Niciun client adăugat momentan.</p>}
        </div>
      </div>
    </div>
  )
}
