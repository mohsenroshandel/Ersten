import React from "react";
import "./Container.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import "bootstrap/dist/css/bootstrap.min.css";
export default function Container() {
  return (
    <div className="container1">
      <div class="col-12 col-md-6 leftside">
        <p class="text">Hello, I'm</p>
        <h1 class="fs-1 fw-bold">Mohsen Roshandel</h1>
        <div>
          <p class="text-left w-max">
            Welcome to my personal space! <br />
            Here, I share my professional journey, experience, and skills.
            <br /> You can also create your own professional resume and share it
            with the world.
          </p>

          <div class="buttons">
            <a className="btn btn1 " href="">
              View My Resume
              {/* <FontAwesomeIcon icon={faArrowRight} />  */}
            </a>
          </div>
        </div>
      </div>

      <div className="rightside">
        <div class="blob"></div>
        <div class="blob1"></div>
      </div>
    </div>
  );
}
