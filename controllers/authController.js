import db from "../db.js";
import bcrypt from "bcrypt";

export const createUser = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username dan password wajib diisi" });
  }

  // cek dulu apakah username sudah ada
  db.query("SELECT * FROM users WHERE username = ?", [username], (err, results) => {
    if (err) return res.status(500).json({ error: err });

    if (results.length > 0) {
      return res.status(400).json({ message: "Username sudah dipakai" });
    }

    // hash password
    bcrypt.hash(password, 10, (err, hash) => {
      if (err) return res.status(500).json({ error: err });

      // simpan user baru
      db.query(
        "INSERT INTO users (username, password) VALUES (?, ?)",
        [username, hash],
        (err, result) => {
          if (err) return res.status(500).json({ error: err });

          res.status(201).json({
            message: "User berhasil dibuat",
            userId: result.insertId,
          });
        }
      );
    });
  });
};

export const login = (req, res) => {
  const { username, password } = req.body;

  db.query("SELECT * FROM users WHERE username = ?", [username], (err, results) => {
    if (err) return res.status(500).json({ error: err });

    if (results.length === 0) return res.status(404).json({ message: "User not found" });

    const user = results[0];
    bcrypt.compare(password, user.password, (err, match) => {
      if (err) return res.status(500).json({ error: err });

      if (match) {
        res.json({ message: "Login success", user });
      } else {
        res.status(401).json({ message: "Invalid password" });
      }
    });
  });
};

