import React from "react";
import "./css-files/Footer.css";

export default function Footer() {
  return (
    <footer className="app-footer">
      <p>
        © {new Date().getFullYear()} React Weather App. All rights reserved.
      </p>
    </footer>
  );
}
