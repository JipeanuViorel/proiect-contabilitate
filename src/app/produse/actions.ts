'use server'

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function addProduct(formData: FormData) {
  const nume = formData.get("nume") as string
  const descriere = formData.get("descriere") as string
  const pretStr = formData.get("pret") as string
  const cotaTvaStr = formData.get("cotaTva") as string
  const unitateMasura = formData.get("unitateMasura") as string

  if (!nume || !pretStr) return { error: "Nume și preț obligatorii" }

  const pret = parseFloat(pretStr)
  const cotaTva = parseFloat(cotaTvaStr || "19")

  await prisma.produs.create({
    data: { nume, descriere, pret, cotaTva, unitateMasura: unitateMasura || "buc" }
  })

  revalidatePath("/produse")
}

export async function deleteProduct(id: string) {
  await prisma.produs.delete({ where: { id } })
  revalidatePath("/produse")
}
