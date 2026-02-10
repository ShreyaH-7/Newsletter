import React from "react";

function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <h1>📰 NewsHub</h1>
      </div>

      <div className="header-right">
        <span>Home</span>
        <span>Technology</span>
        <span>Sports</span>
        <span>Health</span>
      </div>
    </header>
  );
}

export default Header;
