import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid";

import { Icon } from "@iconify/react";

import doctorImage from "../../../assets/Doctorfamily.png";

const CTASection = () => {
  return (
    <Box
      component="section"
      className="max-w-350 mx-auto px-4 sm:px-4 lg:px-8 py-20"
    >
      <Box className="bg-white ">
        <Grid container className="items-center">
          {/* img */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box className="relative flex justify-center items-center p-6 md:p-10">
              <img
                src={doctorImage}
                alt="Doctor"
                className="w-full max-w-130 h-auto object-contain"
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "200px",
                  background:
                    "linear-gradient(to top, #fff 20%, rgba(255,255,255,0) 100%)",
                  pointerEvents: "none",
                }}
              />
            </Box>
          </Grid>
          {/* right */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box className="px-6 py-10 md:px-14 mt-10">
              <Typography
                sx={{
                  fontWeight: 600,
                  lineHeight: 1.25,
                  mb: 2,
                  fontSize: { xs: "30px", sm: "30px", md: "36px" },
                }}
              >
                Ready to take charge
                <br />
                of your health?
              </Typography>
              <Typography color="textSecondary">
                Book an appointment or consult a doctor online
              </Typography>

              {/* btn */}
              <Box className="flex flex-col gap-4 max-w-90 mt-10">
                <Button
                  variant="contained"
                  startIcon={<Icon icon="uis:calender" />}
                  sx={{
                    bgcolor: "#0D8B72",
                    height: "48px",
                    borderRadius: "8px",
                    textTransform: "none",
                    fontWeight: 600,
                    "&:hover": { bgcolor: "#0F766E" },
                  }}
                >
                  Book Appointment
                </Button>

                <Button
                  variant="outlined"
                  startIcon={<Icon icon="tabler:video" />}
                  sx={{
                    borderColor: "#096B58",
                    color: "#0D9488",
                    height: "48px",
                    borderRadius: "8px",
                    textTransform: "none",
                    "&:hover": {
                      borderColor: "#0F766E",
                      backgroundColor: "#F0FDFA",
                    },
                  }}
                >
                  Consult Online
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};
export default CTASection;
