import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import { Link } from "react-router-dom";
import { Divider } from "@mui/material";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { MdDelete } from "react-icons/md";
import { deleteHistoryAPI, getHistoryAPI } from "../services/allApi";
import { Height } from "@mui/icons-material";

const History = () => {
  const [resume, setResume] = useState([]);

  useEffect(() => {
    getHistory();
  }, [resume]);

  const getHistory = async () => {
    try {
      const result = await getHistoryAPI();
      //  console.log(result);
      setResume(result.data);
    } catch (err) {
      console.log(err);
    }
  };
  console.log(resume);

  const handleRemoveHistory = async (id) => {
    try {
      await deleteHistoryAPI(id);
      getHistory();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h1 className="text-center">Resume Downloaded History</h1>
      <Link
        to={"/"}
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "end",
          justifyContent: "end",
          marginRight: "80px",
        }}
      >
        <Button
          sx={{
            backgroundColor: "#673ab7",
            color: "white",
            padding: ".5rem",
            width: "100px",
          }}
        >
          Back
        </Button>
      </Link>
      <Box component="section" className="container-fluid">
        <div className="row">
          {resume.length > 0 ? (
            resume?.map((item, index) => (
              <div key={index} className="col-md-4">
                <Paper elevation={3} sx={{ my: 5, p: 2, textAlign: "center" }}>
                  <div className="d-flex align-items-center justify-content-evenly">
                    <h5>
                      Review At: <br /> {item?.timeStamp}
                    </h5>
                    <button
                      onClick={() => handleRemoveHistory(item?.id)}
                      className="btn text-danger fs-3"
                    >
                      <MdDelete />
                    </button>
                  </div>

                  <div className="border rounded p-3 ">
                    <img
                      src={item?.imgURL}
                      alt="resume"
                      className="img-fluid"
                      style={{ width: "100%", height: "300%" }}
                    />
                  </div>
                </Paper>
              </div>
            ))
          ) : (
            <p> downloaded History isempty !!</p>
          )}
        </div>
      </Box>
    </div>
  );
};

export default History;
