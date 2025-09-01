import React from "react";
import styles from "./Subnav.module.css";

export default function Subnav() {
  return (
    <div className={styles.subnav}>
      <div className={styles.left}>eCommerce</div>
      <div className={styles.spacer} />
      <button>Start ▾</button>
      <button>Sell ▾</button>
      <button>Manage ▾</button>
      <button>Learn ▾</button>
      <a href="#">Pricing</a>
    </div>
  );
}
