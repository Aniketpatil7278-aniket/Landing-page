import { Box, Card, CardContent, colors, Typography } from "@mui/material";

import { Icon } from "@iconify/react";


import CheckCircleIcon from "@iconify-react/material-symbols-light/check-circle";
const ChooseCard = ({ item }) => {

  return (
    <Card
      elevation={1}
      className="h-full rounded-3xl border border-gray-200 hover:shadow-2xl transition-all duration-300 hover: -translate-y-2"
    >
      <CardContent className="p-6 flex flex-col h-full">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-56 object-contain mb-6 "
        />

        {/*icon  */}
        <Box className="flex items-center gap-4 mb-5">
          <Box className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center ">
            <Icon icon={item.icon} width={28} height={28} color="#0D9488" />
          </Box>

          <Typography
            sx={{
              fontWeight: 700,
              fontSize: "22px",
              lineHeight: 1.25,
              color: "#1F2937",
            }}
          >
            {item.title}
          </Typography>
        </Box>

        <Typography sx={{ color: "#0D9488", fontSize: "14px", mb: 1 }}>
          {item.subtitle}
        </Typography>

        <Box className="mt-auto">
          {item.points.map((p) => (
            <Box key={p} className="flex items-center gap-2 mb-2">
              <Icon
                icon="charm:tick"
                color="#0D9488"
                height={16}
                width={16}
              />
              <Typography variant="body2" color="textSecondary">
                {p}
              </Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};
export default ChooseCard;
