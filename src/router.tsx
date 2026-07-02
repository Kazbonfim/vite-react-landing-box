import { createBrowserRouter } from "react-router-dom";
import LandingPage from "./LandingPage.tsx";
import ExemploLayout from "./layouts/ExemploLayout.tsx";
import ExemploPage from "./pages/ExemploPage.tsx";
import ExemploDetalhePage from "./pages/ExemploDetalhePage.tsx";

export const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  {
    path: "/exemplo",
    element: <ExemploLayout />,
    children: [
      { index: true, element: <ExemploPage /> },
      { path: ":postId", element: <ExemploDetalhePage /> },
    ],
  },
]);
