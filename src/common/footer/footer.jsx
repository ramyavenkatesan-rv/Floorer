import React from 'react'
import "./footer.css"
export default function footer() {
  return (
    <section className='footer'>
      <div className="footer1">
        <div className="fcont">
          <h4>WHY CHOOSE US?</h4>
          <p>ABOUT US <br />
            EXPERTISE <br />
            1Y GURANTEE</p>
        </div>
        <div className="fcont">
          <h4>PRODUCTS</h4>
          <p>CARPET <br />
            HARDWOOD <br />
            VINYL <br />
            TILES <br />
            RUBBER</p>
        </div>
        <div className="fcont">
          <h4>OUR LOCATION</h4>
          <p> STATE ROAD 54 TRINITY, FLORIDA <br />666 333 9999</p>
          <br /><br /><br />
          <h4>OPENING HOURS</h4>
          <p>8:00-18:00, SAT: CLOSED</p>
        </div>
      </div>
      <hr />
      <div className="footer2">
        <div className="box">
          <p>© 2026 Floorer.com - All rights reserved</p>
        </div>
      </div>
    </section>
  )
}
