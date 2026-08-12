import { createRoot } from "react-dom/client";
import "./index.css";
import AppRoutes from "./routes.tsx";
import { FavoritesProvider } from "./context/FavoritesProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <FavoritesProvider>
    <AppRoutes />
  </FavoritesProvider>,
);
