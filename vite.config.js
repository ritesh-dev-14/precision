import process from "node:process";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";
import contactHandler from "./api/contact.js";

function localContactApi() {
  return {
    name: "local-contact-api",
    configureServer(server) {
      server.middlewares.use("/api/contact", contactHandler);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  if (!process.env.GOOGLE_APPS_SCRIPT_TOKEN && env.GOOGLE_APPS_SCRIPT_TOKEN) {
    process.env.GOOGLE_APPS_SCRIPT_TOKEN = env.GOOGLE_APPS_SCRIPT_TOKEN;
  }

  return {
    plugins: [react(), tailwindcss(), localContactApi()],
  };
})