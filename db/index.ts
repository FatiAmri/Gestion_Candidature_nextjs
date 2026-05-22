import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from '../drizzle/schema'; // Pointe vers les fichiers générés

// Crée la connexion MySQL
const poolConnection = mysql.createPool(process.env.DATABASE_URL!);

// Initialise Drizzle avec votre schéma existant
export const db = drizzle(poolConnection, { schema, mode: 'default' });