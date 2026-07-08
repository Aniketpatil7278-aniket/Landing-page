import { Avatar, Box, Card, CardContent, Rating, Typography } from "@mui/material";

const TestimonialCard=({item})=>{
    return (
      <Card
        elevation={0}
        className="h-full rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-300 hover:translate-y-2"
      >
        <CardContent className="p-6">
          {/* Rating  */}
          <Box className="flex items-center gap-2 mb-4">
            <Rating value={item.rating} readOnly size="small" />
            <Typography fontWeight={400}>{item.rating}/5</Typography>
          </Box>

          <Typography fontSize={20} mb={2} fontWeight={500}>
            {item.title}
          </Typography>

          <Typography color="textSecondary" sx={{ minHeight: 70 }}>
            "{item.review}"
          </Typography>

          <Box className="flex items-center gap-3 mt-5">
            <Avatar src={item.image} alt={item.name} />
            <Box>
              <Typography fontWeight={500}>{item.name}</Typography>
              <Typography color="textSecondary" variant="body2">
                {item.role}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    );
}

export default TestimonialCard; 