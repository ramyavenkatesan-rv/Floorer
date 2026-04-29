import React from "react";
import "./about.css";
import aboutImg from "../../Assets/service2.jpg"

function Contsec2() {
  return (
    <section className="cont2">
      
      <div className="cont2-content">

        <div className="content">
          <h2>CHOOSE US FOR BEST SERVICES</h2>

          <p>
            The beginning of our journey vel tellus Turpis purus, gravida orci,
            fringilla a. Ac sed eu fringilla odio mi. Consequat pharetra at
            magna imperdiet cursus ac faucibus sit libero. Ultricies quam nunc,
            lorem sit lorem urna, pretium aliquam ut. In vel, quis donec dolor
            id in. Pulvinar commodo mollis diam sed facilisis at magna
            imperdiet cursus ac faucibus sit libero.
          </p>
        </div>

        <div className="image">
          <img src={aboutImg} alt="About us" />
        </div>

      </div>

    </section>
  );
}

export default Contsec2;
