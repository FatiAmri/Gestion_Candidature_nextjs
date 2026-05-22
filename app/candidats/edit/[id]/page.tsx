import { db } from "@/db";
import { candidats } from "@/drizzle/schema";
import { getOffresTitles, updateCandidat } from "@/app/actions/candidats";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Link from "next/link";

interface EditPageProps {
    params: Promise<{ id: string }>;
}

export default async function EditCandidatPage({ params }: EditPageProps) {
    // 1. Récupération de l'ID depuis l'URL
    const { id } = await params;
    const candidatId = Number(id);

    // 2. Chargement en parallèle du candidat et des offres depuis MySQL
    const [listeOffres, [candidat]] = await Promise.all([
        getOffresTitles(),
        db.select().from(candidats).where(eq(candidats.id, candidatId)),
    ]);

    // Si le candidat n'existe pas dans votre base, on renvoie une page 404
    if (!candidat) {
        notFound();
    }

    // 3. Préparation de la Server Action liée à cet ID spécifique
    const updateCandidatWithId = updateCandidat.bind(null, candidatId);

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Modifier le Candidat</h1>
                <Button variant="outline" asChild>
                    <Link href="/candidats">Retour à la liste</Link>
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Modifier le profil de {candidat.name}</CardTitle>
                    <CardDescription>Modifiez les champs nécessaires ci-dessous.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={updateCandidatWithId} className="space-y-4" encType="multipart/form-data">

                        {/* 1. Nom complet */}
                        <div className="space-y-2">
                            <Label htmlFor="name">Nom complet</Label>
                            <Input id="name" name="name" defaultValue={candidat.name ?? ""} required />
                        </div>

                        {/* 2. Téléphone */}
                        <div className="space-y-2">
                            <Label htmlFor="telephone">Téléphone</Label>
                            <Input id="telephone" name="telephone" defaultValue={candidat.telephone ?? ""} />
                        </div>

                        {/* 3. CV (Lien URL) */}
                        <div className="space-y-2">
                            <Label htmlFor="cv">Lien du CV</Label>
                            <Input id="cv" name="cv" type="url" defaultValue={candidat.cv ?? ""} required />
                        </div>

                        {/* 4. Date de Naissance */}
                        <div className="space-y-2">
                            <Label htmlFor="date_naissance">Date de Naissance</Label>
                            <Input
                                id="date_naissance"
                                name="date_naissance"
                                type="date"
                                defaultValue={candidat.dateNaissance ? String(candidat.dateNaissance) : ""}
                                required
                            />
                        </div>

                        {/* 5. Offre / Poste (Sélection par ID avec valeur par défaut) */}
                        <div className="space-y-2">
                            <Label htmlFor="offerId">Offre (Poste ciblé)</Label>
                            <Select name="offerId" defaultValue={candidat.offerId ? String(candidat.offerId) : undefined} required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Sélectionnez un poste" />
                                </SelectTrigger>
                                <SelectContent>
                                    {listeOffres.map((offre) => (
                                        <SelectItem key={offre.id} value={String(offre.id)}>
                                            {offre.title ?? "Sans titre"}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* 6. Image de profil */}
                        <div className="space-y-2">
                            <Label htmlFor="image">Photo du candidat </Label>
                            <Input id="image" name="image" type="file" accept="image/*" />
                            {candidat.image && (
                                <p className="text-xs text-muted-foreground mt-1">Fichier actuel : {candidat.image}</p>
                            )}
                        </div>

                        <Button type="submit" className="w-full">
                            Sauvegarder les modifications
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}