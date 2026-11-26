/**
 * Create an agent who initialize a database with random data to be used later
 * 
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Database from "better-sqlite3";
import { z } from "zod";
import { tool, createAgent } from "langchain"

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sqlDirectory = path.join(__dirname, "sql");
const dbPath = path.join(__dirname, "regateo.db");
const db = new Database(dbPath);

// Read sql/init.sql to create Tables
function initDB(db: Database.Database) {
    const sql = fs.readFileSync(path.join(sqlDirectory, 'init.sql'), "utf8");
    db.exec(sql);
    return sql;
}

async function insertDataToDatabase(sqlSchema: string) {
    // Create the agent who will be added random data to each table
    const addDataPrompt = `
        You are an agent who is going to insert data inside the two tables: Users and Products.
        Rules:
        - Each user is able to create several products. Follow the schema defined inside
        ${sqlSchema}. You will see that User contains a name, Product also has name and other parameters.
        - Add 5 users with different names
        - Add 5 products per user. Some products refers to the same object. Por example, user A and user B sell similar product B
        - Some products has better description than others.
        - Return a summary about what you have done.
    `;


    const initializeDB = tool(({insertQuery}) => {
        return db.prepare(insertQuery).run()
    }, {
        name: "init_db",
        description: "Execute INSERT SQL command",
        schema: z.object({
            insertQuery: z.string().describe("The INSERT command")
        })
    });

    const agent = createAgent({
        model: 'anthropic:claude-sonnet-4-6',
        tools: [initializeDB],
        systemPrompt: addDataPrompt
    });

    const result = await agent.invoke({
        messages: [{
            role: "user",
            content: "Initialize the regateo database and tell me where is my database"
        }]},
    );
    console.log('DATABASE INITIALIZED', result.messages.at(-1)?.content)
}

async function main() {
    try {
        const sqlSchema = initDB(db);
        await insertDataToDatabase(sqlSchema);
    } catch (error) {
        if (error instanceof Error) {
            console.error('Failed to initialized DB', error);
        } else {
            console.error('An unknown error occurs');
        }
    }
}
main();
