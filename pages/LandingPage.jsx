import React from "react";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import { IoIosDocument } from "react-icons/io";
import { FaFileDownload } from "react-icons/fa";

const LandingPage = () => {
  return (
    <>
      <section
        className="container-fluid first"
        style={{
          
          overflow: "hidden",
          height: "600px",
          backgroundImage:
            "url('https://galined.com/wp-content/uploads/2018/05/180407_GalinEducation_00201-1024x683.jpg')",
          backgroundAttachment: "fixed",
          backgroundPosition: "top",
          backgroundSize: "cover",
          
          

          }}

      >
        <div className="row py-5 align-items-center">

          <div className="col-12 col-md-4"></div>

          <div
            className="col-12 col-md-4 "
            style={{
              border: "none",
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
              alignItems: "center",
              padding: "50px",
              borderRadius: "8px",
              backgroundColor: "transparent",
              boxShadow: "1px 8px 25px rgba(0, 0, 0, 0.1)",
              color: "white",
              marginTop:'60px'
            }}
          >
            <h3>Designed to get hired </h3>
            <h4>Your skills, your story, your next job — all in one</h4>
            <Link to={"/resume"}>
              <Button
                variant="contained"
                sx={{ backgroundColor: "purple" }}
                disableElevation
              >
                Make Your Resume
              </Button>
            </Link>
          </div>

          <div className="col-12 col-md-4"></div>
        </div>
      </section>

      {/* tools */}
      <section className="tools p-5">
        <h1 className="text-center">Tools</h1>
        <div className="row align-items-center mt-5">
          <div className="tool-content col-12 col-md-6">
            <h4>resume</h4>
            <p>Create Unlimited new resumes and easily edit them afterwards</p>

            <h4>Cover Letter</h4>
            <p>Easily write professional cover letters</p>

            <h4>jobs</h4>
            <p>Automatically receive new relevent job postings</p>

            <h4>Applications</h4>
            <p>
              Effortless manage and track your job applications in an oeganized
              manner
            </p>
          </div>
          <div className="tool-image col-12 col-md-6">
            <img
              className="img-fluid"
              src="https://tse2.mm.bing.net/th/id/OIP.pRjgM6Z6peG_8u9a8bQMlQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
              alt=""
            />
          </div>
        </div>
      </section>

      {/*  */}

      <section
        className="second"
        style={{
          overflow: "hidden",
          width: "100%",
          height: "600px",
          backgroundImage:
            "url('https://www.shutterstock.com/image-photo/group-portrait-indian-asian-young-600nw-2473522153.jpg')",
          backgroundAttachment: "fixed",
          backgroundPosition: "top",
          backgroundSize: "cover",
        }}
      ></section>

      {/* testimony */}
      <section className="tools p-5">
        <h1 className="text-center">Tools</h1>
        <div className="row align-items-center mt-5 p-5">
          <div className="tool-content col-12 col-md-6">
            <h4>Trusted by professionals worldwide</h4>
            <p>Easily write professional cover letters</p>
            <p>Automatically receive new relevant job postings</p>
            <p>
              Effortlessly manage and track your job applications in an
              organized manner
            </p>
          </div>

          <div className="tool-image col-12 col-md-6">
            <div className="row my-3 g-3">
              <div className="col-3">
                <img
                  width={"100px"}
                  src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg?w=2000"
                  alt="Profile"
                />
              </div>
              <div className="col-3">
                <img
                  width={"100px"}
                  src="https://static.vecteezy.com/system/resources/previews/035/979/100/non_2x/ai-generated-businessman-isolated-on-transparent-background-free-png.png"
                  alt="Profile"
                />
              </div>
              <div className="col-3">
                <img
                  width={"100px"}
                  src="https://pbs.twimg.com/profile_images/1634616886/iStock_000016760063XSmall.jpg"
                  alt="Profile"
                />
              </div>
              <div className="col-3">
                <img
                  width={"100px"}
                  src="https://tse3.mm.bing.net/th/id/OIP.TJfshi-CZUg1HDqhEym95wAAAA?w=328&h=328&rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt="Profile"
                />
              </div>
              <div className="col-3">
                <img
                  width={"100px"}
                  src="https://tse1.mm.bing.net/th/id/OIP.F2cFNV4n1gIElnAbRDHKhQHaFw?w=626&h=487&rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt="Profile"
                />
              </div>
              <div className="col-3">
                <img
                  width={"100px"}
                  src="https://www.lensmen.ie/wp-content/uploads/2015/02/Profile-Portrait-Photographer-in-Dublin-Ireland..jpg"
                  alt="Profile"
                />
              </div>
              <div className="col-3">
                <img
                  width={"100px"}
                  src="https://cdn.b12.io/media/53cdd35e-3cb3-11e8-9f2d-0242ac11000f-jpg-hero_image.jpeg"
                  alt="Profile"
                />
              </div>
              <div className="col-3">
                <img
                  width={"100px"}
                  src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg?w=2000"
                  alt="Profile"
                />
              </div>
              <div className="col-3">
                <img
                  width={"100px"}
                  src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg?w=2000"
                  alt="Profile"
                />
              </div>
              <div className="col-3">
                <img
                  width={"100px"}
                  src="https://tse4.mm.bing.net/th/id/OIP.WIS6mSCT0wsNoRbw1rRiMAHaHf?rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt="Profile"
                />
              </div>
              <div className="col-3">
                <img
                  width={"100px"}
                  src="https://tse3.mm.bing.net/th/id/OIP.NzLqftOusrsmQ5oWKXYWfAHaHa?w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt="Profile"
                />
              </div>
              <div className="col-3">
                <img
                  width={"100px"}
                  src="https://tse1.mm.bing.net/th/id/OIP.6phOZVdnTbmtkPdk7YPZAAHaHa?w=489&h=489&rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt="Profile"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* cv part */}

      <section className="tools p-5">
        <h1 className="text-center mb-5">
          Create a Job-Winning Resume in Minutes
        </h1>

        <div
          className="row justify-content-center align-items-stretch g-4"
          style={{ minHeight: "45vh", marginBottom: "5rem" }}
        >
          {/* Left card */}
          <div className="col-12 col-md-6 col-lg-4 d-flex justify-content-center">
            <div
              className="section-card d-flex flex-column justify-content-center text-center"
              style={{
                border: "none",
                padding: "30px",
                borderRadius: "8px",
             
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
                width: "100%",
                color:"white",
                backgroundColor: "#673ab7",
              }}
            >
              <div  style={{ display:'flex',flexDirection:' column',alignItems:'center',gap:'10px'}}>
                 
                 <h1><IoIosDocument /></h1>
                <h3>Add your information</h3>
                <p>Add pre-written examples to each section</p>
                <h3>Step 1</h3>
              </div>
            </div>
          </div>

          {/* Right card */}
          <div className="col-12 col-md-6 col-lg-4 d-flex justify-content-center">
            <div
              className="section-card d-flex flex-column justify-content-center text-center"
              style={{
                border: "none",
                padding: "30px",
                borderRadius: "8px",
                
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
                width: "100%",
                maxWidth: "500px",
                 color:"white",
                backgroundColor: "#673ab7",
              }}
            >
              
             <div style={{ display:'flex',flexDirection:' column',alignItems:'center',gap:'10px'}}>
               <h1><FaFileDownload /></h1>
               <h3>download Your Resume</h3>
              <p>Easily import your existing resume</p>
              <h3>Step 2</h3>
             </div>
            </div>
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-center">
          <Link to={'/form'}><Button sx={{backgroundColor:'#673ab7',color:'white',padding:'.7rem',width:'200px'}}>LET'S START</Button></Link>
        </div>
      </section>
    </>
  );
};

export default LandingPage;
