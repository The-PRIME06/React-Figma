import React from "react";
import "./feature.css";
// import Comp from "../assets/computer.png"
import Img1 from "../assets/img1.png"
import Img2 from "../assets/img2.png"

const Feature = () => {
  const solutionCards = [
    {
      id: 1,
      title: "Easy Settings",
      desc: "A complete about-face in core economic amsterday bilamco progressive.",
      colorClass: "card-red",
      active: true,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M19.14 12.94C19.18 12.64 19.2 12.33 19.2 12C19.2 11.68 19.18 11.36 19.13 11.06L21.16 9.48C21.34 9.34 21.39 9.07 21.28 8.87L19.36 5.55C19.24 5.33 18.99 5.26 18.77 5.33L16.38 6.29C15.88 5.91 15.35 5.59 14.76 5.35L14.4 2.81C14.36 2.57 14.16 2.4 13.92 2.4H10.08C9.84 2.4 9.65 2.57 9.61 2.81L9.25 5.35C8.66 5.59 8.12 5.92 7.63 6.29L5.24 5.33C5.02 5.25 4.77 5.33 4.65 5.55L2.74 8.87C2.62 9.08 2.66 9.34 2.86 9.48L4.89 11.06C4.84 11.36 4.8 11.69 4.8 12C4.8 12.31 4.82 12.64 4.87 12.94L2.84 14.52C2.66 14.66 2.61 14.93 2.72 15.13L4.64 18.45C4.76 18.67 5.01 18.74 5.23 18.67L7.62 17.71C8.12 18.09 8.65 18.41 9.24 18.65L9.6 21.19C9.65 21.43 9.84 21.6 10.08 21.6H13.92C14.16 21.6 14.36 21.43 14.39 21.19L14.75 18.65C15.34 18.41 15.88 18.09 16.37 17.71L18.76 18.67C18.98 18.75 19.23 18.67 19.35 18.45L21.27 15.13C21.39 14.91 21.34 14.66 21.15 14.52L19.14 12.94ZM12 15.6C10.02 15.6 8.4 13.98 8.4 12C8.4 10.02 10.02 8.4 12 8.4C13.98 8.4 15.6 10.02 15.6 12C15.6 13.98 13.98 15.6 12 15.6Z"
            fill="white"
          />
        </svg>
      ),
    },
    {
      id: 2,
      title: "User Friendly",
      desc: "A complete about-face in core economic amsterday bilamco progressive.",
      colorClass: "card-green",
      active: false,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"
            fill="white"
          />
        </svg>
      ),
    },
    {
      id: 3,
      title: "Full secured",
      desc: "A complete about-face in core economic amsterday bilamco progressive.",
      colorClass: "card-yellow",
      active: false,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L4 5V11.09C4 16.14 7.41 20.85 12 22C16.59 20.85 20 16.14 20 11.09V5L12 2ZM10.94 15.54L7.4 12L8.81 10.59L10.93 12.71L15.17 8.47L16.58 9.88L10.94 15.54Z"
            fill="white"
          />
        </svg>
      ),
    },
    {
      id: 4,
      title: "Clean Code",
      desc: "A complete about-face in core economic amsterday bilamco progressive.",
      colorClass: "card-pink",
      active: false,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L3 7V17L12 22L21 17V7L12 2ZM9.4 15.4L6 12L9.4 8.6L10.8 10L8.8 12L10.8 14L9.4 15.4ZM14.6 15.4L13.2 14L15.2 12L13.2 10L14.6 8.6L18 12L14.6 15.4Z"
            fill="white"
          />
        </svg>
      ),
    },
  ];

  const analysisFeatures = [
    "Software with new dimensions the better.",
    "Effortlessly manages all your information.",
    "Simple Solutions for Complex Connections.",
    "Complete business solutions for customers.",
  ];

  return (
    <main className="feature-page">
      {/* ================= YUQORI QISM (1-BO'LIB KELADIGAN RASM) ================= */}

      {/* 1. A complete software solution for you */}
      <section className="feature-section">
        <div className="container">
          <div className="feature-row solution-row">
            <div className="solution-cards-grid">
              {solutionCards.map((card) => (
                <div
                  key={card.id}
                  className={`solution-card ${card.colorClass} ${
                    card.active ? "active-card" : ""
                  }`}
                >
                  <div className="solution-icon-box">{card.icon}</div>
                  <h3 className="solution-card-title">{card.title}</h3>
                  <p className="solution-card-desc">{card.desc}</p>
                </div>
              ))}
            </div>

            <div className="feature-text-box">
              <h2 className="feature-heading">
                A complete software solution for you.
              </h2>
              <p className="feature-desc">
                The source of powerful qorld and making future sure. Its a
                straight forward software.
              </p>
              <p className="feature-desc">
                Where possibilities are made possible. We must have expand{" "}
                <strong>Possibilities of better tomorrow.</strong> The directly
                secure of your network deliveing services.
              </p>
              <div className="solution-actions">
                <button className="btn-dark">Learn more</button>
                <a href="#ask" className="link-ask">
                  Ask?
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Discover & growth with analysis */}
      <section className="feature-section">
        <div className="container">
          <div className="feature-row">
            <div className="feature-text-box">
              <h2 className="feature-heading">
                Discover & growth with analysis.
              </h2>
              <p className="feature-desc">
                Software with new dimensions. The better future and information
                about the virtual world.
              </p>

              <ul className="analysis-list">
                {analysisFeatures.map((item, idx) => (
                  <li key={idx} className="analysis-item">
                    <span className="check-badge">
                      <svg
                        width="11"
                        height="9"
                        viewBox="0 0 11 9"
                        fill="none"
                      >
                        <path
                          d="M1.5 4.5L4.2 7.2L9.5 1.8"
                          stroke="white"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="feature-image-box">
              <img
                src={Img1}
                alt="Discover & growth with analysis dashboard"
                className="feature-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= QUYI QISM (NOUTBUK BOR RASM) ================= */}

      {/* 3. Serving information with security */}
      <section className="feature-section">
        <div className="container">
          <div className="feature-row">
            <div className="feature-image-box">
              <img
                src={Img2}
                alt="Serving information with security dashboard"
                className="feature-img"
              />
            </div>

            <div className="feature-text-box">
              <h2 className="feature-heading">
                Serving information with security.
              </h2>
              <p className="feature-desc">
                The source of powerful qorld and making future sure. Its a
                straight forward software. Paired with dynamic image of the
                actual tool for you.
              </p>
              <p className="feature-desc">
                Where possibilities are made possible. We must have expand{" "}
                <strong>Possibilities of better tomorrow.</strong> The directly
                secure of your network deliveing services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Get our software (Eng pastda noutbuk rasmi bilan) */}
     
    </main>
  );
};

export default Feature;