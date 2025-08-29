import React, { useState } from "react";
import Steps from "../Components/Steps";
import { Preview } from "@mui/icons-material";
import PreviewSection from "../Components/PreviewSection";

const FormUser = () => {
  // state for storing user input data
  const [userInput, setUserInput] = useState({
    personData: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phone: "",
      gitHub: "",
      linkedIn: "",
      portFolio: "",
    },
    education: {
      course: "",
      college: "",
      university: "",
      year: "",
    },
    experience: {
      jobRole: "",
      compnay: "",
      jobLocation: "",
      duration: "",
    },
    skills: [],
    Summary: "",
  });

  // state for finish
  const [finish, setFinish] = useState(false);

  // state for storing id of created resume
  const [resumeId, setResumeId] = useState("");

  return (
    <>
      {finish ? (
        <div
          style={{ height: "100vh" }}
          className="d-flex justify-content-center align-items-center"
        >
          <PreviewSection
            setUserInput={setUserInput}
            resumeId={resumeId}
            userInput={userInput}
            finish={finish}
          />
        </div>
      ) : (
        <div className="container">
          <div className="row p-5">
            <div className="col-lg-6">
              {/* steps */}
              <Steps
                setResumeId={setResumeId}
                userInput={userInput}
                setUserInput={setUserInput}
                setFinish={setFinish}
              />
            </div>
            <div className="col-lg-6 mt-5">
              <PreviewSection
                 
                userInput={userInput}
                finish={finish}
                resumeId={resumeId}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FormUser;


