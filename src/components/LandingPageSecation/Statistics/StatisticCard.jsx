import { Icon } from "@iconify/react";
import { Box, Card, CardContent, Typography } from "@mui/material";

const StatisticCard=({item})=>{
    return (
      <Card
        elevation={0}
        className="h-full rounded-3xl border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:translate-y-2 "
      >
        <CardContent className="p-8 flex flex-col justify-between h-full">
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: "16px",
              backgroundColor: item.bgColor,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mb: 6,
            }}
          >
            <Icon
              icon={item.icon}
              width={36}
              height={40}
              color={item.iconColor}
            />
          </Box>

          <Typography sx={{ fontWeight: 700, fontSize: "36px" }}>
            {item.value}
          </Typography>

          <Typography color="textSecondary" >{item.title}</Typography>
        </CardContent>
      </Card>
    );
}
export default StatisticCard;
