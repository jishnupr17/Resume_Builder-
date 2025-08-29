import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { Link } from "react-router-dom";

const Header = () => {

  const ProjectInfo='A Resume Builder App is an essential tool for job seekers looking to create polished and effective resumes. By combining ease of use with professional design options, these apps empower users to present their qualifications confidently and increase their chances of landing job interviews.'
  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" sx={{backgroundColor:'purple'}}>
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <img
                width={"40px"}
                src="https://play-lh.googleusercontent.com/6d0URXxFDuw9jcfD31ulFdUgsKiocnogHDwxuX2ttkGPHx3ZkSvvmZnN2xhpslLyc-g"
                alt=""
              />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
             <Link to={'/'} style={{color:'white',textDecoration:'none'}}>  RESUME-BUILDER</Link>
            </Typography>
            <Tooltip title={ProjectInfo}>
              <Button sx={{fontWeight:'600'}} color="inherit">ABOUT US</Button>
            </Tooltip>
          </Toolbar>
        </AppBar>
      </Box>
    </>
  );
};

export default Header;
