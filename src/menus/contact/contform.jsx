import React from 'react'
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css"></link>

export default function contform() {
  return (
    <section className='contform'>
      <div className="contact-cont">
        <div className="cont1">
          <h2>CONTACT INFORMATION</h2>
          <p className='p'>Tortor dignissim convallis aenean et tortor at risus viverra adipiscing.</p>
          <div className="para">
            <p>HEAD OFFICE</p>
            <p>730 Glenstone Ave 65802, Springfield, US</p>
          </div>
          <div className="para">
            <p>+123 987 321 , +123 123 654</p>
            <p>Roofers@templatesjungle.com</p>
          </div>
          <div className="para">
            <p>BRANCH OFFICE</p>
            <p>730 Glenstone Ave 65802, Springfield, US</p>
          </div>
          <div className="para">
            <p>+123 987 321 , +123 123 654</p>
            <p>Roofers@templatesjungle.com</p>
          </div>
          <div className="para">
            <p>SOCIAL INFO</p>
            <div className="icon">
              <i class="bi bi-facebook"></i>
              <i class="bi bi-twitter"></i>
              <i class="bi bi-linkedin"></i>
              <i class="bi bi-instagram"></i>
              <i class="bi bi-youtube"></i>
            </div>

          </div>

        </div>
        <div className="cont2">
            <h2>GOT ANY QUETIONS?</h2>
            <p>Use the form below to get in touch with us.</p>
            <label>Your Name*</label>
            <input type="text" placeholder='Write Your Name Here' />
            <label>Your Email*</label>
            <input type="email" placeholder='Write Your Email Here' /><br />
            <label>Phone Number</label>
            <input type="tel" placeholder='Phone Number' /><br />
            <label>Subject</label>
            <input type="text" placeholder='Write Your Subject Here' /><br />
            <label>Message</label>
            <textarea placeholder='Message'></textarea><br />
            <button type="submit">SUBMIT</button>
        </div>
      </div>

    </section>
  )
}
