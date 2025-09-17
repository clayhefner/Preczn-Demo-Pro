import React from "react";

export default function Debug() {
  console.log("Debug component is rendering");

  React.useEffect(() => {
    console.log("Debug component mounted");
  }, []);

  return (
    <div
      style={{
        padding: "20px",
        background: "#f0f0f0",
        border: "2px solid red",
        margin: "20px",
      }}
    >
      <h2>Debug Component</h2>
      <p>If you can see this, React is working!</p>
      <p>Current time: {new Date().toLocaleString()}</p>
    </div>
  );
}
