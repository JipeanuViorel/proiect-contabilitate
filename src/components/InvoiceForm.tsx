'use client'

import { useState } from "react"
import { createInvoice } from "../app/facturi/actions"

export default function InvoiceForm({ clienti, produse, urmatorulNumar = "001" }: { clienti: any[], produse: any[], urmatorulNumar?: string }) {
  const [clientId, setClientId] = useState(clienti[0]?.id || "")
  const [serie, setSerie] = useState("FAC")
  const [numar, setNumar] = useState(urmatorulNumar)
  const [linii, setLinii] = useState<any[]>([])

  const adaugaLinie = () => {
    if (produse.length === 0) return alert("Nu există produse în catalog!");
    const p = produse[0];
    setLinii([...linii, { produsId: p.id, numeProdus: p.nume, cantitate: 1, pretUnitar: p.pret, cotaTva: p.cotaTva }])
  }

  const schimbaProdus = (index: number, pId: string) => {
    const p = produse.find(x => x.id === pId);
    if(!p) return;
    const noi = [...linii];
    noi[index] = { ...noi[index], produsId: p.id, numeProdus: p.nume, pretUnitar: p.pret, cotaTva: p.cotaTva };
    setLinii(noi);
  }

  const modificaCantitate = (index: number, cant: number) => {
    const noi = [...linii];
    noi[index].cantitate = cant;
    setLinii(noi);
  }

  const stergeLinie = (index: number) => {
    setLinii(linii.filter((_, i) => i !== index));
  }

  const [isPending, setIsPending] = useState(false)

  const salveazaFactura = async () => {
    if (!clientId) return alert("Selectează un client!");
    if (linii.length === 0) return alert("Adaugă cel puțin un produs pe factură!");
    
    try {
      setIsPending(true);
      await createInvoice({ clientId, serie, numar, linii });
    } catch (err: any) {
      console.error("Eroare la emiterea facturii:", err);
      alert("A apărut o eroare la emiterea facturii. Vă rugăm să încercați din nou.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Client</label>
          <select className="input-field" value={clientId} onChange={e => setClientId(e.target.value)}>
            {clienti.map(c => <option key={c.id} value={c.id}>{c.nume}</option>)}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Serie Factură</label>
          <input className="input-field" value={serie} onChange={e => setSerie(e.target.value)} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Număr Factură</label>
          <input className="input-field" value={numar} onChange={e => setNumar(e.target.value)} />
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Produse Facturate</h3>
        
        {linii.map((l, i) => (
          <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
            <select className="input-field" style={{ flex: 2 }} value={l.produsId} onChange={e => schimbaProdus(i, e.target.value)}>
              {produse.map(p => <option key={p.id} value={p.id}>{p.nume}</option>)}
            </select>
            <input type="number" className="input-field" style={{ flex: 1 }} value={l.cantitate} onChange={e => modificaCantitate(i, parseFloat(e.target.value))} min="1" step="0.01" />
            <div style={{ flex: 1, padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: '8px' }}>
              {(l.cantitate * l.pretUnitar).toFixed(2)} RON
            </div>
            <button onClick={() => stergeLinie(i)} className="btn" style={{ background: 'var(--accent-red)', color: 'white' }}>X</button>
          </div>
        ))}

        <button onClick={adaugaLinie} className="btn" style={{ background: 'var(--bg-secondary)', border: '1px dashed var(--border-color)', width: '100%' }}>
          + Adaugă Rând Nou
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
        <button 
          onClick={salveazaFactura} 
          className="btn btn-primary" 
          style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}
          disabled={isPending}
        >
          {isPending ? "Se emite factura..." : "Emite Factura"}
        </button>
      </div>
    </div>
  )
}
