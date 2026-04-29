import React from 'react'
import hardwood from '../../Assets/product1.jpg'
import laminat from '../../Assets/product2.jpg'
import carpet from '../../Assets/product3.jpg'
import waterproof from '../../Assets/product4.jpg'
export default function herosec2() {
  return (
    <section className='hero2'>
      <div className="cards">
        <div className="card">
          <img src={hardwood} alt="img1" />
          <h3>HARDWOOD</h3>
        </div>
        <div className="card">
          <img src={laminat} alt="img1" />
          <h3>LAMINAT</h3>
        </div>
        <div className="card">
          <img src={carpet} alt="img1" />
          <h3>CARPET</h3>
        </div>
        <div className="card">
          <img src={waterproof} alt="img1" />
          <h3>WATERPROOF</h3>
        </div>
      </div>
      <div className="cont">
        <h1>ARE YOU SEARCHING FOR NEW FLOORS?</h1><br />
        <button>VIEW ALL PRODUCTS</button>
      </div>
    </section>
  )
}
