import { Box, Grid, Typography } from "@mui/material";
import services from "./servicesData";
import ServiceCard from "./ServiceCard";
const Services = () => {
  return (
    <Box
      component="section"
      className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 "
    >
      <Typography
        sx={{ color: "#0D9488", fontSize: 15, fontWeight: 600, mb: 2 }}
      >
        EVERYTHING YOU NEED FOR BETTER HEALTHCARE
      </Typography>

      <Typography
        sx={{
          fontWeight: 700,
          mb: 8,
          maxWidth: 900,
          lineHeight: 1.25,
          fontSize: { xs: "28px", sm: "30px", md: "38px", lg: "38px" },
        }}
      >
        Access care, diagnostics, medicines, records, insurance, and AI-powered
        health services from a{" "}
        <span style={{ color: "#0D9488" }}>single platform.</span>
      </Typography>

      <Grid container spacing={4}>
        {services.map((item) => (
          <Grid key={item.title} size={{xs:8, sm:6,md:2, lg:2}}>
            <ServiceCard item={item}/>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
export default Services;
