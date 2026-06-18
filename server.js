const express = require("express");
const path = require("path");

const app = express();
app.use(express.static(path.join(__dirname, "public")));

const PORT = 3003;
app.listen(PORT, () => console.log(`Workflow Demo running at http://localhost:${PORT}`));
