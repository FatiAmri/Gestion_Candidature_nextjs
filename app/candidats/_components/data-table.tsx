"use client";

import * as React from "react";
import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    getFilteredRowModel,
    getSortedRowModel,
    SortingState,
    useReactTable,
} from "@tanstack/react-table";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link";
import Image from "next/image";
import { deleteCandidat } from "@/app/actions/candidats"; //Import de l'action de suppression ici
import { Copy, FileText, FileSpreadsheet, FileCode, Printer, RotateCcw, Filter, Eye, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

export interface CandidatRow {
    candidat: {
        id: number;
        name: string | null;
        telephone: string | null;
        image: string | null;
        cv: string | null;
        createdAt: string | Date | null;
        offerId: number | null;
    };
    offreTitle: string | null;
}

interface DataTableProps {
    data: CandidatRow[]; //Utilisation du type ici
}

export function MyDataTable({ data }: DataTableProps) {
    const [globalFilter, setGlobalFilter] = React.useState("");
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [rowSelection, setRowSelection] = React.useState({});

    // 1. États pour la saisie en direct dans les inputs
    const [inputName, setInputName] = React.useState("");
    const [inputPhone, setInputPhone] = React.useState("");
    const [inputOffer, setInputOffer] = React.useState("");

    // 2. États officiels qui filtrent le tableau (activés uniquement au clic du bouton)
    const [filterName, setFilterName] = React.useState("");
    const [filterPhone, setFilterPhone] = React.useState("");
    const [filterOffer, setFilterOffer] = React.useState("");

    const [uniqueOffers, setUniqueOffers] = React.useState<{ id: number; title: string }[]>([]);

    React.useEffect(() => {
        const map = new Map<number, string>();

        data.forEach((item) => {
            if (item.candidat.offerId && item.offreTitle) {
                map.set(item.candidat.offerId, item.offreTitle);
            }
        });

        setUniqueOffers(
            Array.from(map.entries()).map(([id, title]) => ({ id, title }))
        );
    }, [data]); // Se déclenche uniquement si la data change

    // B. Fonction déclenchée lors du clic sur le bouton "Filtrer"
    const handleFilterSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFilterName(inputName.trim().toLowerCase());
        setFilterPhone(inputPhone.trim());
        setFilterOffer(inputOffer);
    };

    // C. Filtre le tableau en comparant chaque ligne avec les 3 états officiels
    const filteredData = React.useMemo(() => {
        return data.filter((row) => {
            const matchName = row.candidat.name?.toLowerCase().includes(filterName) ?? true;
            const matchPhone = row.candidat.telephone?.includes(filterPhone) ?? true;
            const matchOffer = filterOffer === "" || row.candidat.offerId === Number(filterOffer);
            return matchName && matchPhone && matchOffer;
        });
    }, [data, filterName, filterPhone, filterOffer]);

    const columns: ColumnDef<CandidatRow>[] = [
        {
            id: "select",
            header: ({ table }) => (
                <Checkbox
                    checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
                    onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                    aria-label="Select all"
                    className="translate-y-[2px]"
                />
            ),
            cell: ({ row }) => (
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                    className="translate-y-[2px]"
                />
            ),
            enableSorting: false,
            enableHiding: false,
        },
        {
            header: "Image",
            cell: ({ row }) => (
                <Image
                    src={row.original.candidat.image || "/default-avatar.png"}
                    alt={row.original.candidat.name || "Candidat"}
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full object-cover border"
                />
            ),
        },
        {
            header: "Date candidature",
            cell: ({ row }) => {
                const date = row.original.candidat.createdAt;
                return date ? new Date(date).toLocaleDateString("fr-FR") : "-";
            },
        },
        {
            header: "Nom complet",
            cell: ({ row }) => <span className="font-medium">{row.original.candidat.name || "N/A"}</span>,
        },
        {
            header: "Téléphone",
            cell: ({ row }) => row.original.candidat.telephone || "-",
        },
        {
            header: "Offre (Poste)",
            cell: ({ row }) => (
                <span className="px-2 py-1 text-xs font-semibold rounded bg-blue-50 text-blue-700 border border-blue-100">
                    {row.original.offreTitle || "Aucun poste spécifié"}
                </span>
            ),
        },
        {
            header: "Lien CV",
            cell: ({ row }) =>
                row.original.candidat.cv ? (
                    <a
                        href={row.original.candidat.cv}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline hover:text-blue-800 text-sm"
                    >
                        Voir le CV
                    </a>
                ) : (
                    <span className="text-gray-400 text-sm">Aucun</span>
                ),
        },
        {
            header: "Actions",
            id: "actions",
            cell: ({ row }) => (
                <div className="flex items-center gap-1.5 justify-end">
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 text-blue-600 border-blue-200 hover:bg-blue-50 hover:text-blue-700 shadow-sm"
                        asChild
                    >
                        <Link href={`/candidats/${row.original.candidat.id}`} title="Afficher les détails">
                            <Eye className="h-4 w-4" />
                        </Link>
                    </Button>

                    <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 text-amber-600 border-amber-200 hover:bg-amber-50 hover:text-amber-700 shadow-sm"
                        asChild
                    >
                        <Link href={`/candidats/edit/${row.original.candidat.id}`} title="Modifier le candidat">
                            <Pencil className="h-4 w-4" />
                        </Link>
                    </Button>

                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 shadow-sm"
                                title="Supprimer le candidat"
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </AlertDialogTrigger>

                        <AlertDialogContent className="bg-white">
                            <AlertDialogHeader>
                                <AlertDialogTitle>Êtes-vous absolument sûr ?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Cette action est irréversible. Cela supprimera définitivement le profil du candidat de la base de données.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Annuler</AlertDialogCancel>

                                <form
                                    action={async () => {
                                        try {
                                            await deleteCandidat(row.original.candidat.id);
                                            toast.success("Succès", { description: "Le candidat a été supprimé." });
                                        } catch {
                                            toast.error("Erreur", { description: "Impossible de supprimer ce candidat." });
                                        }
                                    }}
                                >
                                    <AlertDialogAction
                                        type="submit"
                                        className="bg-red-600 hover:bg-red-700 text-white"
                                    >
                                        Supprimer
                                    </AlertDialogAction>
                                </form>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            ),
        }
    ];

    const table = useReactTable({
        data: filteredData,
        columns,
        state: {
            globalFilter,
            sorting,
            rowSelection,
        },
        onSortingChange: setSorting,
        onRowSelectionChange: setRowSelection,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        initialState: {
            pagination: {
                pageSize: 10,
            },
        },
    });

    //Fonction centrale pour récupérer UNIQUEMENT les lignes filtrées à l'écran
    const getFilteredDataForExport = () => {
        const headers = ["Date candidature", "Nom complet", "Téléphone", "Offre", "Lien CV"];

        // table.getFilteredRowModel().rows contient uniquement les candidats après filtrage
        const rows = table.getFilteredRowModel().rows.map((row) => [
            row.original.candidat.createdAt ? new Date(row.original.candidat.createdAt).toLocaleDateString("fr-FR") : "-",
            row.original.candidat.name || "N/A",
            row.original.candidat.telephone || "-",
            row.original.offreTitle || "Aucun poste",
            row.original.candidat.cv || "Aucun",
        ]);

        return { headers, rows };
    };

    const handleResetFilters = () => {
        // 1. Khwi l-saisie d l-inputs visible fl-mshat
        setInputName("");
        setInputPhone("");
        setInputOffer("");

        // 2. Khwi l-filtre l-officiel dyal TanStack bach l-tableau i-rjâ3 kamel
        setFilterName("");
        setFilterPhone("");
        setFilterOffer("");

        // 3. Rjâ3 l l-page l-ola dyal l-pagination
        table.resetPageIndex();
    };

    //COPIER LES DONNÉES FILTRÉES
    const handleCopy = () => {
        const { headers, rows } = getFilteredDataForExport();
        const textContent = [headers.join("\t"), ...rows.map(r => r.join("\t"))].join("\n");

        navigator.clipboard.writeText(textContent);
        alert("📋 Candidats filtrés copiés dans le presse-papiers !");
    };

    // EXPORTER EN CSV FILTRÉ
    const exportToCSV = () => {
        const { headers, rows } = getFilteredDataForExport();
        // \uFEFF permet à Excel d'ouvrir le CSV en gérant correctement les accents français
        const csvContent = "\uFEFF" + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `candidats_filtres.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    // EXPORTER EN EXCEL FILTRÉ (Format HTML léger reconnu par Excel)
    const exportToExcel = () => {
        const { headers, rows } = getFilteredDataForExport();
        let tableHtml = `<table border="1"><thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>`;
        rows.forEach(row => {
            tableHtml += `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`;
        });
        tableHtml += "</tbody></table>";

        const blob = new Blob([tableHtml], { type: "application/vnd.ms-excel" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `candidats_filtres.xls`;
        link.click();
        URL.revokeObjectURL(url);
    };

    const pageIndex = table.getState().pagination.pageIndex;
    const pageCount = table.getPageCount();
    const pageNumbers = Array.from({ length: pageCount }, (_, i) => i);

    const selectedRowsCount = table.getFilteredSelectedRowModel().rows.length;

    return (
        <div className="space-y-4 bg-white p-4 border rounded-lg shadow-sm text-gray-800">

            {/* 🔍 BARRE DE FILTRAGE AVANCÉE */}
            <form onSubmit={handleFilterSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-gray-50 p-3 rounded-lg border items-end mb-4">
                <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-600">Nom complet</label>
                    <Input
                        placeholder="Rechercher par nom..."
                        value={inputName}
                        onChange={(e) => setInputName(e.target.value)}
                        className="h-9 bg-white"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-600">Téléphone</label>
                    <Input
                        placeholder="Rechercher par tél..."
                        value={inputPhone}
                        onChange={(e) => setInputPhone(e.target.value)}
                        className="h-9 bg-white"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-600">Offre (Poste)</label>
                    <select
                        value={inputOffer}
                        onChange={(e) => setInputOffer(e.target.value)}
                        className="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm shadow-sm transition-colors outline-none focus:ring-1 focus:ring-blue-500"
                    >
                        <option value="">Toutes les offres</option>
                        {uniqueOffers.map((offre) => (
                            <option key={offre.id} value={offre.id}>
                                {offre.title}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="flex gap-2">
                    <Button
                        type="submit"
                        size="sm"
                        className="h-9 flex-1 bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-1"
                    >
                        <Filter className="h-4 w-4" /> Filtrer
                    </Button>

                    <Button
                        type="button"
                        onClick={handleResetFilters}
                        variant="outline"
                        size="sm"
                        className="h-9 border-gray-300 text-gray-600 hover:bg-gray-100 flex items-center justify-center gap-1"
                    >
                        <RotateCcw className="h-4 w-4" /> Reset
                    </Button>
                </div>
        </form>

            {/* BARRE D'OUTILS */ }
    <div className="flex flex-wrap items-center gap-1 bg-gray-50 p-2 rounded-t-lg border-b">
        <Button onClick={handleCopy} variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:bg-gray-200" title="Copier"><Copy className="h-4 w-4" /></Button>
        <Button onClick={exportToCSV} variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:bg-gray-200" title="CSV"><FileText className="h-4 w-4" /></Button>
        <Button onClick={exportToExcel} variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:bg-gray-200" title="Excel"><FileSpreadsheet className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:bg-gray-200" title="PDF"><FileCode className="h-4 w-4" /></Button>
        <Button onClick={() => window.print()} variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:bg-gray-200" title="Imprimer"><Printer className="h-4 w-4" /></Button>
        <Button onClick={() => { setGlobalFilter(""); table.resetPageIndex(); table.resetSorting(); }} variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:bg-gray-200" title="Actualiser"><RotateCcw className="h-4 w-4" /></Button>
    </div>

    {
        selectedRowsCount > 0 && (
            <div className="mt-2 text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1.5 rounded-md border border-blue-100 inline-block">
                {selectedRowsCount} candidats sélectionnés
            </div>
        )
    }

    {/* CONTRÔLES */ }
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-1">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>Show</span>
            <select value={table.getState().pagination.pageSize} onChange={(e) => table.setPageSize(Number(e.target.value))} className="h-8 rounded border border-gray-300 bg-white px-2 text-sm">
                {[5, 10, 25, 50].map((size) => <option key={size} value={size}>{size}</option>)}
            </select>
            <span>entries</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>Search:</span>
            <Input value={globalFilter} onChange={(event) => setGlobalFilter(event.target.value)} className="h-8 w-44 bg-white border-gray-300" />
        </div>
    </div>

    {/* TABLEAU */ }
    <div className="rounded-md border border-gray-200 overflow-hidden">
        <Table>
            <TableHeader className="bg-gray-50 border-b">
                {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id} className="hover:bg-transparent">
                        {headerGroup.headers.map((header) => (
                            <TableHead key={header.id} className="font-semibold text-gray-700 border-r last:border-r-0 h-10 px-4">
                                {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                            </TableHead>
                        ))}
                    </TableRow>
                ))}
            </TableHeader>
            <TableBody>
                {table.getRowModel().rows?.length ? (
                    table.getRowModel().rows.map((row, index) => (
                        <TableRow key={row.id} className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50/50"} hover:bg-gray-100 border-b`}>
                            {row.getVisibleCells().map((cell) => (
                                <TableCell key={cell.id} className="border-r last:border-r-0 px-4 py-2.5">
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))
                ) : (
                    <TableRow>
                        <TableCell colSpan={columns.length} className="h-24 text-center text-gray-500">Aucune donnée disponible</TableCell>
                    </TableRow>
                )}
            </TableBody>
        </Table>
    </div>

    {/* FOOTER PAGINATION */ }
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-1 pt-2">
        <div className="text-sm text-gray-600">
            Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to {Math.min((table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize, data.length)} of {data.length} entries
        </div>
        <div className="flex items-center -space-x-px rounded-md shadow-sm">
            <Button variant="outline" className="h-8 rounded-l-md px-3 border-gray-300 bg-white text-gray-600" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>Previous</Button>
            {pageNumbers.map((page) => (
                <Button key={page} variant={pageIndex === page ? "default" : "outline"} className={`h-8 w-8 border-gray-300 text-xs rounded-none ${pageIndex === page ? "bg-blue-600 text-white" : "bg-white text-gray-600"}`} onClick={() => table.setPageIndex(page)}>{page + 1}</Button>
            ))}
            <Button variant="outline" className="h-8 rounded-r-md px-3 border-gray-300 bg-white text-gray-600" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>Next</Button>
        </div>
    </div>
        </div >
    );
}
