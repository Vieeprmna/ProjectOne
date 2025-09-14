import db from "../db.js";

export const getProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

export const addProduct = (req, res) => {
  const { barcode, nama, harga, stok } = req.body;

  db.query(
    "INSERT INTO products (barcode, nama, harga, stok) VALUES (?,?,?,?)",
    [barcode, nama, harga, stok],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Produk ditambahkan" });
    }
  );
};

export const restock = (req, res) => {
  const { barcode, qty } = req.body;

  db.query(
    "UPDATE products SET stok = stok + ? WHERE barcode = ?",
    [qty, barcode],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Stok ditambah" });
    }
  );
};
