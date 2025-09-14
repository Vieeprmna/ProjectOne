import db from "../db.js";

export const createSale = (req, res) => {
  const { items } = req.body; // items = [{ barcode, qty }]
  
  let total = 0;
  let saleId;

  db.beginTransaction((err) => {
    if (err) return res.status(500).json({ error: err });

    // Insert sale (awal total 0)
    db.query("INSERT INTO sales (total) VALUES (0)", (err, result) => {
      if (err) return db.rollback(() => res.status(500).json({ error: err }));
      saleId = result.insertId;

      // Proses tiap item
      items.forEach((item) => {
        db.query("SELECT * FROM products WHERE barcode = ?", [item.barcode], (err, results) => {
          if (err || results.length === 0) {
            return db.rollback(() => res.status(500).json({ error: "Produk tidak ditemukan" }));
          }

          const product = results[0];
          const subtotal = product.harga * item.qty;
          total += subtotal;

          // Kurangi stok
          db.query("UPDATE products SET stok = stok - ? WHERE id = ?", [item.qty, product.id]);

          // Insert detail
          db.query(
            "INSERT INTO sale_items (sale_id, product_id, qty, subtotal) VALUES (?,?,?,?)",
            [saleId, product.id, item.qty, subtotal]
          );
        });
      });

      // Update total
      db.query("UPDATE sales SET total = ? WHERE id = ?", [total, saleId], (err) => {
        if (err) return db.rollback(() => res.status(500).json({ error: err }));

        db.commit((err) => {
          if (err) return db.rollback(() => res.status(500).json({ error: err }));
          res.json({ message: "Transaksi berhasil", saleId, total });
        });
      });
    });
  });
};

export const getSales = (req, res) => {
  db.query("SELECT * FROM sales", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};
