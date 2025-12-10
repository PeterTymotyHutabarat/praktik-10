import React from "react";
import BasicCSS from "./components/BasicCSS";
import CSSModules from "./components/CSSModules";
import StyledComponents from "./components/StyledComponents";
import TailwindCSS from "./components/TailwindCSS";
import ConditionalStyling from "./components/ConditionalStyling";
import MaterialUI from "./components/MaterialUI";

const App = () => {
  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Peter Tymoty Hutabarat 4233550021</h1>
      <BasicCSS />
      <CSSModules />
      <StyledComponents />
      <TailwindCSS />
      <ConditionalStyling />
      <MaterialUI />
    </div>
  );
};

export default App;