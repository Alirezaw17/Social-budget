import db from "../db/db.mjs";
import crypto from "crypto";
import { promisify } from "util";

// Promisify the scrypt function for async/await usage
const scryptAsync = promisify(crypto.scrypt);

const loginUser = (username, password) => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM users WHERE username=?";
    db.get(sql, [username], (err, row) => {
      if (err) {
        reject(err);
      } else if (!row) {
        resolve(false);
      } else {
        const user = {
          id: row.id,
          username: row.username,
          email: row.email,
          role: row.role,
        };
        scryptAsync(password, row.salt, 32)
          .then((hashedPassword) => {
            if (
              !crypto.timingSafeEqual(
                Buffer.from(row.password_hash, "hex"),
                hashedPassword
              )
            ) {
              resolve(false);
            } else {
              resolve(user);
            }
          })
          .catch((err) => {
            reject(err);
          });
      }
    });
  });
};

export default { loginUser };
