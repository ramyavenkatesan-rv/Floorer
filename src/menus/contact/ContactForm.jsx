import React from 'react'

export default function ContactForm() {
  return (
    <section className='form'>
        <h1>GET A FREE ESTIMATE</h1>
        <p>Get in touch with us, or call our team at 909-342-2521 today!</p>
        <form className='form-cont'>
          <div className="top">
          <input type="text" placeholder='FullName*' />
          <input type="email" placeholder='Email*' /><br />
          <input type="tel" placeholder='Phone*' />
          <input type="text" placeholder='Zip*' /><br />
          </div>
          
          <select className='intrest'>
            <option value="">Intrested In</option>
            <option value="">Cleaning</option>
            <option value="">Flooring</option>
            <option value="">Laminating</option>
            <option value="">Carpenting</option>
          </select><br />
          <div className="mid">
          <input type="text" placeholder='Address' />
          <input type="text" placeholder='City' />
          <select className='state'>
            <option>State</option>
            <option>Florida</option>
            <option>Miami</option>
            <option>Joredn</option>
            <option>Texas</option>
            <option>California</option>
          </select>
          </div>
          <br />
          <div className="last">
          <input type="date" placeholder='dd-mm-yyyy' />
          <input type="time" placeholder='--:--' />
          </div>
          
          <div className="options">
            <label><input type="checkbox"/>Carpet</label>
            <label><input type="checkbox"/>Laminat</label>
            <label><input type="checkbox"/>Rubber</label>
            <label><input type="checkbox"/>Vinyl</label>
            <label><input type="checkbox"/>Linoleum</label>
            <label><input type="checkbox"/>Tracks</label>
            <label><input type="checkbox"/>Hardwood</label>
            <label><input type="checkbox"/>Glass tile</label>
            <label><input type="checkbox"/>Luxury vinul</label>
            <label><input type="checkbox"/>Tile</label>
            <label><input type="checkbox"/>Bamboo</label>
            <label><input type="checkbox"/>Marble</label>
          </div>
          <textarea placeholder='Message'></textarea>
        </form>
        <button type="submit">SEND</button>

    </section>
  )
}

