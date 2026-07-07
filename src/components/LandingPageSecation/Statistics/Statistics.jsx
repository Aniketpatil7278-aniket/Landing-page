import { Box, Grid, Typography } from "@mui/material";

import statisticsData from "./statisticsData";
import StatisticCard from "./StatisticCard";
const Statistics=()=>{
    return (
      <Box
        component="section"
        className="max-w-350  mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <Typography sx={{ color: "#0D9488", mb: 2, fontWeight: 400 }}>
          Our Impact in Numbers
        </Typography>

        <Typography
          sx={{
            fontWeight: 600,
            lineHeight: 1.2,
            mb: 8,
            maxWidth: "600px",
            fontSize: { xs: "28px", sm: "28px", md: "48px" },
          }}
        >
          Heathcare you can trust, <br />
          backed by <span style={{ color: "#0D9488" }}>real results</span>
        </Typography>
        {/* card */}
        <Grid container spacing={4}>
            {statisticsData.map((item)=>(
                <Grid key={item.title} 
                        size={{xs:12 , sm:6 ,lg:3}}
                >
                    <StatisticCard item={item} />
                </Grid>
            ))}
        </Grid>
      </Box>
    );
}
export default Statistics;