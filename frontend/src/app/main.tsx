import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { client } from "../shared/api/client.gen.ts";
import "./index.css";
import App from "./App.tsx";
import { Providers } from "./providers.tsx";

// In production the API is served from the same origin through nginx; VITE_API_URL overrides it
client.setConfig({ baseUrl: import.meta.env.VITE_API_URL ?? "" }); // ??

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Providers>
      <App />
    </Providers>
  </StrictMode>,
);
