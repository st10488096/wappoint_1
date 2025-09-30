import React from "react";

export const Card = ({ children, ...props }) => (
  <div {...props} style={{ border: "1px solid #eee", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", padding: "1rem", background: "#fff" }}>
    {children}
  </div>
);

export const CardContent = ({ children, ...props }) => (
  <div {...props}>
    {children}
  </div>
);
