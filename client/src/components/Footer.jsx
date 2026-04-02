import React from "react";
import { Link } from "react-router-dom";
// import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";
// import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
// import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import hatLogo from "../assets/logo/logolong.png";

function Footer({ className }) {
  return (
    <footer className="">
      <div className={`w-full m-auto p-5 ${className}`}>
        <div className="grid grid-cols-1 text-center md:text-left md:grid-cols-3 xl:flex xl:justify-between xl:px-10 bg-black text-gray-200 rounded-xl p-10 shadow-xl ">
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
                inquire@blackhatcasting.com
              </a>
            </li>
            <a href="https://blackhatcasting.com/">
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
            <h3 className="font-bold text-lg link_name">Certifications</h3>
            <li>
              <Link to="">Beginner - coming soon</Link>
            </li>
            <li>
              <Link to="">Apprentice - coming soon</Link>
            </li>
            <li>
              <Link to="">Experienced - coming soon</Link>
            </li>
            <li>
              <Link to="">Mystic</Link>
            </li>
          </ul>
          <ul className="flex-col p-10">
            <h3 className="font-bold text-lg link_name">Services</h3>
            <li>
              <Link to="">Readings</Link>
            </li>
            <li>
              <Link to="">Home Cleansing</Link>
            </li>
            <li>
              <Link to="">Training</Link>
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
              href="https://www.facebook.com/starkagile/"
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
              href="https://www.linkedin.com/company/stark-agile"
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
              href="https://www.youtube.com/channel/UCid7b93NAym-YwnxzGGOjVA"
            >
              <YouTubeIcon />
            </a>
          </div>
        </div>
        <div className="flex text-white justify-center pt-2">
          <p>Black Hat Casting, all rights reserved 2024 - 2025</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
