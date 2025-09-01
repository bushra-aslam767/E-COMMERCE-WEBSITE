import React from "react";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <header className={styles.hero} role="banner">
      <div className={styles.eyebrow}>Build an Ecommerce Website</div>

      <h1>
        Start selling immediately.<br />
        Grow without limits.
      </h1>

      <p className={styles.lead}>
        Get everything you need to build, run and scale your business—on one unified platform.
      </p>

      <a className={styles.cta} href="#">Create Your Store</a>
    </header>
  );
}
