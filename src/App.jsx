import React, { useState } from "react";

import ValueDisplay from "./components/ValueDisplay/index.jsx";

import "./App.css";

function App() {
  const [value, setValue] = useState("Some input text");

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  return (
    <React.Fragment>
      <main className="app">
        <section className="content">
          <div className="topLine"></div>

          <h1 className="title">Current and Previous Value</h1>

          <input
            className="input"
            type="text"
            value={value}
            onChange={handleChange}
          />

          <ValueDisplay value={value} />
        </section>
      </main>
    </React.Fragment>
  );
}

export default App;
