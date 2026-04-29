import React from 'react'
import "./header.css"
import logo from  "../../Assets/main-logo.png";
import { Link } from 'react-router';
export default function header() {
  return (
    <section>
      <div className="header1">
      <div className="sec1">
        <p> <i class="bi bi-geo-alt"></i> State Road 54 Trinity, Florida</p>
      </div>
      <div className="sec2">
        <p> <i class="bi bi-telephone-plus"></i> call: 666 333 9999</p>
      </div>
      <div className="sec3">
        <p> <i class="bi bi-clock"></i> 8:00-18:00, Sat: Closed</p>
      </div>
    </div> 

    <div className="header2">
      <div className="logo">
        <img src={logo} alt="logo" />
      </div>
      <div className="menus">
        <ul>
          <li><Link to={'/'} >Home</Link></li>
          <li><Link to={'/about'} >About</Link></li>
          <li><Link to={'/services'} >Services</Link></li>
          <li><Link to={'/blog'} >Blog</Link></li>
          <li><Link to={'/contact'} >Contact</Link></li>
        </ul>
      </div>
    </div>
    </section>

  )
}
