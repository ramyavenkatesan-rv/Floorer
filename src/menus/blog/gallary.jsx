import React from "react";
import "./blog.css";

import img1 from "../../Assets/item1.jpg";
import img2 from "../../Assets/item2.jpg";
import img3 from "../../Assets/item3.jpg";
import img4 from "../../Assets/item4.jpg";
import img5 from "../../Assets/item5.jpg";
import img6 from "../../Assets/item6.jpg";

function Gallary() {
  return (
    <div className="blog-section">

      <div className="blog-container">

        <div className="blog-card">
          <img src={img1} alt="blog1" />

          <p className="blog-date">16 FEB, 2024</p>

          <h3 className="blog-title">
            NEW RESEARCH FOR GREEN LIFE
          </h3>

          <p className="blog-desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore.
          </p>
        </div>


        <div className="blog-card">
          <img src={img2} alt="blog2" />

          <p className="blog-date">16 FEB, 2024</p>

          <h3 className="blog-title">
            HAPPY CITY AFTER ENERGIZED WOKER
          </h3>

          <p className="blog-desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore.
          </p>
        </div>


        <div className="blog-card">
          <img src={img3} alt="blog3" />

          <p className="blog-date">16 FEB, 2024</p>

          <h3 className="blog-title">
            FLOORING HELPED ALOT FOR PEOPLE
          </h3>

          <p className="blog-desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore.
          </p>
        </div>

        <div className="blog-card">
          <img src={img4} alt="blog3" />

          <p className="blog-date">16 FEB, 2024</p>

          <h3 className="blog-title">
            FLOORING HELPED ALOT FOR PEOPLE
          </h3>

          <p className="blog-desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore.
          </p>
        </div>

        <div className="blog-card">
          <img src={img5} alt="blog3" />

          <p className="blog-date">16 FEB, 2024</p>

          <h3 className="blog-title">
            FLOORING HELPED ALOT FOR PEOPLE
          </h3>

          <p className="blog-desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore.
          </p>
        </div>

        <div className="blog-card">
          <img src={img6} alt="blog3" />

          <p className="blog-date">16 FEB, 2024</p>

          <h3 className="blog-title">
            FLOORING HELPED ALOT FOR PEOPLE
          </h3>

          <p className="blog-desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Gallary;