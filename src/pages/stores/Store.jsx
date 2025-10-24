import React from "react";
import "./Store.css";

function Store() {
  return (
    <div className="store-back">
      <div className="store-content">
        <h1 className="iphone-title">iPhone 17 Pro</h1>
        <h2 className="iphone-subtitle">All Out Pro</h2>
        <div className="store-buttons">
          <button className="btn learn-btn">Learn More</button>
          <button className="btn buy-btn">Buy</button>
        </div>
      </div>
    </div>
  );
}

export default Store;
