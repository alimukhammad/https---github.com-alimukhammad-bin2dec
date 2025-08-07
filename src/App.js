import React, { useState } from "react";

export default function Bin2Dec() {
  const [binaryInput, setBinaryInput] = useState(""); //setbinaryinput works as a function to update the state of binaryinput
  const [result, setResult] = useState("");

  const handleInputChange = (e) => {
    setBinaryInput(e.target.value);
  };

  const convertToDecimal = () => {
    const bin = binaryInput.trim();

    // Check for length
    if (bin.length === 0 || bin.length > 8) {
      setResult("❌ Please enter between 1 to 8 digits.");
      return;
    }

    // Check for valid binary input
    if (!/^[01]+$/.test(bin)) {
      setResult("❌ Only 0s and 1s are allowed.");
      return;
    }

    let decimal = 0;
    const length = bin.length;

    for (let i = 0; i < length; i++) {
      const digit = parseInt(bin[i]);
      const power = length - 1 - i;
      decimal += digit * Math.pow(2, power);
    }

    setResult(`✅ Decimal: ${decimal}`);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "2rem", fontFamily: "Arial" }}>
      <h2>🔢 Binary to Decimal Converter</h2>
      <input
        type="text"
        value={binaryInput}
        onChange={handleInputChange}
        placeholder="Enter up to 8 binary digits"
        maxLength={8}
        style={{ width: "100%", padding: "0.5rem", fontSize: "1rem", marginBottom: "1rem" }}
      />
      <input 
        type="text" //type is text is used to accept characters
        value={binaryInput} //
        onChange={handleInputChange}
        placeholder="Enter up to 8 binary digits"
        maxLength={8}
        style={{ width: "100%", padding: "0.5rem", fontSize: "1rem", marginBottom: "1rem" }}
      />
      <button onClick={convertToDecimal} style={{ padding: "0.5rem 1rem", fontSize: "1rem" }}>
        Convert
      </button>
      <div style={{ marginTop: "1rem", fontSize: "1.2rem" }}>{result}</div>
    </div>
  );
}

