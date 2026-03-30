import React from "react";
import "./Footer.css";

const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const socialLinks = [
  { icon: <FacebookIcon />, href: "#", label: "Facebook" },
  { icon: <TwitterIcon />, href: "#", label: "Twitter" },
  { icon: <InstagramIcon />, href: "#", label: "Instagram" },
  { icon: <LinkedInIcon />, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__email-block">
          <span className="footer__email-label">Email Id</span>
          <a href="mailto:info@example.com" className="footer__email-value">
            Info@example.com
          </a>
        </div>

        <div className="footer__headline-block">
          <h2 className="footer__headline">
            We Design all over<br />the world
          </h2>
        </div>

        <div className="footer__right-block">
          <div className="footer__social-row">
            {socialLinks.map(({ icon, href, label }) => (
              <a key={label} href={href} aria-label={label} className="footer__social-icon">
                {icon}
              </a>
            ))}
          </div>
          <div className="footer__contact-row">
            <a href="#contact" className="footer__contact-btn">
              Contact us
            </a>
          </div>
        </div>
      </div>

      <div className="footer__divider" />

      <div className="footer__bottom">
        <p className="footer__copyright">
          © 2025 Furnish. Developed by{" "}
          <strong>CodesCandy</strong> · Distributed by{" "}
          <strong>ThemeWagon</strong>.
          <br />
          All rights reserved.
        </p>
        <div className="footer__bottom-links">
          <a href="#" className="footer__bottom-link">Privacy Policy</a>
          <a href="#" className="footer__bottom-link">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}