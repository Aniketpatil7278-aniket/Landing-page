
import heroImage from "../../../assets/heroImage.png";
import { Box, Button, Grid, Typography } from "@mui/material";

import { Icon } from "@iconify/react";

const Hero = () => {
  return (
    <Box
      component="section"
      className="max-w-350 mx-auto px-5 md:px-8 lg:px-12 py-10 lg:py-20"
    >
      <Grid container spacing={6}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Box className="inline-flex items-center rounded-full border border-gray-200 px-4 py-2 mb-6">
            <Typography
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                color: "#0D9488",
                fontSize: 14,
                fontWeight: 500,
              }}
            >
              <Icon icon="si:ai-fill" width={24} height={24} />
              AI-Powered Healthcare Ecosystem
            </Typography>
          </Box>

          <Typography
            sx={{
              fontWeight: 700,
              lineHeight: 1.2,
              fontSize: { xs: "38px", md: "52px", lg: "64px" },
            }}
          >
            One Platform for the{" "}
            <span>
              Entire <span style={{ color: "#0D9488" }}>Healthcare</span>{" "}
            </span>
            Ecosystem
          </Typography>
          <Typography
            sx={{
              mt: 3,
              color: "#6B7280",
              lineHeight: 1.8,
              fontSize: { xs: 16, md: 18 },
            }}
          >
            Connect Patients, Doctors,Hospitals, Laboratories,
            <br />
            Pharmacies, Insurance, and Healthcare providers through one
            <br />
            secure AI-powered platform.
          </Typography>

          {/* btn */}
          <Box className="flex flex-col sm:flex-row gap-8 mt-10">
            <Button
              variant="contained"
              startIcon={<Icon icon="uis:calender" />}
              sx={{
                textTransform: "none",
                bgcolor: "#0D8B72",
                borderRadius: "8px",
                height: 48,
                px: 4,
              }}
            >
              Book Appointment
            </Button>
            <Button
              variant="outlined"
              startIcon={<Icon icon="tabler:video" />}
              sx={{
                textTransform: "none",
                borderRadius: "8px",
                height: 48,
                px: 4,
                color: "#0D9488",
                borderColor: "#0D9488",
              }}
            >
              Consult Online
            </Button>
          </Box>

          {/* Trust  */}
          <Grid
            container
            spacing={1}
            sx={{
              mt: 8,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Grid size={{ xs: 6, md: 3 }}>
              <Box
                sx={{
                  alignItems: "center",
                  display: "flex",
                  height: "100%",
                  gap: 1.5,
                }}
              >
                <Icon
                  icon="codicon:workspace-trusted"
                  color="#096B58"
                  height={24}
                  width={24}
                />
                <Box>
                  <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
                    Trusted by
                  </Typography>
                  <Typography sx={{ fontSize: 10 }}>1M+ Patients</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ xs: 6, md: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  height: "100%",
                }}
              >
                <Icon
                  icon="si:verified-duotone"
                  color="#096B58"
                  height={24}
                  width={24}
                />
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
                    Verified
                  </Typography>
                  <Typography sx={{ fontSize: 10 }}>
                    Healthcare Experts
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ xs: 6, md: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  height: "100%",
                }}
              >
                <Icon
                  icon="grommet-icons:secure"
                  color="#096B58"
                  height={24}
                  width={24}
                />
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
                    Secure & Confidential
                  </Typography>
                  <Typography sx={{ fontSize: 10 }}>
                    Your data is protected
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid size={{ xs: 6, md: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  height: "100%",
                }}
              >
                <Icon
                  icon="gala:secure"
                  color="#096B58"
                  height={24}
                  width={24}
                />
                <Box>
                  <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
                    24/7 Care
                  </Typography>
                  <Typography sx={{ fontSize: 10 }}>
                    We’re here for you
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Grid>

        {/* Right */}
        <Grid size={{ xs: 12, lg: 6 }}>
          <Box className="relative flex justify-center">
            {/* Image Wrapper */}
            <Box className="relative inline-block">
              <img
                src={heroImage}
                alt="doctor img"
                className="block max-w-175 w-full h-auto"
              />

              {/* Bottom Gradient */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "140px",
                  background:
                    "linear-gradient(to top, #fff 0%, rgba(255,255,255,0) 100%)",
                  pointerEvents: "none",
                }}
              />
            </Box>

            {/* Consult Online */}
            <Box className="absolute top-6 right-2  bg-white rounded-3xl shadow-lg px-5 py-3 flex items-center gap-3 ">
              <Icon
                icon="tabler:video"
                color="#096B58"
                height={24}
                width={24}
              />
              <Box className="flex flex-col">
                <Typography
                  sx={{ fontSize: 14, fontWeight: 600, lineHeight: 1.2 }}
                >
                  Consult Online
                </Typography>
                <Typography
                  sx={{ fontSize: 11, color: "text.secondary", mt: 0.5 }}
                >
                  Connect in Few Seconds
                </Typography>
              </Box>
            </Box>

            {/* Find Doctors */}
            <Box className=" absolute left-0 top-28  bg-white rounded-3xl shadow-lg px-5 py-3 flex items-center gap-3 ">
              <Icon
                icon="icon-park-outline:appointment"
                color="#096B58"
                height={24}
                width={24}
              />
              <Box className="flex flex-col">
                <Typography
                  sx={{ fontSize: 14, fontWeight: 600, lineHeight: 1.2 }}
                >
                  Find Doctors
                </Typography>
                <Typography
                  sx={{
                    fontSize: 11,
                    color: "text.secondary",
                    lineHeight: 1.2,
                    mt: 0.5,
                  }}
                >
                  Verified specialists
                </Typography>
              </Box>
            </Box>

            {/* Lab Tests */}
            <Box className=" absolute bottom-7 left-25  bg-white rounded-3xl shadow-lg px-5 py-4 flex items-center gap-3 ">
              <Icon
                icon="streamline-ultimate:lab-tube-experiment"
                color="#096B58"
                height={24}
                width={24}
              />
              <Box className="flex flex-col">
                <Typography
                  sx={{ fontSize: 14, fontWeight: 600, lineHeight: 1.2 }}
                >
                  Lab Tests
                </Typography>
                <Typography
                  sx={{
                    fontSize: 11,
                    color: "text.secondary",
                    lineHeight: 1.2,
                    mt: 0.5,
                  }}
                >
                  Book tests at home
                </Typography>
              </Box>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};
export default Hero;
