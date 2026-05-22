import { getCandidatById } from "@/app/actions/candidats";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Briefcase, Phone, Calendar, FileText, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function ShowCandidatPage({ params }: PageProps) {
    const { id } = await params;
    const targetId = Number(id);

    if (isNaN(targetId)) notFound();

    const response = await getCandidatById(targetId);
    if (!response.success || !response.data) notFound();

    const { candidat, offreTitle, company } = response.data;

    return (
        <div className="max-w-7xl mx-auto space-y-6 py-6 px-4 text-gray-800">
            {/* Boutons d'action en haut */}
            <div className="flex items-center justify-between">
                <Button variant="ghost" className="gap-2 text-gray-600" asChild>
                    <Link href="/candidats">
                        <ArrowLeft className="h-4 w-4" /> Retour à la liste
                    </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                    <Link href={`/candidats/edit/${candidat.id}`}>Modifier le profil</Link>
                </Button>
            </div>

            {/* Grille principale asymétrique (1/3 et 2/3) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

                {/* ================= CARTE PROFIL (GAUCHE) ================= */}
                <div className="col-span-1">
                    <Card className="text-center shadow-sm">
                        <CardContent className="pt-8 pb-6 flex flex-col items-center">
                            <Image
                                src={candidat.image || "/default-avatar.png"}
                                alt={candidat.name || "Candidat"}
                                width={100}
                                height={100}
                                className="w-24 h-24 rounded-full object-cover border-2 border-slate-100 shadow-sm mb-4"
                            />
                            <h1 className="text-xl font-bold tracking-tight text-gray-900">
                                {candidat.name || "Candidat Anonyme"}
                            </h1>
                        </CardContent>
                    </Card>
                </div>

                {/* ================= BLOCS INFORMATIONS (DROITE) ================= */}
                <div className="col-span-1 lg:col-span-2 space-y-6">

                    {/* Carte 1 : Détails de la candidature */}
                    <Card className="shadow-sm">
                        <CardHeader className="border-b bg-transparent py-4">
                            <CardTitle className="text-lg font-semibold flex items-center gap-2 text-blue-600">
                                <User className="h-5 w-5" />
                                Informations Personnelles
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                                {/* Poste ciblé */}
                                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                                    <Briefcase className="h-5 w-5 text-blue-600 mt-0.5" />
                                    <div className="space-y-0.5">
                                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Offre postulée</p>
                                        <p className="text-sm font-semibold text-gray-900">
                                            {offreTitle || "Aucun poste spécifié"}
                                        </p>
                                        {company && <p className="text-xs text-slate-500">Entreprise : {company}</p>}
                                    </div>
                                </div>

                                {/* Téléphone */}
                                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                                    <Phone className="h-5 w-5 text-emerald-600 mt-0.5" />
                                    <div className="space-y-0.5">
                                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Téléphone</p>
                                        <p className="text-sm font-semibold text-gray-900">
                                            {candidat.telephone || "Non renseigné"}
                                        </p>
                                    </div>
                                </div>

                                {/* Date candidature */}
                                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100 sm:col-span-2">
                                    <Calendar className="h-5 w-5 text-amber-600 mt-0.5" />
                                    <div className="space-y-0.5">
                                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Date de postulation</p>
                                        <p className="text-sm font-semibold text-gray-900">
                                            {candidat.createdAt ? new Date(candidat.createdAt).toLocaleDateString("fr-FR", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric",
                                            }) : "-"}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </CardContent>
                    </Card>

                    {/* Carte 2 : Curriculum Vitae (CV) */}
                    {/* Carte 2 : Curriculum Vitae (CV) */}
                    <Card className="shadow-sm">
                        <CardHeader className="border-b bg-transparent py-4">
                            <CardTitle className="text-lg font-semibold flex items-center gap-2 text-indigo-600">
                                <FileText className="h-5 w-5" />
                                Curriculum Vitae (CV)
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            {candidat.cv ? (
                                <div className="flex items-center justify-between p-4 border rounded-lg bg-slate-50 hover:bg-slate-100/70 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-indigo-50 rounded-md">
                                            <FileText className="h-8 w-8 text-indigo-600" />
                                        </div>
                                        <div>
                                            {/* Affiche le lien de manière propre */}
                                            <p className="text-sm font-bold text-gray-900">
                                                Document Curriculum Vitae
                                            </p>
                                            <span className="text-xs text-gray-400 block mt-0.5">Lien externe sécurisé</span>
                                        </div>
                                    </div>

                                    {/* Un vrai bouton shadcn pour ouvrir le lien */}
                                    <Button variant="outline" size="sm" asChild>
                                        <a
                                            href={candidat.cv}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Ouvrir le lien
                                        </a>
                                    </Button>
                                </div>
                            ) : (
                                <div className="text-center py-4 text-sm font-medium text-gray-400">
                                    Aucun lien de CV fourni pour le moment.
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
