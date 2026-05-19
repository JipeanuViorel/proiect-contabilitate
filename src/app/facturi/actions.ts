'use server'
import prisma from "@/lib/prisma"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

export async function createInvoice(data: any) {
  const { clientId, serie, numar, linii } = data;
  
  let totalFaraTva = 0;
  let totalTva = 0;

  const prelucrate = linii.map((l: any) => {
    const tFara = l.cantitate * l.pretUnitar;
    const tTva = tFara * (l.cotaTva / 100);
    totalFaraTva += tFara;
    totalTva += tTva;
    
    return {
      produsId: l.produsId,
      numeProdus: l.numeProdus,
      cantitate: l.cantitate,
      pretUnitar: l.pretUnitar,
      cotaTva: l.cotaTva,
      totalFaraTva: tFara,
      totalTva: tTva
    }
  });

  const factura = await prisma.factura.create({
    data: {
      clientId,
      serie,
      numar,
      totalFaraTva,
      totalTva,
      totalGeneral: totalFaraTva + totalTva,
      linii: {
        create: prelucrate
      }
    }
  });

  revalidatePath("/facturi");
  revalidatePath("/");
  redirect(`/facturi/${factura.id}`);
}
