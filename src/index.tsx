import React, { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

// Lazy load ComponentA and ComponentB
const ComponentA = lazy(() => import("./components/ComponentA"));
const ComponentB = lazy(() => import("./components/ComponentB"));


const App: React.FC = () => {
  return (
    <div>
      <h1>Webpack Code Splitting with TypeScript</h1>
{/* 
      Call ComponentA and ComponentB within Suspense
       */}
      <Suspense fallback={<div>Loading...</div>}>
        <ComponentA />
        <ComponentB />
      </Suspense>
    </div>
  );
};


// Recreate DOM in index.html in root id
const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
