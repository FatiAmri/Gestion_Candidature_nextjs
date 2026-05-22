"use server";

import { db } from "@/db";
import { users } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export async function registerUserAction(formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
        // 1. Vérification de l'existence de l'email
        const userExists = await db.select().from(users).where(eq(users.email, email)).limit(1);
        if (userExists.length > 0) {
            return { success: false, error: "Cet email est déjà associé à un compte." };
        }

        // 2. Hachage sécurisé du mot de passe
        const hashedPassword = await bcrypt.hash(password, 10);

        // 3. Insertion en base de données
        await db.insert(users).values({
            name,
            email,
            password: hashedPassword,
        });

        return { success: true };
    } catch (error) {
        console.error("Erreur lors de l'inscription:", error);
        return { success: false, error: "Une erreur technique est survenue." };
    }
}