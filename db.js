import mysql from "mysql2";

export const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "agromo"
});

db.connect((err) => {
  if (err) throw err;
  console.log("✅ Conectado a MySQL desde XAMPP");
});
