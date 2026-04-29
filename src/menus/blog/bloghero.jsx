import React from 'react'
import './blog.css'
import { Link } from 'react-router';


export default function contacthero() {
  return (
    <section className='blog-hero'>
      <div className="bg-imgage">
        <div className="card">
            <h1>BLOG</h1>
            <ul>
              <li><Link to={'/'}>Home</Link></li>
              <li><Link to={'/blog'}>Blog</Link></li>
            </ul>
          </div>
        </div>
    </section>
  )
}