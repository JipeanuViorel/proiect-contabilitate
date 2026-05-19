export const dynamic = "force-dynamic"

import prisma from "@/lib/prisma"
import InvoiceForm from "@/components/InvoiceForm"

export default async function NouFacturaPage() {
  const clienti = await prisma.client.findMany()
  const produse = await prisma.produs.findMany()

  const ultimaFactura = await prisma.factura.findFirst({
    orderBy: { creatLa: 'desc' },
    select: { numar: true }
  });

  let urmatorulNumar = "001";
  if (ultimaFactura && !isNaN(parseInt(ultimaFactura.numar))) {
    urmatorulNumar = String(parseInt(ultimaFactura.numar) + 1).padStart(3, '0');
  }

  return (
    <div>
      <header style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Emitere Factură Nouă</h1>
        <p style={{ color: "var(--text-secondary)" }}>Completează datele pentru a emite o nouă factură.</p>
      </header>

      {clienti.length === 0 ? (
        <div className="glass-panel" style={{ color: 'var(--accent-red)' }}>
          Trebuie să adaugi cel puțin un client înainte de a emite o factură!
        </div>
      ) : (
        <div className="glass-panel">
          <InvoiceForm clienti={clienti} produse={produse} urmatorulNumar={urmatorulNumar} />
        </div>
      )}
    </div>
  )
}
