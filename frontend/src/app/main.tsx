import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { client } from "../shared/api/client.gen.ts";
import "./index.css";
import App from "./App.tsx";
import { Providers } from "./providers.tsx";

// Same origin in dev (Vite proxy) and production (nginx); VITE_API_URL overrides it
client.setConfig({ baseUrl: import.meta.env.VITE_API_URL ?? "" });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Providers>
      <App />
    </Providers>
  </StrictMode>,
); ///
