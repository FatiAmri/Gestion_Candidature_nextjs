"use client";

import { useState, useEffect } from "react";
import OffreCard from "./_components/offre-card";
import OffreModalCreate from "./_components/offre-modal-create";
import { type Offre } from "./_components/offre-modal-edit";
import { getOffersAction } from "@/app/actions/offers";

export default function OffresPage() {
    // On commence avec un tableau vide, plus de fausses données !
    const [offres, setOffres] = useState<Offre[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    // Charger les offres depuis la base de données
    useEffect(() => {
        async function loadOffers() {
            const response = await getOffersAction();
            if (response.success) {
                setOffres(response.data);
            }
            setIsLoading(false);
        }
        loadOffers();
    }, []); // Le tableau vide [] fait s'exécuter le code une seule fois au chargement

    const handleDeleteSuccess = (id: number) => {
        setOffres((prevOffres) => prevOffres.filter((o) => o.id !== id));
    };
    
    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Liste des Offres</h1>
                <button
                    onClick={() => setIsCreateOpen(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    + Ajouter une offre
                </button>
            </div>

            {/* Gestion des états de chargement et d'affichage */}
            {isLoading ? (
                <p className="text-gray-500 text-center py-10">Chargement des offres en cours...</p>
            ) : offres.length === 0 ? (
                <p className="text-gray-500 text-center py-10">Aucune offre trouvée dans la base de données.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {offres.map((offre) => (
                        <OffreCard
                            key={offre.id}
                            offre={offre}
                            onDeleteSuccess={(id) => handleDeleteSuccess(id)}
                        />
                    ))}
                </div>
            )}

            {/* Popup de création */}
            {isCreateOpen && <OffreModalCreate onClose={() => setIsCreateOpen(false)} />}
        </div>
    );
}
