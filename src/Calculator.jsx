import React, { useState } from "react";
import { evaluate } from "mathjs";
import "./Calculator.css";

function AdvancedCalculator() {
  const [input, setInput] = useState("");

  // Handle button click
  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  // Clear all
  const handleClear = () => {
    setInput("");
  };

  // Delete one character
  const handleBackspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  // Evaluate using mathjs
  const handleCalculate = () => {
    try {
      // Replace custom symbols for mathjs
      let expression = input
        .replace(/√/g, "sqrt")
        .replace(/π/g, "pi")
        .replace(/÷/g, "/")
        .replace(/×/g, "*");
      const result = evaluate(expression);
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calculator">
      <div className="display">{input || "0"}</div>

      <div className="buttons">
        {/* Top Row */}
        <button className="clear" onClick={handleClear}>C</button>
        <button onClick={handleBackspace}>⌫</button>
        <button onClick={() => handleClick("(")}>(</button>
        <button onClick={() => handleClick(")")}>)</button>

        {/* Trig functions */}
        <button onClick={() => handleClick("sin(")}>sin</button>
        <button onClick={() => handleClick("cos(")}>cos</button>
        <button onClick={() => handleClick("tan(")}>tan</button>
        <button onClick={() => handleClick("√(")}>√</button>

        {/* Logarithmic & constants */}
        <button onClick={() => handleClick("log(")}>log</button>
        <button onClick={() => handleClick("ln(")}>ln</button>
        <button onClick={() => handleClick("π")}>π</button>
        <button onClick={() => handleClick("e")}>e</button>

        {/* Operators */}
        <button onClick={() => handleClick("/")} className="operator">÷</button>
<button onClick={() => handleClick("*")} className="operator">×</button>
<button onClick={() => handleClick("-")} className="operator">−</button>
<button onClick={() => handleClick("+")} className="operator">+</button>

        {/* Numbers */}
        {[7, 8, 9, 4, 5, 6, 1, 2, 3].map((num) => (
          <button key={num} onClick={() => handleClick(num.toString())}>
            {num}
          </button>
        ))}
        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={() => handleClick(".")}>.</button>
        <button className="equal" onClick={handleCalculate}>=</button>
        <button onClick={() => handleClick("+")}>+</button>
      </div>
    </div>
  );
}

export default AdvancedCalculator;
