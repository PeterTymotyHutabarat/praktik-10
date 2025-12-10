import React from "react";
import styles from "./CSSModules.module.css";

const CSSModules = () => {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>CSS Modules</h3>
      <button className={styles.button}>CSS Modules Button</button>
      <p>This uses CSS Modules for scoped styling</p>
    </div>
  );
};

export default CSSModules;