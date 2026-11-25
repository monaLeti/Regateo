/**
 * Create an agent who initialize a database with random data to be used later
 * 
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Database from "better-sqlite3";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sqlDirectory = path.join(__dirname, "sql");
// Read sql/init.sql to create DB and tables
export const initDB = () => {
    const sql = fs.readFileSync(path.join(sqlDirectory, 'init.sql'), "utf8");
    const dbPath = path.join(__dirname, "regateo.db");
    const db = new Database(dbPath);
    try {
        db.exec(sql);
    } catch (error) {
        console.log('Error initiating DB while trying to execute sql sentence');
        console.log(error);
    }
}

initDB();