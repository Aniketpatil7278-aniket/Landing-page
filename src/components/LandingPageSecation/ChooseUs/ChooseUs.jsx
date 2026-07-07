import { Box, Grid, Typography } from "@mui/material";

import ChooseCard from "./ChooseCard";
import ChooseData from "./ChooseData";


const ChooseUs=()=>{
    return (
      <Box
        component="section"
        className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8 py-20 "
      >
        <Typography
          align="center"
          sx={{ color: "#0D9488", fontWeight: 400, mb: 2 }}
        >
          WHY CHOOSE US?
        </Typography>

        <Typography align="center" sx={{fontWeight:600, mb:8, fontSize:{sx:"28px", md:"36px"}}}> 
            Healthcare Powered by Intelligence
        </Typography>

        {/* card */}
        <Grid container spacing={4}>
            {ChooseData.map((item)=>(
                <Grid key={item.title} 
                    size={{xs:12, sm:6, lg:3}}>
                        
                    <ChooseCard item={item} />
                </Grid>
            ))}

        </Grid>
      </Box>
    );
}
export default ChooseUs;