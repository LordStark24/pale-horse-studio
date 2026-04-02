import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import { AuthContext } from "../shared/auth-context";

import defaultCourseImage from "../../assets/StarkAgile.png"; // Placeholder image for courses
import pmBadge from "../../assets/hex/SAPM1.png";
import scBadge from "../../assets/hex/SASC1.png";
import amBadge from "../../assets/hex/SAAM1.png";
import apBadge from "../../assets/hex/SAAP1.png";
import popm from "../../assets/POPM6.png";
import sa from "../../assets/SA6.png";
import sp from "../../assets/SP6.png";
import ssm from "../../assets/SSM6.png";
import sdp from "../../assets/SDP6.png";

const courseImage = {
  "Project Management Mastery": pmBadge,
  "Scrum Master+": scBadge,
  "Agile Mentor": amBadge,
  "Agile Practices": apBadge,
  "SAFe Product Owner": popm,
  "Leading SAFe": sa,
  "SAFe for Teams": sp,
  "SAFe Scrum Master": ssm,
  "SAFe DevOps": sdp,
};

const EnrolledCourses = () => {
  const [courses, setCourses] = useState([]);
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      try {
        const userId = user ? user.userId : null;

        if (userId && token) {
          const response = await axios.get(
            `${apiBaseUrl}/users/enrollment/${userId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          console.log("Enrollment Response Data:", response.data);
          setCourses(response.data);
        }
      } catch (error) {
        console.error("Error fetching enrolled courses:", error);
      }
    };

    fetchEnrolledCourses();
  }, [user, token]);

  // Function to render each enrolled course as a card
  const renderCourseCard = (course, index) => {
    const imageSrc = courseImage[course.className] || defaultCourseImage;

    return (
      <div
        key={index}
        className="card flex flex-col w-64 items-center bg-white shadow-md rounded-lg p-4 m-5"
      >
        <img
          src={imageSrc}
          alt={`Course: ${course.className}`}
          className="h-40"
        />
        <div className="mt-2 text-center flex flex-col items-center justify-center">
          <p className="text-lg text-sky-900 font-semibold">
            {course.className}
          </p>
          <p className="mt-1">{course.description}</p>

          <p className="mt-1">Class: {course.classNumber}</p>
          <p className="mt-1 text-sm">
            {" "}
            Scheduled for: {new Date(course.startDate).toLocaleDateString()}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col my-10 min-h-[50vh] overflow-hidden">
      <div className="bg-gradient-to-tr from-slate-900 to-slate-500 rounded-xl m-5 p-5 shadow-2xl min-h-[50vh] flex flex-col items-center">
        <div className="bg-white rounded-md px-2 sm:w-[40rem] text-center shadow-md">
          <h1 className="text-3xl font-semibold text-center">
            Your Enrolled Courses
          </h1>
        </div>
        <div className="flex flex-wrap justify-center mt-5 scale-110 ">
          {courses.length > 0 ? (
            courses.map((course, index) => renderCourseCard(course, index))
          ) : (
            <div className="bg-white  py-4 px-20 mt-20 rounded-lg">
              <h1 className="text-lg font-semibold text-center">
                You are not enrolled in any courses yet.
              </h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnrolledCourses;
