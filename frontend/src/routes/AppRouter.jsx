import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Reportes from "../pages/Reportes";
import MainLayout from "../layouts/MainLayout";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={
          <MainLayout>
            <Home />
          </MainLayout>
        } />

        <Route path="/reportes" element={
          <MainLayout>
            <Reportes />
          </MainLayout>
        } />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;