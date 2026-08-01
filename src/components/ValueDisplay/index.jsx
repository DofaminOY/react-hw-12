/* eslint-disable react-hooks/refs */

import React, { useEffect, useRef } from "react";

import styles from "./ValueDisplay.module.css";

function ValueDisplay({ value }) {
  const previousValueRef = useRef();

  useEffect(() => {
    previousValueRef.current = value;
  }, [value]);

  return (
    <React.Fragment>
      <div className={styles.values}>
        <p className={styles.text}>Current Value: {value}</p>

        <p className={styles.text}>
          Previous Value: {previousValueRef.current ?? "No previous value"}
        </p>
      </div>
    </React.Fragment>
  );
}

export default ValueDisplay;
