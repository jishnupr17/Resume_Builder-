import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";

import { addResumeAPI } from "../services/allApi";
import swal from "sweetalert";

const steps = [
  "Basic Information",
  "Contact Details",
  "Education Details",
  "Work Experience",
  "Skills & Certifications",
  "Preview & Submit",
];

const Steps = ({ userInput, setUserInput, setFinish, setResumeId }) => {
  const skillSuggestionArray = [
    "Node js",
    "EXPRESS",
    "MONGODB",
    "REACT",
    "ANGULAR",
    "NEXT JS",
    "BOOTSTRAP",
    "TAILWIND CSS",
    "GIT",
  ];
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  //state for storing user input data

  const userSkillRef = React.useRef();

  console.log(userInput);

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const addSkill = (inputSkill) => {
    // alert(userSkillRef.current.value)
    if (userInput.skills.includes(inputSkill)) {
      alert("Given skill is already existing !!");
    } else {
      setUserInput({ ...userInput, skills: [...userInput.skills, inputSkill] });
    }
  };

  // remove skill

  const removeSkill = (skill) => {
    setUserInput({
      ...userInput,
      skills: userInput.skills.filter((item) => item != skill),
    });
  };

  // render the content corresponding to array index

  const renderStepArrayContent = (stepCount) => {
    switch (stepCount) {
      case 0:
        return (
          <div>
            <h3>Personal Details</h3>
            <div className="d-flex row p-3">
              <TextField
                label="Full Name"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    personData: {
                      ...userInput.personData,
                      name: e.target.value,
                    },
                  })
                }
                value={userInput.personData.name}
              />
              <TextField
                label="Job Title"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    personData: {
                      ...userInput.personData,
                      jobTitle: e.target.value,
                    },
                  })
                }
                value={userInput.personData.jobTitle}
              />
              <TextField
                label="Location"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    personData: {
                      ...userInput.personData,
                      location: e.target.value,
                    },
                  })
                }
                value={userInput.personData.location}
              />
            </div>
          </div>
        );

      case 1:
        return (
          <div>
            <h3>Contact Details</h3>
            <div className="d-flex row p-3">
              <TextField
                label="Email"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    personData: {
                      ...userInput.personData,
                      email: e.target.value,
                    },
                  })
                }
                value={userInput.personData.email}
              />
              <TextField
                label="Phone Number"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    personData: {
                      ...userInput.personData,
                      phone: e.target.value,
                    },
                  })
                }
                value={userInput.personData.phone}
              />
              <TextField
                label="GitHub Profile Link"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    personData: {
                      ...userInput.personData,
                      gitHub: e.target.value,
                    },
                  })
                }
                value={userInput.personData.gitHub}
              />
              <TextField
                label="LinkedIn Profile Link"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    personData: {
                      ...userInput.personData,
                      linkedIn: e.target.value,
                    },
                  })
                }
                value={userInput.personData.linkedIn}
              />
              <TextField
                label="Portfolio Link"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    personData: {
                      ...userInput.personData,
                      portFolio: e.target.value,
                    },
                  })
                }
                value={userInput.personData.portFolio}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <h3>Education Details</h3>
            <div className="d-flex row p-3">
              <TextField
                label="Course Name"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    education: {
                      ...userInput.education,
                      course: e.target.value,
                    },
                  })
                }
                value={userInput.education.course}
              />
              <TextField
                label="College Name"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    education: {
                      ...userInput.education,
                      college: e.target.value,
                    },
                  })
                }
                value={userInput.education.college}
              />
              <TextField
                label="University"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    education: {
                      ...userInput.education,
                      university: e.target.value,
                    },
                  })
                }
                value={userInput.education.university}
              />
              <TextField
                label="Year Of Passout"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    education: { ...userInput.education, year: e.target.value },
                  })
                }
                value={userInput.education.year}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <h3>Professional Details</h3>
            <div className="d-flex row p-3">
              <TextField
                label="Job or Internship Role"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    experience: {
                      ...userInput.experience,
                      jobRole: e.target.value,
                    },
                  })
                }
                value={userInput.experience.jobRole}
              />
              <TextField
                label="Company Name"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    experience: {
                      ...userInput.experience,
                      compnay: e.target.value,
                    },
                  })
                }
                value={userInput.experience.compnay}
              />
              <TextField
                label="Company Location"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    experience: {
                      ...userInput.experience,
                      jobLocation: e.target.value,
                    },
                  })
                }
                value={userInput.experience.jobLocation}
              />
              <TextField
                label="Duration"
                variant="standard"
                onChange={(e) =>
                  setUserInput({
                    ...userInput,
                    experience: {
                      ...userInput.experience,
                      duration: e.target.value,
                    },
                  })
                }
                value={userInput.experience.duration}
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            <h3>Skills</h3>
            <div className="d-flex align-items-center justify-content-between p-3">
              {/* <TextField
                ref={userSkillRef}
                sx={{ width: "400px" }}
                label="Add skill"
                variant="standard"
              /> */}
              <input
                ref={userSkillRef}
                type="text"
                className="form-control"
                placeholder="Add skill"
              />
              <Button
                onClick={() => addSkill(userSkillRef.current.value)}
                variant="text"
              >
                Add
              </Button>
            </div>

            <h5>Suggestions:</h5>
            <div className="d-flex flex-wrap justify-content-between my-3">
              {skillSuggestionArray.map((userSkill) => (
                <Button
                  className="m-1"
                  key={userSkill}
                  variant="outlined"
                  onClick={() => addSkill(userSkill)}
                >
                  {userSkill}
                </Button>
              ))}
            </div>

            <div>
              <h5>Added Skills</h5>
              <div className="d-flex flex-wrap justify-content-between my-3">
                {userInput.skills.length > 0 ? (
                  userInput.skills.map((skill) => (
                    <span
                      key={skill}
                      className="btn btn-primary d-flex align-items-center justify-content-center my-1"
                    >
                      {skill}{" "}
                      <button
                        onClick={() => removeSkill(skill)}
                        className="text-light btn"
                      >
                        x
                      </button>
                    </span>
                  ))
                ) : (
                  <span>Nill</span>
                )}
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div>
            <h3>Professional Summary</h3>
            <div className="d-flex row p-3">
              <TextField
                label="Write a short summary of yourself"
                variant="standard"
                multiline
                rows={4}
                defaultValue={
                  '"MEARN Stack Developer with expertise in building dynamic, responsive, and scalable web applications using MongoDB, Express.js, Angular/React, and Node.js. Skilled in front-end and back-end development, RESTful APIs, database management, and UI/UX design. Strong problem-solving abilities with a focus on delivering efficient and user-friendly solutions."'
                }
                onChange={e =>setUserInput({ ...userInput, Summary:e.target.value })}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const handleAddResume = async () => {
    // alert('api called')
    // api call

    const { name, jobTitle, location } = userInput.personData;
    if (name && jobTitle && location) {
      try {
        const result = await addResumeAPI(userInput);

        setResumeId(result?.data?.id);
        console.log(result?.data?.id);
        swal("Good job!", "Resume added Successfuly!", "success");
        setFinish(true);
      } catch (err) {
        console.log(err);
        swal("Error!", "Resume added Failed!", "error");
        setFinish(false);
      }
    } else {
      alert("please fill the resume Details");
    }
  };
  return (
    <>
      <Box sx={{ width: "100%" }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepOptional(index)) {
              labelProps.optional = (
                <Typography variant="caption">Optional</Typography>
              );
            }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Box sx={{ flex: "1 1 auto" }} />
              <Button onClick={handleReset}>Reset</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
            {/* view of each steps */}
            <Box>{renderStepArrayContent(activeStep)}</Box>
            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: "1 1 auto" }} />
              {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )}
              {activeStep === steps.length - 1 ? (
                <Button onClick={handleAddResume}>Finish</Button>
              ) : (
                <Button onClick={handleNext}>Next</Button>
              )}
            </Box>
          </React.Fragment>
        )}
      </Box>
    </>
  );
};

export default Steps;
