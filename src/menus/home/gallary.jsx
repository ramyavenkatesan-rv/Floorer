import React from 'react'
import Item1 from '../../Assets/item1.jpg'
import Item2 from '../../Assets/item2.jpg'
import Item3 from '../../Assets/item3.jpg'
import Item4 from '../../Assets/item4.jpg'
import Item5 from '../../Assets/item5.jpg'
import Item6 from '../../Assets/item6.jpg'
import Item7 from '../../Assets/item7.jpg'
import Item8 from '../../Assets/item8.jpg'


export default function gallary() {
  return (
    <section className='gallary'>
      <h2>VIEW OUR GALLARY</h2>
      <div className="container">
        <div className="img-card">
          <img src={Item1} alt="item1" />
          <img src={Item2} alt="item2" />
          <img src={Item3} alt="item3" />
          <img src={Item4} alt="item4" />
        </div>
        <div className="img-card">
          <img src={Item5} alt="item5" />
          <img src={Item6} alt="item6" />
          <img src={Item7} alt="item7" />
          <img src={Item8} alt="item8" />
        </div>
      </div>
      <button>VIEW GALLARY</button>
    </section>
  )
}
