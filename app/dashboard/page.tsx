"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Briefcase, Building2, BarChart3 } from "lucide-react";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

// Définition des données fictives du graphique
const chartData = [
    { month: "Janvier", candidatures: 186 },
    { month: "Février", candidatures: 305 },
    { month: "Mars", candidatures: 237 },
    { month: "Avril", candidatures: 73 },
    { month: "Mai", candidatures: 209 },
    { month: "Juin", candidatures: 214 },
];

// Configuration des couleurs du graphique via le token Shadcn
const chartConfig = {
    candidatures: {
        label: "Candidatures",
        color: "hsl(var(--primary))", 
    },
} satisfies ChartConfig;

export default function DashboardPage() {
    return (
        <div className="space-y-6 py-6 px-4 max-w-7xl mx-auto">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Tableau de Bord</h1>
                <p className="text-gray-500">Bienvenue dans votre espace de gestion.</p>
            </div>

            {/* Grille des 3 Cartes de Statistiques */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Carte 1 : Candidats */}
                <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium text-gray-600">Total Candidats</CardTitle>
                        <User className="h-4 w-4 text-blue-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-gray-900">1,248</div>
                        <p className="text-xs text-muted-foreground mt-1">+12% depuis le mois dernier</p>
                    </CardContent>
                </Card>

                {/* Carte 2 : Offres */}
                <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium text-gray-600">Offres Actives</CardTitle>
                        <Briefcase className="h-4 w-4 text-emerald-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-gray-900">42</div>
                        <p className="text-xs text-muted-foreground mt-1">5 nouvelles cette semaine</p>
                    </CardContent>
                </Card>

                {/* Carte 3 : Entreprises partenaires */}
                <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium text-gray-600">Entreprises</CardTitle>
                        <Building2 className="h-4 w-4 text-amber-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-gray-900">18</div>
                        <p className="text-xs text-muted-foreground mt-1">Recruteurs enregistrés</p>
                    </CardContent>
                </Card>
            </div>

            {/* ================= LE GRAPHIQUE SHADCN (Placé à l'extérieur de la grille pour occuper toute la largeur) ================= */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle className="text-lg font-semibold flex items-center gap-2 text-gray-800">
                        <BarChart3 className="h-5 w-5 text-primary" />
                        Évolution des Candidatures
                    </CardTitle>
                    <CardDescription>Nombre total de postulations reçues au cours des 6 derniers mois.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="min-h-50 h-75 w-full">
                        <BarChart accessibilityLayer data={chartData}>
                            <CartesianGrid vertical={false} className="stroke-muted/40" />
                            <XAxis
                                dataKey="month"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                                tickFormatter={(value) => value.slice(0, 4)} 
                                className="text-xs fill-muted-foreground"
                            />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="candidatures" fill="var(--color-candidatures)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    );
}
