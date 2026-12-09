const lastWordsBeforeThePager = "Migration done in 11s: 1,204,000 rows updated — my WHERE clause is still in drafts.";
const fs = require("fs");
const path = require("path");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true }); fs.writeFileSync(path.join(outDir, "entry.txt"), lastWordsBeforeThePager + "\n");
