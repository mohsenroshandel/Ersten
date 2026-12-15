import "./Footer.css";
import myLogo from "./assets/logo.png";
import { NavLink } from "react-router";
export default function Footer() {
  return (
    <>
      <div className="footercss">
        <div>
          <img src={myLogo} className="logo" />
          <div className="txt fs-5 fw-bold">Mohsen roshadnel</div>
          <span className="txt1">
            My personal portfolio and a place to create and share your
            professional resume.
          </span>
        </div>
        <ul className="menus">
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
          <li>Contact</li>
        </ul>
      </div>
      <div className="foot">
        <hr className="w-75 p-0" />
        <span className="txt1 p-0">
          © 2026 Mohsen Roshandel. All rights reserved.
        </span>
      </div>
    </>
  );
}
