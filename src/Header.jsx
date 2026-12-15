import "./styles.css";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

import "./Header.css";
import myLogo from "./assets/logo.png";
import { NavLink } from "react-router";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="headercss">
      <nav className="navcss">
        <div className="logotext">
          <img src={myLogo} className="logo" />

          <span>Mohsen Roshandel</span>
        </div>
        <ul className={`side-menu ${menuOpen ? "open" : ""}`}>
          <li>
            <NavLink to="/Countainer" className="lnk">
              Main
            </NavLink>
          </li>
          <li>Resume</li>
          <li>
            <NavLink to="/About" className="lnk">
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/Adduser" className="lnk">
              Register
            </NavLink>
          </li>
          <li>Contact</li>
          <li>
            {" "}
            <NavLink to="/Users" className="lnk">
              Users
            </NavLink>
          </li>
          <li>
            <NavLink to="/" className="lnk">
              List
            </NavLink>
          </li>
        </ul>
        <FontAwesomeIcon
          icon={menuOpen ? faXmark : faBars}
          className="fabars"
          onClick={() => setMenuOpen(!menuOpen)}
        />
      </nav>
    </div>
  );
}
