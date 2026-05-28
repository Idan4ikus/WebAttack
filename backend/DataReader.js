import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('AttacksDB.db'); // Use a filename like 'data.db' for persistence

// // Create a table
// db.exec("CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT)");

// // Insert data
// const insert = db.prepare("INSERT INTO users (name) VALUES (?)");
// insert.run("Alice");

// // Query data
// const query = db.prepare("SELECT * FROM users");
// console.log(query.all()); // [{ id: 1, name: 'Alice' }]

export function GetAll(){
    const query = db.prepare("SELECT * FROM attacks");
    console.log(query.all());
    return(query.all());
}