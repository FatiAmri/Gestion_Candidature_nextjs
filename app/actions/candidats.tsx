'use server';

import { db } from "@/db";
import { candidats, offers } from "@/drizzle/schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";

// Action pour récupérer les offres (pour la liste déroulante)
export async function getOffresTitles() {
    try {
        return await db.select({ id: offers.id, title: offers.title }).from(offers);
    } catch (error) {
        console.error("Erreur lors de la récupération des offres :", error);
        return [];
    }
}

// Action de création mise à jour
export async function createCandidat(formData: FormData) {
    const name = formData.get("name") as string;
    const telephone = formData.get("telephone") as string;
    const cv = formData.get("cv") as string;
    const date_naissance = formData.get("date_naissance") as string;
    const offerIdRaw = formData.get("offerId") as string; // Reçoit l'ID sous forme de texte

    const imageFile = formData.get("image") as File | null;
    const image = imageFile && imageFile.name !== "undefined" ? imageFile.name : null;

    if (!name || !offerIdRaw) {
        throw new Error("Le nom et l'offre sont obligatoires.");
    }

    await db.insert(candidats).values({
        name: name,
        telephone: telephone,
        cv: cv,
        dateNaissance: date_naissance || null,
        offerId: Number(offerIdRaw), // ◄ Transforme le texte "2" en nombre 2 pour MySQL
        image: image,
    });

    revalidatePath("/candidats");
    redirect("/candidats");
}

export async function deleteCandidat(id: number) {
    try {
        await db.delete(candidats).where(eq(candidats.id, id));

        revalidatePath("/candidats");
        return { success: true };
    } catch (error) {
        console.error("Erreur de suppression :", error);
        return { success: false };
    }
}

// Action pour MODIFIER un candidat
export async function updateCandidat(id: number, formData: FormData) {
    const name = formData.get("name") as string;
    const telephone = formData.get("telephone") as string;
    const cv = formData.get("cv") as string;
    const date_naissance = formData.get("date_naissance") as string;
    const offerIdRaw = formData.get("offerId") as string;

    const imageFile = formData.get("image") as File | null;
    const image = imageFile && imageFile.name !== "undefined" ? imageFile.name : null;

    if (!name || !offerIdRaw) {
        throw new Error("Le nom et l'offre sont obligatoires.");
    }

    // Mise à jour dans MySQL via Drizzle
    await db
        .update(candidats)
        .set({
            name: name,
            telephone: telephone,
            cv: cv,
            dateNaissance: date_naissance || null,
            offerId: Number(offerIdRaw),
            // On ne met à jour l'image que si l'utilisateur en a choisi une nouvelle
            ...(image && { image: image }),
        })
        .where(eq(candidats.id, id));

    // Nettoyage du cache et redirection vers la liste principale
    revalidatePath("/candidats");
    redirect("/candidats");
}

export async function getCandidatById(id: number) {
    try {
        const data = await db
            .select({
                candidat: candidats,
                offreTitle: offers.title,
                company: offers.company,
            })
            .from(candidats)
            .leftJoin(offers, eq(candidats.offerId, offers.id))
            .where(eq(candidats.id, id))
            .limit(1);

        if (data.length === 0) return { success: false, data: null };
        return { success: true, data: data[0] };
    } catch (error) {
        console.error("Erreur lors de la récupération du candidat:", error);
        return { success: false, data: null };
    }
}
