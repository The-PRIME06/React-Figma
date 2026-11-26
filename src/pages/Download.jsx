import React from "react";
import Comp from "../assets/computer.png"; // Yo'lini o'zingdagi fayl joylashuviga qarab moslab qo'yasan
import "./Feature.css";

export const Download = () => {
  return (
    <section className="feature-section software-bg-section">
      <div className="container">
        <div className="feature-row">
          <div className="feature-text-box">
            <h2 className="feature-heading">Get our software</h2>
            <p className="feature-desc">
              The source of powerful qorld and making your future sure. It’s a
              straight forward software for you.
            </p>
            <p className="feature-desc">
              The source of powerful qorld and making future sure. Its a
              straight forward software. Paired with dynamic image of the
              actual tool and the performance.
            </p>
            <div className="software-actions">
              <button className="btn-red">Download now</button>
            </div>
          </div>

          <div className="feature-image-box">
            <img
              src={Comp}
              alt="Get our software laptop"
              className="feature-img laptop-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Download;
