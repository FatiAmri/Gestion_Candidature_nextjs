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

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import Image from "next/image";
import { deleteCandidat } from "@/app/actions/candidats"; // 👈 Import de l'action de suppression ici
import { Copy, FileText, FileSpreadsheet, FileCode, Printer, RotateCcw } from "lucide-react";

export interface CandidatRow {
    candidat: {
        id: number;
        name: string | null;
        telephone: string | null;
        image: string | null;
        cv: string | null;
        createdAt: string | Date | null;
    };
    offreTitle: string | null;
}

interface DataTableProps {
  data: CandidatRow[]; //Utilisation du type ici
}

export function MyDataTable({ data }: DataTableProps) {
    const [globalFilter, setGlobalFilter] = React.useState("");
    const [sorting, setSorting] = React.useState<SortingState>([]);

    // 📝 Les colonnes sont maintenant définies ici, du côté CLIENT !
    const columns: ColumnDef<CandidatRow>[] = [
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
                <div className="flex justify-end items-center gap-2">
                    <Button variant="outline" size="sm" asChild>
                        <Link href={`/candidats/edit/${row.original.candidat.id}`}>Modifier</Link>
                    </Button>

                    {/* Formulaire de suppression avec Server Action inline */}
                    <form action={async () => {
                        await deleteCandidat(row.original.candidat.id);
                    }}>
                        <Button variant="destructive" size="sm" type="submit">
                            Supprimer
                        </Button>
                    </form>
                </div>
            ),
        },
    ];

    const table = useReactTable({
        data,
        columns,
        state: {
            globalFilter,
            sorting,
        },
        onSortingChange: setSorting,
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

    const exportToCSV = () => {
        const headers = ["Image", "Date candidature", "Nom complet", "Téléphone", "Offre", "Lien CV"];
        const rows = table.getCoreRowModel().rows.map((row) => [
            row.original.candidat.image || "",
            row.original.candidat.createdAt || "",
            row.original.candidat.name || "",
            row.original.candidat.telephone || "",
            row.original.offreTitle || "",
            row.original.candidat.cv || "",
        ]);
        const csvContent = [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `export_candidats.csv`);
        link.click();
    };

    const pageIndex = table.getState().pagination.pageIndex;
    const pageCount = table.getPageCount();
    const pageNumbers = Array.from({ length: pageCount }, (_, i) => i);

    return (
        <div className="space-y-4 bg-white p-4 border rounded-lg shadow-sm text-gray-800">
            {/* BARRE D'OUTILS */}
            <div className="flex flex-wrap items-center gap-1 bg-gray-50 p-2 rounded-t-lg border-b">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:bg-gray-200" title="Copier"><Copy className="h-4 w-4" /></Button>
                <Button onClick={exportToCSV} variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:bg-gray-200" title="CSV"><FileText className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:bg-gray-200" title="Excel"><FileSpreadsheet className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:bg-gray-200" title="PDF"><FileCode className="h-4 w-4" /></Button>
                <Button onClick={() => window.print()} variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:bg-gray-200" title="Imprimer"><Printer className="h-4 w-4" /></Button>
                <Button onClick={() => { setGlobalFilter(""); table.resetPageIndex(); table.resetSorting(); }} variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:bg-gray-200" title="Actualiser"><RotateCcw className="h-4 w-4" /></Button>
            </div>

            {/* CONTRÔLES */}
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

            {/* TABLEAU */}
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

            {/* FOOTER PAGINATION */}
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
        </div>
    );
}
