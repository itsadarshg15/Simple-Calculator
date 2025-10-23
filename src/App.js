import React, { useState } from "react";
import "./App.css"; // Make sure this CSS file is imported

function SimpleCalculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleEqual = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calculator-container">
      <h2>Simple Calculator</h2>
      <input
        type="text"
        value={input}
        readOnly
        className="calculator-display"
      />
      <div className="button-grid">
        <button className="button" onClick={() => handleClick("1")}>1</button>
        <button className="button" onClick={() => handleClick("2")}>2</button>
        <button className="button" onClick={() => handleClick("3")}>3</button>
        <button className="button" onClick={() => handleClick("+")}>+</button>

        <button className="button" onClick={() => handleClick("4")}>4</button>
        <button className="button" onClick={() => handleClick("5")}>5</button>
        <button className="button" onClick={() => handleClick("6")}>6</button>
        <button className="button" onClick={() => handleClick("-")}>-</button>

        <button className="button" onClick={() => handleClick("7")}>7</button>
        <button className="button" onClick={() => handleClick("8")}>8</button>
        <button className="button" onClick={() => handleClick("9")}>9</button>
        <button className="button" onClick={() => handleClick("*")}>×</button>

        <button className="button" onClick={handleClear}>C</button>
        <button className="button" onClick={() => handleClick("0")}>0</button>
        <button className="button" onClick={handleEqual}>=</button>
        <button className="button" onClick={() => handleClick("/")}>÷</button>
      </div>
    </div>
  );
}

export default SimpleCalculator;