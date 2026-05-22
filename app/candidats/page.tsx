import { db } from "@/db";
import { candidats, offers } from "@/drizzle/schema";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { eq } from "drizzle-orm";
import { CandidatRow, MyDataTable } from "./_components/data-table";
import { Plus } from "lucide-react";

export default async function CandidatsPage() {
    // Récupération des données brutes (valeurs sérialisables sans fonctions)
    const listeCandidatsAvecOffres = await db
        .select({
            candidat: candidats,
            offreTitle: offers.title,
        })
        .from(candidats)
        .leftJoin(offers, eq(candidats.offerId, offers.id))
        .catch(() => []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Gestion des Candidats</h1>
                    <p className="text-muted-foreground">Liste complète synchronisée avec votre base MySQL.</p>
                </div>
                <Button asChild>
                    <Link href="/candidats/create"><Plus className="h-4 w-4" />Ajouter un candidat</Link>
                </Button>
            </div>

            {/* On passe uniquement la data ici */}
            <MyDataTable data={listeCandidatsAvecOffres as CandidatRow[]} />
        </div>
    );
}