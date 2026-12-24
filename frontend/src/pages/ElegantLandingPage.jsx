import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../Logo";
import "./LandingPage.css";

export default function ElegantLandingPage() {
  const number = (process.env.REACT_APP_TWILIO_NUMBER || "+14155238886").replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${number}?text=${encodeURIComponent("join themselves-game")}`;

  useEffect(() => {
    document.title = "Arewa Connect | Digital Storefronts for Northern Traders";
  }, []);

  const start = () => window.open(whatsappUrl, "_blank");

  const fallbackTestimonials = [
    { sellerName: "AJS Textiles", businessName: "Fashion & Textiles", quote: "Arewa Connect gave my textile business a professional storefront. Customers now see what I sell clearly, ask better questions on WhatsApp, and move towards buying much faster." },
    { sellerName: "Maimuna Foods", businessName: "Food & Catering", quote: "My store link looks professional and I receive clearer WhatsApp orders from customers every week." },
    { sellerName: "Kano Gadget Hub", businessName: "Electronics", quote: "Sharing one storefront instead of many photos has made my sales conversations faster and more organised." },
  ];

  const [testimonials, setTestimonials] = useState([]);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
    fetch(`${API_URL}/api/testimonials`)
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Unable to load testimonials")))
      .then((data) => setTestimonials(Array.isArray(data) && data.length ? data : fallbackTestimonials))
      .catch(() => setTestimonials(fallbackTestimonials));
  }, []);

  useEffect(() => {
    if (testimonials.length < 2) return undefined;
    const interval = setInterval(() => {
      setCurrentTestimonial((current) => (current + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const activeTestimonial = testimonials[currentTestimonial] || fallbackTestimonials[0];

  return (
    <div className="lp-page">
      <nav className="lp-nav">
        <Link to="/" aria-label="Arewa Connect home" style={{ textDecoration: "none" }}>
          <Logo width="225" height="45" />
        </Link>
        <div className="lp-nav-links">
          <Link to="/store">Explore stores</Link>
          <Link to="/contact-us">Contact</Link>
          <button className="lp-button" onClick={start}>Start selling</button>
        </div>
      </nav>

      <header className="lp-hero">
        <div>
          <div className="lp-eyebrow"><span className="lp-eyebrow-dot" /> WhatsApp commerce, refined</div>
          <h1>Turn conversations into <em>customers.</em></h1>
          <p className="lp-hero-copy">
            Give your business a beautiful digital storefront, keep every sale close to your customers, and move orders directly through WhatsApp.
          </p>
          <div className="lp-actions">
            <button className="lp-button" onClick={start}>Create your store</button>
            <Link className="lp-button outline" to="/store">Explore stores</Link>
          </div>
          <div className="lp-trust">
            <span>Free to start</span><span>No website needed</span><span>Ready in minutes</span>
          </div>
        </div>

        <div className="lp-preview lp-testimonial-preview" aria-live="polite">
          <div className="lp-preview-top">
            <div>
              <span className="lp-preview-name">Seller story</span>
              <span className="lp-preview-location">{activeTestimonial.sellerName} · {activeTestimonial.businessName || "Featured seller"}</span>
            </div>
            <span className="lp-preview-status" />
          </div>

          <div className="lp-seller-quote" key={activeTestimonial._id || activeTestimonial.sellerName}>
            <div className="lp-quote-mark">“</div>
            <blockquote>{activeTestimonial.quote}</blockquote>
            <div className="lp-seller-person">
              <div className="lp-seller-avatar">
                {activeTestimonial.imageUrl
                  ? <img src={activeTestimonial.imageUrl} alt={activeTestimonial.sellerName} />
                  : activeTestimonial.sellerName?.charAt(0) || "A"}
              </div>
              <div>
                <strong>{activeTestimonial.sellerName}</strong>
                <span>{activeTestimonial.businessName || "Textile Trader"}</span>
              </div>
            </div>
          </div>

          <div className="lp-impact-grid">
            <div><strong>Clear</strong><span>product display</span></div>
            <div><strong>Direct</strong><span>WhatsApp enquiries</span></div>
            <div><strong>Faster</strong><span>customer engagement</span></div>
          </div>
        </div>
      </header>

      <main>
        <section className="lp-section">
          <div className="lp-section-heading">
            <span className="lp-kicker">Built for modern traders</span>
            <h2>Everything needed to look established.</h2>
            <p>A considered storefront experience that makes your products easy to discover and every WhatsApp enquiry simple to manage.</p>
          </div>
          <div className="lp-feature-grid">
            <article className="lp-feature"><div className="lp-feature-number">01</div><h3>Present beautifully</h3><p>Display products in a clean, premium catalog that reflects the quality of your business.</p></article>
            <article className="lp-feature"><div className="lp-feature-number">02</div><h3>Sell through WhatsApp</h3><p>Turn interest into conversation instantly with a direct, familiar ordering experience.</p></article>
            <article className="lp-feature"><div className="lp-feature-number">03</div><h3>Share everywhere</h3><p>Put one polished link in your bio, WhatsApp status, flyers, and social profiles.</p></article>
          </div>
        </section>

        <section className="lp-testimonials">
          <div className="lp-section-heading">
            <span className="lp-kicker">What our users say</span>
            <h2>Testimonials</h2>
          </div>
          <div className="lp-testimonial-rotator">
            <div className="lp-testimonial">
              <p className="lp-testimonial-quote">"{activeTestimonial.quote}"</p>
              <p className="lp-testimonial-author">- {activeTestimonial.sellerName}, {activeTestimonial.businessName}</p>
            </div>
          </div>
        </section>

        <section className="lp-cta">
          <div><h2>Ready to open your doors?</h2><p>Create a storefront and share it with your customers today.</p></div>
          <button className="lp-button light" onClick={start}>Create your store</button>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-footer-row">
          <Logo width="225" height="45" />
          <div className="lp-footer-links">
            <Link to="/privacy-policy">Privacy</Link><Link to="/terms-of-service">Terms</Link><Link to="/contact-us">Contact</Link><Link to="/store">All stores</Link>
          </div>
        </div>
        <div className="lp-copyright">© {new Date().getFullYear()} Arewa Connect. All rights reserved.</div>
      </footer>
    </div>
  );
}
