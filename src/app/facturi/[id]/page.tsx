export const dynamic = "force-dynamic"

import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"

export default async function FacturaViewPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const factura = await prisma.factura.findUnique({
    where: { id: resolvedParams.id },
    include: { client: true, linii: true }
  });

  if (!factura) return notFound();

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }} className="no-print">
        <PrintButton />
      </div>

      <div className="factura-print-container glass-panel" style={{ background: '#fff', color: '#000', padding: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #eee', paddingBottom: '2rem', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, color: '#3b82f6' }}>FACTURĂ</h1>
            <p style={{ fontSize: '1.2rem', margin: '0.5rem 0 0 0' }}>{factura.serie} {factura.numar}</p>
            <p style={{ color: '#666', marginTop: '0.2rem' }}>Data: {factura.data.toLocaleDateString('ro-RO')}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <h3 style={{ margin: 0, color: '#666' }}>Furnizor</h3>
            <p style={{ fontWeight: 'bold', margin: '0.2rem 0' }}>Computer Service SRL</p>
            <p style={{ margin: 0 }}>CUI: RO12345678</p>
            <p style={{ margin: 0 }}>Reg. Com: J00/000/0000</p>
          </div>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h3 style={{ margin: 0, color: '#666', marginBottom: '0.5rem' }}>Client</h3>
          <p style={{ fontWeight: 'bold', fontSize: '1.2rem', margin: 0 }}>{factura.client.nume}</p>
          <p style={{ margin: '0.2rem 0 0 0' }}>CUI: {factura.client.cui || '-'}</p>
          <p style={{ margin: '0.2rem 0 0 0' }}>Adresă: {factura.client.adresa || '-'}</p>
          <p style={{ margin: '0.2rem 0 0 0' }}>Telefon: {factura.client.telefon || '-'}</p>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
              <th style={{ padding: '1rem', textAlign: 'left' }}>Produs / Serviciu</th>
              <th style={{ padding: '1rem', textAlign: 'center' }}>Cantitate</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Preț Unitar</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>TVA</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {factura.linii.map((linie, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '1rem' }}>{linie.numeProdus}</td>
                <td style={{ padding: '1rem', textAlign: 'center' }}>{linie.cantitate}</td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>{linie.pretUnitar.toFixed(2)}</td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>{linie.cotaTva}%</td>
                <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 'bold' }}>
                  {(linie.cantitate * linie.pretUnitar * (1 + linie.cotaTva / 100)).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '300px', backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Total fără TVA:</span>
              <span>{factura.totalFaraTva.toFixed(2)} RON</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid #cbd5e1', paddingBottom: '1rem' }}>
              <span>Total TVA:</span>
              <span>{factura.totalTva.toFixed(2)} RON</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 'bold', color: '#3b82f6' }}>
              <span>Total General:</span>
              <span>{factura.totalGeneral.toFixed(2)} RON</span>
            </div>
          </div>
        </div>
        
        <div style={{ marginTop: '4rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem', borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
          Factură generată prin ContaApp - Proiect Practică Viorel J.
        </div>
      </div>
    </div>
  )
}

import PrintButton from "@/components/PrintButton";
// Wait, we can't import a non-existent file. I will create `PrintButton.tsx` in components.
