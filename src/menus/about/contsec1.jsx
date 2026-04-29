import React from "react";
import "./about.css";
import aboutImg from "../../Assets/service1.jpg"

function Contsec1() {
  return (
    <section className="cont1">
      
      <div className="cont1-content">

        <div className="image">
          <img src={aboutImg} alt="About us" />
        </div>

        <div className="content">
          <h2>WHO ARE WE?</h2>

          <p>
            The beginning of our journey vel tellus Turpis purus, gravida orci,
            fringilla a. Ac sed eu fringilla odio mi. Consequat pharetra at
            magna imperdiet cursus ac faucibus sit libero. Ultricies quam nunc,
            lorem sit lorem urna, pretium aliquam ut. In vel, quis donec dolor
            id in. Pulvinar commodo mollis diam sed facilisis at magna
            imperdiet cursus ac faucibus sit libero.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Contsec1;
