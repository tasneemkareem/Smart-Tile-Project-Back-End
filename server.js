const express = require("express");
const sql = require("msnodesqlv8");
const cors = require("cors");

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const connectionString = 
  "Driver={ODBC Driver 17 for SQL Server};Server=.;Database=smartTileDB;Trusted_Connection=Yes;";

// ✅ Route: GET /users
app.get("/users", (req, res) => {
  const query = "SELECT * FROM users";

  sql.query(connectionString, query, (err, rows) => {
    if (err) {
      console.error("❌ Error:", err.message);
      res.status(500).json({ error: "Database error", message: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.post("/add-user", (req, res) => {
  const {  email, password } = req.body;
  if ( !email || !password) {
    return res.status(400).json({ error: "يرجى إدخال الاسم والإيميل وكلمة المرور" });
  }

  const insertQuery = `
    INSERT INTO users ( email, password)
    VALUES (?, ?)
  `;

  sql.query(connectionString, insertQuery, [email, password], (err, result) => {
    if (err) {
      console.error("❌ فشل إضافة المستخدم:", err.message);
      return res.status(500).json({ error: "Database error", message: err.message });
    }

    res.status(201).json({ message: "✅ تم إضافة المستخدم بنجاح" });
  });
});

// ✅ Start server
app.listen(port, () => {
  console.log(`✅ API running at http://localhost:${port}`);
});
