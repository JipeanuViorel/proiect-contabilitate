'use server'

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function addClient(formData: FormData) {
  const nume = formData.get("nume") as string
  const cui = formData.get("cui") as string
  const adresa = formData.get("adresa") as string
  const telefon = formData.get("telefon") as string

  if (!nume) return { error: "Nume obligatoriu" }

  await prisma.client.create({
    data: { nume, cui, adresa, telefon }
  })

  revalidatePath("/clienti")
}

export async function deleteClient(id: string) {
  await prisma.client.delete({ where: { id } })
  revalidatePath("/clienti")
}
