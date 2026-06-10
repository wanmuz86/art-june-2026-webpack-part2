import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

// Show the div directly
const AnotherComponent: React.FC = () => {
  return <div>Another Entry Point Loaded</div>;
};


// Recreate DOM in another.html in root id
const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(<AnotherComponent />);
}
