import React from "react";
import setupText from "../../setupText";
import "./index.css";
const NestedCheckboxComponent = () => (
  <div className="checkbox-wrapper">
    {setupText.map(item => (
      <div key={item.id} className="checkbox-item">
        <img src={item.icon} alt={item.label} />
        <span>{item.label}</span>
      </div>
    ))}
  </div>
);

export default NestedCheckboxComponent;
