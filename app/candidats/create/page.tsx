"use client";

import * as React from "react";
import { createCandidat, getOffresTitles } from "@/app/actions/candidats";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

// Les imports Combobox, Date Picker, Dropzone
import { Check, ChevronsUpDown, CalendarIcon, UploadCloud, File, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDropzone } from "react-dropzone";
import { format } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

// Definition dyal type Offre bach tkhdm lik listeOffres bla error
interface Offre {
    id: number;
    title: string | null;
}

export default function CreateCandidatPage() {

    const [listeOffres, setListeOffres] = React.useState<Offre[]>([]);

    React.useEffect(() => {
        getOffresTitles().then((data) => {
            setListeOffres(data);
        });
    }, []);

    // 3. Les états pour le Combobox, le Date Picker et la Dropzone
    const [openOffre, setOpenOffre] = React.useState(false);
    const [selectedOffreId, setSelectedOffreId] = React.useState("");
    const [dateNaissance, setDateNaissance] = React.useState<Date>();
    // 1. Définir l'état comme File ou null
    const [uploadedFile, setUploadedFile] = React.useState<File | null>(null);

    // 2. Prendre uniquement le premier fichier [0]
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: { "image/*": [".jpeg", ".jpg", ".png", ".webp"] },
        maxFiles: 1,
        onDrop: (acceptedFiles) => {
            if (acceptedFiles && acceptedFiles.length > 0) {
                setUploadedFile(acceptedFiles[0]); // 👈 Khass darori [0] hna !
            }
        },
    });

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Nouveau Candidat</h1>
                <Button variant="outline" asChild>
                    <Link href="/candidats">Retour à la liste</Link>
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Informations du profil</CardTitle>
                    <CardDescription>Remplissez les champs pour ajouter le candidat.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={createCandidat} className="space-y-4">

                        {/* Inputs hidden dyal l-Combobox w l-Date Picker bach tqrahom l-Server Action dyalk direct */}
                        <input type="hidden" name="offer" value={selectedOffreId} />
                        <input
                            type="hidden"
                            name="date_naissance"
                            value={dateNaissance ? format(dateNaissance, "yyyy-MM-dd") : ""}
                        />

                        {/* 1. Nom complet */}
                        <div className="space-y-2">
                            <Label htmlFor="name">Nom complet</Label>
                            <Input id="name" name="name" placeholder="Ex: Ahmed Mansouri" required />
                        </div>

                        {/* 2. Téléphone */}
                        <div className="space-y-2">
                            <Label htmlFor="telephone">Téléphone</Label>
                            <Input id="telephone" name="telephone" placeholder="0600000000" />
                        </div>

                        {/* 3. CV (Lien URL) */}
                        <div className="space-y-2">
                            <Label htmlFor="cv">Lien du CV (Google Drive, Dropbox...)</Label>
                            <Input id="cv" name="cv" type="url" placeholder="https://example.com" required />
                        </div>

                        {/* 4. Date de Naissance (Nouveau Shadcn Date Picker) */}
                        <div className="space-y-2 flex flex-col">
                            <Label>Date de Naissance</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        type="button" // Force variant to button to avoid form submit on click
                                        variant={"outline"}
                                        className={cn(
                                            "w-full justify-start text-left font-normal",
                                            !dateNaissance && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {dateNaissance ? format(dateNaissance, "dd/MM/yyyy") : <span>Sélectionnez une date</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={dateNaissance}
                                        onSelect={setDateNaissance}
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>

                        {/* 5. Offre / Poste (Nouveau Shadcn Combobox) */}
                        <div className="space-y-2 flex flex-col">
                            <Label>Offre (Poste)</Label>
                            <Popover open={openOffre} onOpenChange={setOpenOffre}>
                                <PopoverTrigger asChild>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        role="combobox"
                                        aria-expanded={openOffre}
                                        className="w-full justify-between font-normal text-left"
                                    >
                                        {selectedOffreId
                                            ? listeOffres.find((offre) => String(offre.id) === selectedOffreId)?.title ?? "Sans titre"
                                            : "Sélectionnez une offre..."}
                                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start">
                                    <Command>
                                        <CommandInput placeholder="Rechercher une offre..." />
                                        <CommandList>
                                            <CommandEmpty>Aucune offre trouvée.</CommandEmpty>
                                            <CommandGroup>
                                                {listeOffres.map((offre) => (
                                                    <CommandItem
                                                        key={offre.id}
                                                        value={offre.title ?? ""}
                                                        onSelect={() => {
                                                            setSelectedOffreId(String(offre.id));
                                                            setOpenOffre(false);
                                                        }}
                                                    >
                                                        <Check
                                                            className={cn(
                                                                "mr-2 h-4 w-4",
                                                                selectedOffreId === String(offre.id) ? "opacity-100" : "opacity-0"
                                                            )}
                                                        />
                                                        {offre.title ?? "Sans titre"}
                                                    </CommandItem>
                                                ))}
                                            </CommandGroup>
                                        </CommandList>
                                    </Command>
                                </PopoverContent>
                            </Popover>
                        </div>

                        {/* 6. Image de profil */}
                        <div className="space-y-2">
                            <Label>Photo du candidat</Label>

                            {!uploadedFile ? (
                                /* Zone de Drag & Drop quand il n'y a pas encore d'image */
                                <div
                                    {...getRootProps()}
                                    className={cn(
                                        "border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors duration-200",
                                        isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/20 hover:bg-muted/30"
                                    )}
                                >
                                    {/* L'input HTML masqué requis pour envoyer le fichier dans la Server Action */}
                                    <input {...getInputProps()} name="image" />

                                    <UploadCloud className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                                    <p className="text-sm font-medium text-gray-700">
                                        {isDragActive ? "Lâchez l'image ici..." : "Glissez-déposez la photo, ou cliquez pour chercher"}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-1">Format acceptés : PNG, JPG ou WEBP (Max 5MB)</p>
                                </div>
                            ) : (
                                /* Zone d'affichage une fois que l'image est sélectionnée */
                                <div className="flex items-center justify-between p-3 border rounded-lg bg-muted/40">
                                    <div className="flex items-center gap-3 overflow-hidden">
                                        {/* Petit aperçu miniature de l'image sélectionnée */}
                                        <Image
                                            src={URL.createObjectURL(uploadedFile)}
                                            alt="Preview"
                                            width={40} // Équivalent de h-10 (40px)
                                            height={40} // Équivalent de w-10 (40px)
                                            className="rounded-full object-cover border"
                                        />
                                        <div className="overflow-hidden">
                                            <p className="text-sm font-medium truncate text-gray-800 max-w-xs">
                                                {uploadedFile.name}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Bouton pour supprimer l'image et en choisir une autre */}
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="h-7 w-7 text-muted-foreground hover:text-destructive"
                                        onClick={() => setUploadedFile(null)}
                                    >
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            )}
                        </div>
                        <Button type="submit" className="w-full">
                            Enregistrer le candidat
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
