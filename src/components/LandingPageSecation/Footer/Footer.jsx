import { Grid, Box, Typography, TextField, Button, IconButton } from "@mui/material";
import logo from "../../../assets/mainlogo.png";
import footerData from "./footerData";

import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";


const Footer = () => {
  const navigate = useNavigate();
  return (
    <Box
      component="footer"
      className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <Grid container spacing={6}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <img src={logo} alt="logo" />
          <Typography color="textSecondary" lineHeight={1.8}>
            One Integrated platform for all your healthcare needs. Empowering
            hospitals, Doctors and patients with AI and Technology.
          </Typography>
        </Grid>

        {/* Platform */}
        <Grid size={{ xs: 6, md: 2 }}>
          <Typography sx={{ fontWeight: "bold", mb: 3, fontSize: "18px" }}>
            Platform
          </Typography>
          {footerData.platform.map((item) => (
            <Typography
              key={item.title}
              color="textSecondary"
              onClick={() => navigate(item.path)}
              sx={{
                mb: 2,
                cursor: "pointer",
                "&:hover": {
                  color: "#0D9488",
                },
              }}
            >
              {item.title}
            </Typography>
          ))}
        </Grid>
        {/* Resources */}
        <Grid size={{ xs: 6, md: 2 }}>
          <Typography sx={{ fontWeight: "bold", mb: 3, fontSize: "18px" }}>
            Resources
          </Typography>
          {footerData.resources.map((item) => (
            <Typography
              key={item.title}
              color="textSecondary"
              onClick={() => navigate(item.path)}
              sx={{ mb: 2, cursor: "pointer", "&:hover": { color: "#0D9488" } }}
            >
              {item.title}
            </Typography>
          ))}
        </Grid>
        {/* Company  */}
        <Grid size={{ xs: 6, md: 2 }}>
          <Typography sx={{ fontWeight: "bold", mb: 3, fontSize: "18px" }}>
            Company
          </Typography>
          {footerData.company.map((item) => (
            <Typography
              key={item.title}
              color="textSecondary"
              onClick={() => navigate(item.path)}
              sx={{ mb: 2, cursor: "pointer", "&:hover": { color: "#0D9488" } }}
            >
              {item.title}
            </Typography>
          ))}
        </Grid>

        {/* Newsletter  */}
        <Grid size={{ xs: 12, md: 3 }}>
          <Typography sx={{ fontWeight: "bold", mb: 3, fontSize: "18px" }}>
            Newsletter
          </Typography>
          <Typography color="textSecondary">
            Subscribe to get latest updates!
          </Typography>
          <Box className="flex mb-6">
            <TextField
              fullWidth
              placeholder="Enter Your Email ID"
              size="small"
            />
            <Button
              variant="contained"
              sx={{ bgcolor: "#0D8B72", color: "white" }}
            >
              <Icon icon="solar:arrow-up-linear" />
            </Button>
          </Box>

          <Typography sx={{ fontWeight: "bold", mb: 3, fontSize: "18px" }}>
            Our Socials
          </Typography>

          <Box className="flex gap-2">
            <IconButton>
              <Icon icon="prime:twitter" />
            </IconButton>
            <IconButton>
              <Icon icon="mdi:youtube" />
            </IconButton>
            <IconButton>
              <Icon icon="ic:outline-facebook" />
            </IconButton>
            <IconButton>
              <Icon icon="mdi:linkedin" />
            </IconButton>
          </Box>
        </Grid>
      </Grid>
      {/* bottom */}
      <Box className="mt-12, pt-6 border-t border-gray-50, ">
        <Typography align="center" color="textSecondary">
          @ 2026 Healthcare. All Rights Reserved. Privacy policy, Terms of
          Service, HIPAA Notice, Cookie Settings, Accessibility.
        </Typography>
      </Box>
    </Box>
  );
};
export default Footer;
