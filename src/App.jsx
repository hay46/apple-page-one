import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./component/header/Header";
import Store from "./pages/stores/Store";
import Footer from "./component/footer/Footer";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Store />} />
        <Route path="/store" element={<Store />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
