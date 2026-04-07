import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./frontend/App.tsx"
import { ThemeProvider } from "@/frontend/providers/ThemeProvider.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
)
