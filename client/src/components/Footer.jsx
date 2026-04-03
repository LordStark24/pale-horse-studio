import React from "react";
import { Link } from "react-router-dom";
// import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";
// import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
// import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import hatLogo from "../assets/logo/PHSlonglogo.png";
import footerIMG from "../assets/backgrounds/footerIMG.jpg";

function Footer({ className }) {
  return (
    <footer className="">
      <div className={`w-full m-auto p-5 ${className}`}>
        <div className="relative">
          <img
            src={footerIMG}
            alt=""
            className="absolute inset-0 w-full h-full bg-cover"
          />
          <div className="inset-0 grid grid-cols-1 text-center md:text-left md:grid-cols-3 xl:flex xl:justify-between bg-black opacity-75 xl:px-10 text-gray-200 rounded-xl p-10 shadow-xl ">
            <ul className="flex-col p-10">
              <h3 className="font-bold text-lg link_name">Contact</h3>
              {/* <li className=" phone">
              <a href="/">
                <span className="pr-2">
                  <PhoneIcon />
                </span>
                +1 (800) 421-6864
              </a>
            </li> */}
              <li>
                <a href="/">
                  {" "}
                  <span className="pr-2">
                    <EmailIcon />
                  </span>{" "}
                  info@palehorsestudio.com
                </a>
              </li>
              <a href="https://palehorsestudio.com/">
                <img
                  className="w-full md:w-72 mt-5  justify-center"
                  src={hatLogo}
                  alt="small_logo"
                ></img>
              </a>
            </ul>
            <ul className="flex-col p-10 ">
              <h3 className=" font-bold text-lg link_name">Links</h3>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <a href="mailto:inquire@starkgile.com">Contact</a>
              </li>
              {/* <li>
              <Link to="/aboutus">About Us</Link>
            </li> */}
              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms">Terms & Conditions</Link>
              </li>
            </ul>
            <ul className="flex-col p-10">
              <h3 className="font-bold text-lg link_name">Teen+ Genres</h3>
              <li>
                <Link to="">RPG</Link>
              </li>
              <li>
                <Link to="">Roguelite</Link>
              </li>
              <li>
                <Link to="">Platformer</Link>
              </li>
              <li>
                <Link to="">First Person Shooter</Link>
              </li>
            </ul>
            <ul className="flex-col p-10">
              <h3 className="font-bold text-lg link_name">Educational</h3>
              <li>
                <Link to="">Ages 3 to 6</Link>
              </li>
              <li>
                <Link to="">Ages 6 to 12</Link>
              </li>
              <li>
                <Link to="">Ages 12+</Link>
              </li>
            </ul>
            <ul className="flex-col p-10">
              {/* <h3 className="font-bold text-lg link_name">Other Services</h3>
            <li>
              <a href="mailto:inquire@starkgile.com">Web Development</a>
            </li>
            <li>
              <a href="mailto:inquire@starkgile.com">App Development</a>
            </li>
            <li>
              <a href="mailto:inquire@starkgile.com">Web & Graffics Design</a>
            </li> */}
            </ul>
            <div className="flex md:flex-col my-10 justify-between items-center p-2 text-white hover:text-blue">
              <a
                className=" h-10 w-10 mx-2 rounded-md justify-center text-lg ease-in-out hover:bg-hover:bg-[#13517D]"
                href="https://www.facebook.com/palehorsestudio/"
              >
                <FacebookIcon />
              </a>
              {/* <a
              className=" h-10 w-10 mx-2 rounded-md justify-center text-lg ease-in-out"
              href="/"
            >
              <TwitterIcon />
            </a> */}
              <a
                className=" h-10 w-10 mx-2 rounded-md justify-center text-lg ease-in-out"
                href="https://www.linkedin.com/company/palehorsestudio"
              >
                <LinkedInIcon />
              </a>
              {/* <a
              className=" h-10 w-10 mx-2 rounded-md justify-center text-lg ease-in-out"
              href="/"
            >
              <InstagramIcon />
            </a> */}
              <a
                className=" h-10 w-10 mx-2 rounded-md justify-center text-lg ease-in-out"
                href=""
              >
                <YouTubeIcon />
              </a>
            </div>
          </div>
        </div>
        <div className="flex text-white justify-center pt-2">
          <p>Pale Horse Studio, all rights reserved 2026</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
