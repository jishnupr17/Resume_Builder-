import React, { useState } from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import { Link } from "react-router-dom";
import { Divider } from "@mui/material";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { FaFileDownload, FaHistory, FaArrowLeft } from "react-icons/fa";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { addDownLoadhistoryAPI } from "../services/allApi";
import Edit from "./Edit";
import IconButton from "@mui/material/IconButton";

const PreviewSection = ({ userInput = {}, finish, resumeId, setUserInput }) => {
  const [downLoadStatus, setDownloadStatus] = useState(false);

  // ✅ destructure safely with defaults
  const {
    personData = {},
    education = {},
    experience = {},
    skills = [],
    Summary = "",
  } = userInput;

  const downLoadCv = async () => {
    const input = document.getElementById("result");
    if (!input) return;

    const canvas = await html2canvas(input, { scale: 2 });
    const imgURL = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgURL, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("resume.pdf");

    const localTimeData = new Date();
    const timeStamp = `${localTimeData.toLocaleDateString()} ${localTimeData.toLocaleTimeString()}`;

    try {
      const result = await addDownLoadhistoryAPI({
        ...userInput,
        imgURL,
        timeStamp,
      });
      console.log(result);
      setDownloadStatus(true);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      {personData?.name && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mt: 3,
          }}
        >
          {/* ---- Button Row ---- */}
          {finish && (
            <Stack
              direction="row"
              spacing={2}
              sx={{
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                maxWidth: "800px",
                mb: 2,
                flexWrap: "wrap",
                gap: 2,
                marginTop:'4rem'
              }}
            >
              {/* Back */}
              <Link to={"/resume"}>
                <IconButton color="default">
                  <FaArrowLeft />
                </IconButton>
              </Link>

              {/* Edit */}
              <Edit resumeId={resumeId} setUpdateUserInput={setUserInput} />

              {/* Download */}
              <IconButton color="secondary" onClick={downLoadCv}>
                <FaFileDownload />
              </IconButton>

              {downLoadStatus && (
                <Link to={"/history"}>
                  <IconButton color="primary">
                    <FaHistory />
                  </IconButton>
                </Link>
              )}
            </Stack>
          )}

          {/* ---- CV Preview ---- */}
          <Paper
            elevation={3}
            sx={{
              p: 4,
              my: 5,
              width: "100%",
              maxWidth: "800px",
              textAlign: "center",
              height: "fit-content",
            }}
            id="result"
          >
            <h2>{personData.name || ""}</h2>
            <h5>{personData.jobTitle || ""}</h5>
            <p>
              <span>{personData.location || ""}</span> |{" "}
              <span>{personData.email || ""}</span> |{" "}
              <span>{personData.phone || ""}</span>
            </p>
            <p>
              <a href={personData.gitHub || "#"}>GitHub</a> |{" "}
              <a href={personData.linkedIn || "#"}>LinkedIn</a> |{" "}
              <a href={personData.PortFolio || "#"}>Portfolio</a>
            </p>

            <Divider sx={{ fontSize: "25px" }}>Summary</Divider>
            <p className="fs-5 text-start">{Summary}</p>

            {/* Education */}
            <Divider sx={{ fontSize: "25px" }}>Education</Divider>
            <p>{education.course || ""}</p>
            <p>
              <span>{education.college || ""}</span> |{" "}
              <span>{education.university || ""}</span> |{" "}
              <span>{education.year || ""}</span>
            </p>

            {/* Experience */}
            <Divider sx={{ fontSize: "25px", mt: 2 }}>
              Professional Experience
            </Divider>
            <h5>{experience.jobRole || ""}</h5>
            <p>
              <span>{experience.company || ""}</span> |{" "}
              <span>{experience.jobLocation || ""}</span> |{" "}
              <span>{experience.duration || ""}</span>
            </p>

            {/* Skills */}
            <Divider sx={{ fontSize: "25px", mt: 2 }}>Skills</Divider>
            <Stack
              spacing={2}
              direction="row"
              sx={{ flexWrap: "wrap", gap: "10px" }}
            >
              {skills.map((skill, index) => (
                <Button key={index} variant="contained">
                  {skill}
                </Button>
              ))}
            </Stack>
          </Paper>
        </Box>
      )}
    </>
  );
};

export default PreviewSection;

