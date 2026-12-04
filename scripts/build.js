const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");
const publicFiles = [
  "index.html",
  "styles.css",
  "script.js",
  "manifest.webmanifest",
  "icon.svg",
  "service-worker.js",
  "vendor/qrcode.min.js",
  "vendor/qrcodejs-LICENSE.txt"
];

fs.mkdirSync(output, { recursive: true });
for (const relativePath of publicFiles) {
  const source = path.join(root, relativePath);
  const destination = path.join(output, relativePath);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}
