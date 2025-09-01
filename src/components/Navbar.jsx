import React from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <div className={styles.navTop}>
      <div className={styles.logo}>WIX</div>

      <nav className={styles.navLinks} aria-label="Main nav">
        <a href="#">Product ▾</a>
        <a href="#">Solutions ▾</a>
        <a href="#">Resources ▾</a>
        <a href="#">Wixel</a>
        <a href="#">Wix Studio</a>
        <a href="#">Enterprise</a>
      </nav>

      <div className={styles.navRight}>
        <a href="#" className={styles.login}>Log In</a>
        <button className={styles.btnPrimary}>Create Your Store</button>
      </div>
    </div>
  );
}
