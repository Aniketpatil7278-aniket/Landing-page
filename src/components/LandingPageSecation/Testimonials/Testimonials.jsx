import { Box, Grid, Typography } from "@mui/material";
import TestimonialCard from "./TestimonialCard";
import testimonialsData from "./testimonialsData";

const Testimonials=()=>{
    return (
      <Box
        component="section"
        className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <Grid container spacing={5} className="items-center">
          <Grid size={{ xs: 12, lg: 3 }}>
            <Typography sx={{ color: "#0D9488", fontWeight: 500, mb: 2 }}>
              WHAT OUR PATIENTS SAY
            </Typography>

            <Typography
              sx={{
                fontWeight: 600,
                lineHeight: 1.25,
                mb: 3,
                fontSize: { xs: "32px", md: "46px" },
              }}
            >
              Trusted by Millions
            </Typography>

            <Typography color="textSecondary">
              From booking to recovery, we make healthcare simple, accessible
              and personalized for you.
            </Typography>
          </Grid>

          {/* card */}
          <Grid size={{ xs: 12, lg: 9 }}>
            <Grid container spacing={3}>
              {testimonialsData.map((item) => (
                <Grid key={item.name} size={{ xs: 12, sm: 6, xl: 3 }}>
                  <TestimonialCard item={item} />
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Box>
    );
}
export default Testimonials;