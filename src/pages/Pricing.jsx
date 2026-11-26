import React from "react";
import "./Pricing.css";

const Pricing = () => {
  return (
    <section className="pricing-section">
      <div className="container">
        {/* Sarlavha qismi */}
        <div className="pricing-header">
          <h2 className="pricing-title">Best Pricing Plan</h2>
          <p className="pricing-subtitle">
            Empowering the Internet Generation. Driving the Communication
            Revolution.
            <br />
            Technology at the speed of life. Empowered by Innovation.
          </p>

          {/* Monthly / Quarterly Switch */}
          <div className="billing-toggle">
            <span className="billing-label">Monthly</span>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider-round"></span>
            </label>
            <span className="billing-label active">Quarterly</span>
          </div>

          {/* Save up to 40% */}
          <div className="save-badge">
            <span>Save up to 40%</span>
            <svg
              className="curved-arrow"
              width="34"
              height="22"
              viewBox="0 0 34 22"
              fill="none"
            >
              <path
                d="M2 18C12 20 23 15 28 3M28 3L22 6M28 3L31 9"
                stroke="#FFC107"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Progress / Range Bar ($130) */}
        <div className="pricing-range-wrapper">
          <div className="range-track">
            <div className="range-fill" style={{ width: "45%" }}>
              <div className="range-thumb">
                <div className="range-tooltip">$130</div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 ta Pricing Card */}
        <div className="pricing-cards-wrapper">
          {/* Chap tarafdagi sariq bezak doira */}
          <div className="decor-circle-yellow"></div>
          {/* O'ng tarafdagi yashil bezak doira */}
          <div className="decor-circle-green"></div>

          {/* 1-CARD: BASIC PLAN */}
          <div className="pricing-card">
            <div className="card-top">
              <span className="plan-name">BASIC PLAN</span>
              <h3 className="plan-price">$0</h3>
            </div>

            <ul className="plan-features">
              <li className="feature-item">
                <div className="feature-left">
                  <span className="check-icon">✓</span>
                  <span>Limited Acess Library</span>
                </div>
                <span className="feature-status">Yes</span>
              </li>

              <li className="feature-item disabled">
                <div className="feature-left">
                  <span className="check-icon">✓</span>
                  <span className="line-through">100+ HTML UI Elements</span>
                </div>
                <span className="feature-status">No</span>
              </li>

              <li className="feature-item disabled">
                <div className="feature-left">
                  <span className="check-icon">✓</span>
                  <span className="line-through">Hotline Support 24/7</span>
                </div>
                <span className="feature-status">No</span>
              </li>

              <li className="feature-item disabled">
                <div className="feature-left">
                  <span className="check-icon">✓</span>
                  <span className="line-through">
                    API & extension support
                  </span>
                </div>
                <span className="feature-status">No</span>
              </li>
            </ul>

            <div className="card-footer">
              <button className="btn-plan-outline">Buy Plan</button>
            </div>
          </div>

          {/* 2-CARD: PREMIUM PLAN (Markaziy aktiv karta) */}
          <div className="pricing-card featured">
            <div className="card-top">
              <span className="plan-name">PREMIUM PLAN</span>
              <h3 className="plan-price">$130</h3>
            </div>

            <ul className="plan-features">
              <li className="feature-item">
                <div className="feature-left">
                  <span className="check-icon">✓</span>
                  <span>Limited Acess Library</span>
                </div>
                <span className="feature-status">Yes</span>
              </li>

              <li className="feature-item">
                <div className="feature-left">
                  <span className="check-icon">✓</span>
                  <span>100+ HTML UI Elements</span>
                </div>
                <span className="feature-status">Yes</span>
              </li>

              <li className="feature-item disabled">
                <div className="feature-left">
                  <span className="check-icon">✓</span>
                  <span className="line-through">Hotline Support 24/7</span>
                </div>
                <span className="feature-status">No</span>
              </li>

              <li className="feature-item disabled">
                <div className="feature-left">
                  <span className="check-icon">✓</span>
                  <span className="line-through">
                    API & extension support
                  </span>
                </div>
                <span className="feature-status">No</span>
              </li>
            </ul>

            <div className="card-footer">
              <button className="btn-plan-solid">Buy Plan</button>
            </div>
          </div>

          {/* 3-CARD: ULTIMATE PLAN */}
          <div className="pricing-card">
            <div className="card-top">
              <span className="plan-name">ULTIMATE PLAN</span>
              <h3 className="plan-price">$210</h3>
            </div>

            <ul className="plan-features">
              <li className="feature-item">
                <div className="feature-left">
                  <span className="check-icon">✓</span>
                  <span>Limited Acess Library</span>
                </div>
                <span className="feature-status">Yes</span>
              </li>

              <li className="feature-item">
                <div className="feature-left">
                  <span className="check-icon">✓</span>
                  <span>100+ HTML UI Elements</span>
                </div>
                <span className="feature-status">Yes</span>
              </li>

              <li className="feature-item">
                <div className="feature-left">
                  <span className="check-icon">✓</span>
                  <span>Hotline Support 24/7</span>
                </div>
                <span className="feature-status">Yes</span>
              </li>

              <li className="feature-item">
                <div className="feature-left">
                  <span className="check-icon">✓</span>
                  <span>API & extension support</span>
                </div>
                <span className="feature-status">Yes</span>
              </li>
            </ul>

            <div className="card-footer">
              <button className="btn-plan-outline">Buy Plan</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;