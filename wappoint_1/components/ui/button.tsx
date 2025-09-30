import React from "react";

export const Button = ({ children, ...props }) => (
  <button {...props} style={{ padding: "0.5rem 1rem", borderRadius: "4px", background: "#007bff", color: "#fff", border: "none" }}>
    {children}
  </button>
);
