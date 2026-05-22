"use server";

import { db } from "@/db";
import { offers } from "@/drizzle/schema";
import { eq } from "drizzle-orm";

export async function getOffersAction() {
  try {
    const data = await db.select().from(offers);
    return { success: true, data };
  } catch (error) {
    console.error("Erreur lors de la récupération des offres:", error);
    return { success: false, data: [] };
  }
}

export async function deleteOfferAction(id: number) {
  try {
    await db.delete(offers).where(eq(offers.id, id));
    return { success: true };
  } catch (error) {
    console.error("Erreur de suppression:", error);
    return { success: false };
  }
}