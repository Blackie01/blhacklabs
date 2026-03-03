"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [showStickyLogo, setShowStickyLogo] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyLogo(!entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Sticky glassmorphic logo bar */}
      <div className={`sticky-logo ${showStickyLogo ? "visible" : ""}`}>
        <span
          style={{
            fontSize: "1.1rem",
            fontWeight: 500,
            letterSpacing: "-0.02em",
          }}
        >
          Blhack Labs
        </span>
      </div>

      {/* Main content */}
      <main
        style={{
          minHeight: "100vh",
          padding: "clamp(2rem, 6vw, 6rem) clamp(1.5rem, 4vw, 2.5rem)",
          maxWidth: "900px",
        }}
      >
        {/* Hero brand name */}
        <div ref={heroRef} className="hero-brand fade-in">
          Blhack Labs
        </div>

        {/* Body content */}
        <div className="content-section">
          <p className="fade-in fade-in-delay-1">
            A foundry for ideas that refuse to stay in the drawer. We are a
            venture studio experimenting with, and developing solutions to
            consumer and enterprise problems. From nifty tools to critical,
            industry-anchoring platforms, we craft products with taste.
          </p>

          <h2 className="fade-in fade-in-delay-2">The Philosophy</h2>
          <p className="fade-in fade-in-delay-2">
            We are builders. You might find us launching our most intrusive
            thoughts, experiments, and ideas before they reach their
            &ldquo;final&rdquo; form. If we decide a product is worth building,
            we commit to its evolution.
          </p>
          <p className="fade-in fade-in-delay-3">
            We sunset the products that fail, and we scale the innovations that
            find their market.
          </p>

          <h2 className="fade-in fade-in-delay-3 font-bold">The Portfolio</h2>

          <div className="fade-in fade-in-delay-4">
            <div className="portfolio-item">
              <p>
                <a
                  href="https://grhab.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="product-name hover:underline"
                >
                  Grhab
                </a>
                <span className="product-desc">
                  {" "}
                  — Collate knowledge on the go.
                </span>
              </p>
            </div>

            <div className="portfolio-item">
              <p>
                <span className="product-name">Deadlinr</span>
                <span className="product-desc">
                  {" "}
                  — Become the best version of yourself.
                </span>
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="contact-section fade-in fade-in-delay-5">
            <a
              href="https://x.com/BlhackLabs"
              target="_blank"
              rel="noopener noreferrer"
            >
              twitter ↗
            </a>
          </div>
        </div>
      </main>

      {/* Footer — full screen brand */}
      <footer className="footer">
        <div className="footer-brand">Blhack Labs</div>
        <div className="footer-tagline">Build with Taste</div>
      </footer>
    </>
  );
}
