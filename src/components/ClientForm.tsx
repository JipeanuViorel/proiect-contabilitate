'use client'

import { addClient } from "../app/clienti/actions"
import { useRef } from "react"

export default function ClientForm() {
  const ref = useRef<HTMLFormElement>(null)
  
  return (
    <form 
      ref={ref} 
      action={async (fd) => { await addClient(fd); ref.current?.reset() }} 
      style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}
    >
      <input name="nume" placeholder="Nume Client" className="input-field" required />
      <input name="cui" placeholder="CUI / CIF" className="input-field" />
      <input name="adresa" placeholder="Adresă" className="input-field" />
      <input name="telefon" placeholder="Telefon" className="input-field" />
      <div style={{ gridColumn: '1 / -1' }}>
        <button type="submit" className="btn btn-primary">Adaugă Client</button>
      </div>
    </form>
  )
}
