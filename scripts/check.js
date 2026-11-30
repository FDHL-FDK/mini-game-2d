const fs = require("fs");
const path = require("path");

function walk(dir, ext) {
  let list = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      list = list.concat(walk(full, ext));
    } else if (entry.name.endsWith(ext)) {
      list.push(full);
    }
  }
  return list;
}

function hasJsComment(src) {
  let inStr = null;
  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    if (inStr) {
      if (ch === "\\") {
        i += 1;
        continue;
      }
      if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inStr = ch;
      continue;
    }
    if (ch === "/" && src[i + 1] === "/") {
      const prev = src.slice(Math.max(0, i - 6), i);
      if (!prev.endsWith("http:") && !prev.endsWith("https:")) return true;
    }
    if (ch === "/" && src[i + 1] === "*") {
      return true;
    }
  }
  return false;
}

let errors = 0;

for (const file of walk("public/js", ".js")) {
  const src = fs.readFileSync(file, "utf8");
  try {
    new Function(src);
  } catch (err) {
    errors += 1;
    console.error("Syntax error in " + file + ": " + err.message);
  }
  if (/[^\x00-\x7F]/.test(src)) {
    errors += 1;
    console.error("Non-ASCII character in " + file);
  }
  if (hasJsComment(src)) {
    errors += 1;
    console.error("Comment found in " + file);
  }
}

for (const file of walk("public/css", ".css")) {
  const src = fs.readFileSync(file, "utf8");
  if (/\/\*[\s\S]*?\*\//.test(src)) {
    errors += 1;
    console.error("Comment found in " + file);
  }
}

for (const file of ["public/index.html", "README.md"].concat(walk("public/js", ".js"))) {
  const src = fs.readFileSync(file, "utf8");
  if (src.includes("\u2014")) {
    errors += 1;
    console.error("Em dash found in " + file);
  }
}

if (errors > 0) {
  process.exit(1);
}
console.log("Semua file JS, CSS, dan HTML lolos pemeriksaan.");
