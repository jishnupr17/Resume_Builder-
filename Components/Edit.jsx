import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { FaEdit } from "react-icons/fa";
import { TextField } from "@mui/material";
import { editResumeAPI, getResumeAPI } from "../services/allApi";
import swal from "sweetalert";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  maxHeight: "80vh",
  overflow: "auto",
};

const Edit = ({ resumeId,setUpdateUserInput }) => {

  const [userSkill,setUserSkill]=React.useState('')
  const [userInput, setUserInput] = React.useState({});
 
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  React.useEffect(() => {
    resumeId && getEditResumeDetails();
  }, [resumeId]);

  const getEditResumeDetails = async () => {
    try {
      const result = await getResumeAPI(resumeId);
      setUserInput(result?.data || {});
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (field, value) => {
    setUserInput({ ...userInput, [field]: value });
  };

  const removeSkill = (skill) => {
    setUserInput({
      ...userInput,
      skills: userInput?.skills?.filter((item) => item !== skill) || [],
    });
  };


  const handleResumeUpdate = async () => {
    try {
      const result= await editResumeAPI(userInput?.id, userInput);
      setUpdateUserInput(result?.data)
      swal("Success", "Resume updated successfully", "success");
      handleClose();
    } catch (err) {
      console.log(err);
    }
  };

  const addSkill=()=>{

    if(userSkill){
      if (userInput.skills.includes(userSkill)) {
      alert("Given skill is already existing !!");
    } else {
      setUserInput({ ...userInput, skills: [...userInput.skills, userSkill] });
      
    }
    setUserSkill('')
    }
   
  }
  return (
    <>
      {/* Edit Icon Button */}
      <button
        onClick={handleOpen}
        className="btn fs-3 text-primary"
        style={{ color: "purple" }}
      >
        <FaEdit />
      </button>

      {/* Modal */}
      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <Typography variant="h6" gutterBottom>
            Edit Details
          </Typography>
          {/* Personal Details */}
          <Typography variant="h6" gutterBottom>
            Personal Details
          </Typography>
          <div className="d-flex row p-3 gap-3">
            <TextField
              label="Full Name"
              variant="standard"
              value={userInput?.personData?.name || ""}
              onChange={(e) =>
                setUserInput({
                  ...userInput,
                  personData: { ...userInput.personData, name: e.target.value },
                })
              }
            />
            <TextField
              label="Job Title"
              variant="standard"
              value={userInput?.personData?.jobTitle || ""}
              onChange={(e) =>
                setUserInput({
                  ...userInput,
                  personData: {
                    ...userInput.personData,
                    jobTitle: e.target.value,
                  },
                })
              }
            />
            <TextField
              label="Location"
              variant="standard"
              value={userInput?.personData?.location || ""}
              onChange={(e) =>
                setUserInput({
                  ...userInput,
                  personData: {
                    ...userInput.personData,
                    location: e.target.value,
                  },
                })
              }
            />
          </div>
          {/* Contact Details */}
         <h4>Contact Details</h4>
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
              value={userInput?.personData?.email}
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
              value={userInput?.personData?.phone}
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
              value={userInput?.personData?.gitHub}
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
              value={userInput?.personData?.linkedIn}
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
              value={userInput?.personData?.portFolio}
            />
          </div>

          <h4>Professional Details</h4>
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
                          value={userInput?.education?.course}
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
                          value={userInput?.education?.college}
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
                          value={userInput?.education?.university}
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
                          value={userInput?.education?.year}
                        />
                      </div>
          {/* Skills */}
          <Typography variant="h6" gutterBottom>
            Skills
          </Typography>
          <div className="d-flex align-items-center justify-content-between p-3">
            <TextField onChange={(e)=>setUserSkill(e.target.value)}
              sx={{ width: "400px" }}
              id="standard-basic-skill"
              label="Add Skill"
              variant="standard"
            />
            <Button onClick={addSkill} variant="text">ADD</Button>
          </div>
          <Typography variant="subtitle1">Selected Skills</Typography>
          <div className="d-flex flex-wrap my-3 gap-2">
            {userInput?.skills?.length > 0 ? (
              userInput.skills.map((skill, index) => (
                <span
                  key={index}
                  className="btn btn-primary d-flex align-items-center justify-content-center"
                >
                  {skill}
                  <button
                    className="btn text-light ms-2"
                    onClick={() => removeSkill(skill)}
                  >
                    X
                  </button>
                </span>
              ))
            ) : (
              <Typography variant="body2">No skills added</Typography>
            )}
          </div>
          {/* Summary */}
          <Typography variant="h6" gutterBottom>
            Professional Summary
          </Typography>
           <div className="d-flex row p-3">
                        <TextField
                          label="Write a short summary of yourself"
                          variant="standard"
                          multiline
                          rows={4}
                          defaultValue={
                            '"MEARN Stack Developer with expertise in building dynamic, responsive, and scalable web applications using MongoDB, Express.js, Angular/React, and Node.js. Skilled in front-end and back-end development, RESTful APIs, database management, and UI/UX design. Strong problem-solving abilities with a focus on delivering efficient and user-friendly solutions."'
                          }
                          value={userInput?.summary}
                          onChange={e =>setUserInput({ ...userInput, Summary:e.target.value })}
                        />
                      </div>
          {/* Update Button */}
          <div className="d-flex justify-content-end mt-3">
            <Button
              onClick={handleResumeUpdate}
              variant="contained"
              color="primary"
            >
              Update
            </Button>
          </div>
        </Box>
      </Modal>
    </>
  );
};

export default Edit;
