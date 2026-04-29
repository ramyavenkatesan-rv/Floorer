import React from 'react'
import Aboutimg from '../../Assets/about.png'
import { BiBorderRadius } from 'react-icons/bi'

export default function about() {
  return (
    <section className='about'>
      <div className="abt-container">
         <div className="left">
        <img src={Aboutimg} alt="aboutimg" />
      </div>
      <div className="right">
        <h2>SATISFYING CUSTOMERS SINCE 1990</h2>
        <p>Certainly! It seems like you're looking for information on the correct methods to fix something. Could you please provide more context or specify what you're trying to fix? This will help me provide you with accurate and relevant information on the right ways to address.</p>
        <button>LEARN MORE ABOUT US</button>
      </div>
      </div>
      
    </section>
  )
}
