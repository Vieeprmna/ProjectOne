import mysql from "mysql";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "kasir_kucing"
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL gagal konek:", err.message);
    return;
  }
  console.log("✅ MySQL Connected");
});

export default db;
