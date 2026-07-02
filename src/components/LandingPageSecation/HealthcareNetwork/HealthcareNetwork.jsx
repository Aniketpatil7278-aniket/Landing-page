
import { Box, Button, Grid, Typography } from "@mui/material";
import NetworkCard from "./NetworkCard";
import networkData from "./networkData";
const HealthcareNetwork=()=>{
    return (
      <Box
        component="section"
        className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        {/* heading */}
        <Typography
          align="center"
          sx={{
            color: "#0D9488",
            fontWeight: 500,
            mb: 2,
            fontSize: 15,
          }}
        >
          ONE CONNECTED HEALTHCARE NETWORK
        </Typography>

        <Typography
          align="center"
          sx={{
            fontWeight: 600,
            lineHeight: 1.3,
            mb: 2,
            fontSize: {
              xs: "25px",
              sm: "30px",
              md: "35px",
            },
          }}
        >
          Built to connect every participant in the <br />
          <span>healthcare journey</span>
        </Typography>

        <Typography
          align="center"
          color="textSecondary"
          sx={{
            maxWidth: 700,
            mx: "auto",
            mb: 10,
          }}
        >
          From booking to recovery, we make healthcare simple, accessible and
          personalized for you.
        </Typography>

        <Grid container spacing={5}>
          {networkData.map((item, index) => (
            <Grid
              key={item.title}
              size={{
                xs: 12,
                sm: 6,
                md: 4,
                xl: 2,
              }}
            >
              <NetworkCard
                item={item}
                last={index === networkData.length - 1}
              />
            </Grid>
          ))}
        </Grid>

        {/* btn */}
        <Box className="flex justify-center mt-14">
          <Button
            variant="contained"
            sx={{
              bgcolor: "#0D9488",
              borderRadius: "12px",
              px: 5,
              py: 1.5,
              textTransform: "none",
              fontSize: "16px",
              "&:hover": {
                bgcolor: "#0F766E",
              },
            }}
          >
            {" "}
            Explore Ecosystem
          </Button>
        </Box>
      </Box>
    );

}
export default HealthcareNetwork;