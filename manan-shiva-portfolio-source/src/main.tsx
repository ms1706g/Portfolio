import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./styles.css";

const App = lazy(() => import("./App"));

const router = createBrowserRouter([{ path: "*", element: <App /> }]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Suspense fallback={<div className="grid min-h-screen place-items-center bg-background text-foreground">Loading portfolio...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  </React.StrictMode>,
);
