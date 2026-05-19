'use client'

import { addProduct } from "../app/produse/actions"
import { useRef } from "react"

export default function ProductForm() {
  const ref = useRef<HTMLFormElement>(null)
  
  return (
    <form 
      ref={ref} 
      action={async (fd) => { await addProduct(fd); ref.current?.reset() }} 
      style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}
    >
      <input name="nume" placeholder="Denumire Produs / Serviciu" className="input-field" required />
      <input name="descriere" placeholder="Descriere (opțional)" className="input-field" />
      <input name="pret" type="number" step="0.01" placeholder="Preț Unitar (fără TVA)" className="input-field" required />
      
      <div style={{ display: 'flex', gap: '1rem' }}>
        <input name="cotaTva" type="number" placeholder="Cota TVA (%)" defaultValue="19" className="input-field" />
        <input name="unitateMasura" placeholder="U.M. (ex: buc, ore)" defaultValue="buc" className="input-field" />
      </div>

      <div style={{ gridColumn: '1 / -1' }}>
        <button type="submit" className="btn btn-primary">Adaugă Produs/Serviciu</button>
      </div>
    </form>
  )
}
