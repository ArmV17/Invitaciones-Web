import fs from "node:fs";
import path from "node:path";

// Carga un .env local si existe
const envPath = path.resolve(".env");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

const config = {
  apiKey: process.env.VITE_FIREBASE_API_KEY || "",
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.VITE_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.VITE_FIREBASE_APP_ID || "",
  measurementId: process.env.VITE_FIREBASE_MEASUREMENT_ID || ""
};

// Asegura la carpeta public/ que espera Vercel
fs.mkdirSync("public", { recursive: true });

// Genera firebase-config.js en raíz (para pruebas locales) y en public/ (para Vercel)
const content = `export const firebaseConfig = ${JSON.stringify(config, null, 2)};\n`;
fs.writeFileSync("firebase-config.js", content, "utf8");
fs.writeFileSync(path.join("public", "firebase-config.js"), content, "utf8");

// Copia Graduacion.html dentro de public/ como index.html y Graduacion.html
fs.copyFileSync("Graduacion.html", path.join("public", "index.html"));
fs.copyFileSync("Graduacion.html", path.join("public", "Graduacion.html"));