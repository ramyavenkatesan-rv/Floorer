import React from 'react'
import Header from './common/header/header'
import Home from './menus/home/home'
import About from './menus/about/about'
import Service from './menus/services/services'
import Blog from './menus/blog/blog'
import Contact from './menus/contact/contact'
import Footer from './common/footer/footer'
import { Routes, Route } from 'react-router'
export default function App() {
  return (
    <>
    <Header />
      <Routes>
        <Route path="/" element={ <Home /> } />
        <Route path="/about" element={ <About /> } />
        <Route path="/services" element={ <Service /> } />
        <Route path="/blog" element={ <Blog /> } />
        <Route path="/contact" element={ <Contact /> } />
      </Routes>
    <Footer />
    </>
  )
}


