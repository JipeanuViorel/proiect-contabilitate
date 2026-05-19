export const dynamic = "force-dynamic"

import prisma from "@/lib/prisma"
import ProductForm from "@/components/ProductForm"
import { deleteProduct } from "./actions"

export default async function ProdusePage() {
  const produse = await prisma.produs.findMany({ orderBy: { creatLa: 'desc' } })

  return (
    <div>
      <header style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Produse și Servicii</h1>
        <p style={{ color: "var(--text-secondary)" }}>Gestionează catalogul de prețuri pentru facturare.</p>
      </header>
      
      <div className="glass-panel" style={{ marginBottom: "2rem" }}>
        <h2 style={{ marginBottom: "1rem" }}>Adaugă Produs/Serviciu</h2>
        <ProductForm />
      </div>

      <div className="glass-panel">
        <h2 style={{ marginBottom: "1rem" }}>Catalog ({produse.length})</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem' }}>Denumire</th>
                <th style={{ padding: '1rem' }}>U.M.</th>
                <th style={{ padding: '1rem' }}>Preț (fără TVA)</th>
                <th style={{ padding: '1rem' }}>Cota TVA</th>
                <th style={{ padding: '1rem' }}>Acțiuni</th>
              </tr>
            </thead>
            <tbody>
              {produse.map(produs => (
                <tr key={produs.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem', fontWeight: 'bold' }}>{produs.nume} <span style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>{produs.descriere}</span></td>
                  <td style={{ padding: '1rem' }}>{produs.unitateMasura}</td>
                  <td style={{ padding: '1rem' }}>{produs.pret.toFixed(2)} RON</td>
                  <td style={{ padding: '1rem' }}>{produs.cotaTva}%</td>
                  <td style={{ padding: '1rem' }}>
                    <form action={async () => { 'use server'; await deleteProduct(produs.id) }}>
                      <button type="submit" className="btn" style={{ background: 'var(--accent-red)', color: 'white', padding: '0.5rem 1rem' }}>
                        Șterge
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {produse.length === 0 && <p style={{ padding: '1rem', color: 'var(--text-secondary)', textAlign: 'center' }}>Niciun produs adăugat momentan.</p>}
        </div>
      </div>
    </div>
  )
}
