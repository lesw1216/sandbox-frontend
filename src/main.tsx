import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import AuthLayout from "./layouts/AuthLayout.tsx";
import Login from "./pages/Login.tsx";
import Join from "./pages/Join.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route index element={<App />}></Route>

      <Route element={<AuthLayout />}>
       <Route path="/login" element={<Login />}></Route>
       <Route path="/join" element={<Join />}></Route>
      </Route>
    </Routes>
    </BrowserRouter>
  </StrictMode>
);
