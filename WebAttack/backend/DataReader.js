import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("../AttacksDB.db");

export function GetAll() {
    const query = db.prepare("SELECT * FROM attacks");
    const rows = query.all();

    return rows;
}

console.log(GetAll());