import path from "node:path";
import { fileURLToPath } from "node:url";
import Database from "better-sqlite3";
import { SqliteSaver } from "@langchain/langgraph-checkpoint-sqlite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, "regateo.db");
const dbAgent = path.join(__dirname, "agent.db");

export const db = new Database(dbPath);
export const checkpointer = SqliteSaver.fromConnString(dbPath);
