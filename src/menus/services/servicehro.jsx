import React from 'react'
import './services.css'
import { Link } from 'react-router';


export default function contacthero() {
  return (
    <section className='serv-hero'>
      <div className="bg-imgage">
        <div className="card">
            <h1>SERVICES</h1>
            <ul>
              <li><Link to={'/'}>Home</Link></li>
              <li><Link to={'/services'}>Services</Link></li>
            </ul>
          </div>
        </div>
    </section>
  )
}