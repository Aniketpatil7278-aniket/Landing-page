import { Box, colors, Typography } from "@mui/material";



const NetworkCard=({item , last})=>{
    const Icon=item.icon;
    console.log(item.icon)
    return (
      <Box className="relative flex flex-col items-center text-center ">
        {/* circle icon */}
        <Box className="h-20 w-20 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center z-10">
          <Icon sx={{ color: "#0D9488", fontSize: 34 }} />
        </Box>

        {/* line */}
        {!last && (
          <Box className="hidden xl:block absolute top-10 left-1/2  translate-x-10 w-full border-t border-dashed border-gray-300" />
        )}
        <Typography sx={{ fontWeight: 700, mt: 3 }}>{item.title}</Typography>
        <Typography variant="body2" color="textSecondary" mt={1}>
          {item.description}
        </Typography>
      </Box>
    );
}
export default NetworkCard;