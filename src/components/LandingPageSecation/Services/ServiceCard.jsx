import { Box, Card, CardContent, IconButton, Typography } from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import { Icon } from "@iconify/react";


const ServiceCard=({item})=>{
    return (
      <Card
        elevation={1}
        className="h-full rounded-4xl border border-gray-200 transition-all  duration-300 hover:shadow-xl hover:translate-y-2 cursor-pointer"
      >
        <CardContent className="flex flex-col h-full p-8">
          <Box className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center mb-6">
            <Icon icon={item.icon} width={40} height={40} color="#0D9488" />
          </Box>
          <Typography sx={{ fontSize: 24, fontWeight: 600, lineHeight: 1.2 }}>
            {item.title}
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ mt: 1.5, lineHeight: 1.2, flexGrow: 1 }}
          >
            {item.description}
          </Typography>
          <Box className="flex justify-end mt-6">
            <IconButton sx={{ bgcolor: "#F3F4F6" }}>
              <ArrowForwardIosIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>
        </CardContent>
      </Card>
    );
}
export default ServiceCard;