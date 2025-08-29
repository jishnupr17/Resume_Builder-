import React from "react";

import Header from "./Components/Header";
import Footer from "./Components/Footer";
import { Route, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import ResumeGenerator from "./pages/ResumeGenerator";
import FormUser from "./pages/FormUser";
import History from "./pages/History";
import PagerNotFound from "./pages/PagerNotFound";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/resume" element={<ResumeGenerator />} />
        <Route path="/form" element={<FormUser />} />

        <Route path="/history" element={<History/>} />
        <Route path="/*" element={<PagerNotFound />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
