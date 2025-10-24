import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import logo from "../../assets/logo__dcojfwkzna2q_medium_2x.png"
function Header() {
  return (
    <header className="header-nav">
      <nav className="nav-header">
        <ul className="ul-header">
          <li className={logo}>
            <Link to="/"></Link>
          </li>
          <li>
            <Link to="/store">Store</Link>
          </li>
          <li>
            <Link to="/mac">Mac</Link>
          </li>
          <li>
            <Link to="/ipad">iPad</Link>
          </li>
          <li>
            <Link to="/iphone">iPhone</Link>
          </li>
          <li>
            <Link to="/watch">Watch</Link>
          </li>
          <li>
            <Link to="/vision">Vision</Link>
          </li>
          <li>
            <Link to="/airpods">AirPods</Link>
          </li>
          <li>
            <Link to="/tv-home">TV & Home</Link>
          </li>
          <li>
            <Link to="/entertainment">Entertainment</Link>
          </li>
          <li>
            <Link to="/accessories">Accessories</Link>
          </li>
          <li>
            <Link to="/support">Support</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
