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
  apiKey: process.env.FIREBASE_API_KEY || process.env.VITE_FIREBASE_API_KEY || "",
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || process.env.VITE_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || process.env.VITE_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || process.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.FIREBASE_APP_ID || process.env.VITE_FIREBASE_APP_ID || "",
  measurementId: process.env.FIREBASE_MEASUREMENT_ID || process.env.VITE_FIREBASE_MEASUREMENT_ID || ""
};

// Limpia y recrea public/ para el build de Vercel
fs.rmSync("public", { recursive: true, force: true });
fs.mkdirSync("public", { recursive: true });

// Genera firebase-config.js en la raíz (para local) y en public/ (para Vercel)
const content = `export const firebaseConfig = ${JSON.stringify(config, null, 2)};\n`;
fs.writeFileSync("firebase-config.js", content, "utf8");
fs.writeFileSync(path.join("public", "firebase-config.js"), content, "utf8");

// Copia invitaciones/, img/ y mic/ a public/
if (fs.existsSync("invitaciones")) {
  fs.cpSync("invitaciones", path.join("public", "invitaciones"), { recursive: true });
}

if (fs.existsSync("img")) {
  fs.cpSync("img", path.join("public", "img"), { recursive: true });
}

if (fs.existsSync("mic")) {
  fs.cpSync("mic", path.join("public", "mic"), { recursive: true });
}

// Expone Graduacion.html en la raíz de Vercel (/) y en /Graduacion.html
const graduacionSource = path.join("invitaciones", "Graduacion.html");
if (fs.existsSync(graduacionSource)) {
  fs.copyFileSync(graduacionSource, path.join("public", "index.html"));
  fs.copyFileSync(graduacionSource, path.join("public", "Graduacion.html"));
}

const mariaSource = path.join("invitaciones", "MariadeJesus.html");
if (fs.existsSync(mariaSource)) {
  fs.copyFileSync(mariaSource, path.join("public", "MariadeJesus.html"));
}

const adminSource = path.join("invitaciones", "admin.html");
if (fs.existsSync(adminSource)) {
  fs.copyFileSync(adminSource, path.join("public", "admin.html"));
} else if (fs.existsSync("admin.html")) {
  fs.copyFileSync("admin.html", path.join("public", "admin.html"));
}