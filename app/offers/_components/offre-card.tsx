"use client";

import { useState } from "react";
import OffreModalEdit, { type Offre } from "./offre-modal-edit"; // <-- Étape 1 : Importer le type unifié ici
import { deleteOfferAction } from "@/app/actions/offers";

interface OffreCardProps {
    offre: Offre;
    onDeleteSuccess: (id: number) => void; // Fonction pour mettre à jour la liste parent
}

export default function OffreCard({ offre, onDeleteSuccess }: OffreCardProps) {
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        if (!confirm("Voulez-vous vraiment supprimer cette offre ?")) return;

        setIsDeleting(true);
        const res = await deleteOfferAction(offre.id);

        if (res.success) {
            onDeleteSuccess(offre.id); // Supprime la carte de l'affichage
        } else {
            alert("Erreur lors de la suppression");
            setIsDeleting(false);
        }
    };

    return (
        <div className="border rounded-xl p-5 shadow-sm hover:shadow-md transition bg-white flex flex-col justify-between">
            <div>
                <h2 className="text-xl font-semibold text-gray-800">{offre.title}</h2>
                <p className="text-sm text-blue-600 font-medium my-1">{offre.company}</p>
                <p className="text-gray-600 text-sm mt-2 line-clamp-3">{offre.bio}</p>
            </div>

            <div className="mt-4 flex gap-2 justify-end border-t pt-3">
                <button
                    onClick={() => setIsEditOpen(true)}
                    className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-md transition"
                >
                    Modifier
                </button>
                <button
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="text-sm bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-md transition disabled:opacity-50"
                >
                    {isDeleting ? "Suppression..." : "Supprimer"}
                </button>
            </div>

            {isEditOpen && <OffreModalEdit offre={offre} onClose={() => setIsEditOpen(false)} />}
        </div>
    );
}
