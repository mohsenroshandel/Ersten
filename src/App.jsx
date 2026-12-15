import { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "./Spinner";
import Footer from "./Footer";
import Header from "./Header";
import Section from "./Section";
import Asli from "./Asli";
import About from "./About";
import { Route, Routes } from "react-router";
import Users from "./Users";
import AddUser from "./Adduser";
import Container from "./Container";

export default function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Asli />} />
        <Route path="/about" element={<About />} />
        <Route path="/Countainer" element={<Container />} />
        <Route path="/user/:id" element={<Users />} />
        <Route path="/Adduser" element={<AddUser />} />
      </Routes>

      <Footer />
    </>
  );
}
