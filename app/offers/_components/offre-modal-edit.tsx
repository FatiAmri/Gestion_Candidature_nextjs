"use client";
import { offers } from "@/drizzle/schema";

// On crée le type TypeScript exact basé sur la table "offers"
export type Offre = typeof offers.$inferSelect;

export default function OffreModalEdit({offre, onClose }: {offre: Offre; onClose: () => void }) {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Votre logique de création (ex: Server Action ou API route)
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg transform transition-all">
                <h2 className="text-xl font-bold mb-4">Créer une offre</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Titre offre</label>
                        <input type="text" required className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none" defaultValue={offre.title ?? ""} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Entreprise</label>
                        <input type="text" required className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none" defaultValue={offre.company}/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Description (Bio)</label>
                        <textarea rows={3} required className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none" defaultValue={offre.bio}/>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <button type="button" onClick={onClose} className="border px-4 py-2 rounded-lg hover:bg-gray-50">
                            Annuler
                        </button>
                        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                            Enregistrer
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
