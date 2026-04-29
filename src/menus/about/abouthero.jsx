import React from 'react'
import './about.css'
import { Link } from 'react-router';


export default function contacthero() {
  return (
    <section className='abt-hero'>
      <div className="bg-imgage">
        <div className="card">
            <h1>ABOUT US</h1>
            <ul>
              <li><Link to={'/'}>Home</Link></li>
              <li><Link to={'/about'}>About</Link></li>
            </ul>
          </div>
        </div>
    </section>
  )
}