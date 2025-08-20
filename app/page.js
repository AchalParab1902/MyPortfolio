'use client'

import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./components/About";
import Experiance from "./components/Experiance";
import Project from "./components/Project";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


export default function Home() {
  return (
    <>
    <Navbar/>
    <Header/>
    <About/>
    <Experiance/>
    <Project/>
    <Contact/>
    <Footer/>
    </>
  );
}
