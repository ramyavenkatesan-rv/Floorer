import React from "react";
import "./services.css";
import { FaRandom, FaDollarSign, FaChartLine, FaTools, FaSyncAlt, FaUsers } from "react-icons/fa";

function Servcont() {
  return (
    <div className="services">

      <h1 className="title">BEST SERVICES FROM US</h1>

      <div className="services-container">

        <div className="service-card">
          <div className="icon-box"><FaRandom /></div>
          <h3>QUALITY FLOOR MATERIALS</h3>
          <p>Stet stet justo dolor sed duo. Ut clita sea sit ipsum diam lorem diam.</p>
          <a href="#">READ MORE</a>
        </div>

        <div className="service-card">
          <div className="icon-box"><FaDollarSign /></div>
          <h3>COMPETITIVE PRICES</h3>
          <p>Stet stet justo dolor sed duo. Ut clita sea sit ipsum diam lorem diam.</p>
          <a href="#">READ MORE</a>
        </div>

        <div className="service-card">
          <div className="icon-box"><FaChartLine /></div>
          <h3>PROCEDURES WITH THE CFE</h3>
          <p>Stet stet justo dolor sed duo. Ut clita sea sit ipsum diam lorem diam.</p>
          <a href="#">READ MORE</a>
        </div>

        <div className="service-card">
          <div className="icon-box"><FaTools /></div>
          <h3>MAINTENANCE OF FLOOR</h3>
          <p>Stet stet justo dolor sed duo. Ut clita sea sit ipsum diam lorem diam.</p>
          <a href="#">READ MORE</a>
        </div>

        <div className="service-card">
          <div className="icon-box"><FaSyncAlt /></div>
          <h3>FLOOR INSTALLATION</h3>
          <p>Stet stet justo dolor sed duo. Ut clita sea sit ipsum diam lorem diam.</p>
          <a href="#">READ MORE</a>
        </div>

        <div className="service-card">
          <div className="icon-box"><FaUsers /></div>
          <h3>FLOOR REPAIR</h3>
          <p>Stet stet justo dolor sed duo. Ut clita sea sit ipsum diam lorem diam.</p>
          <a href="#">READ MORE</a>
        </div>

      </div>

    </div>
  );
}

export default Servcont;
