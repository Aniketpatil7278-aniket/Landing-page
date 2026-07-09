import {
  Box,
  Button,
  Chip,
  Grid,
  MenuItem,
  Select,
  TextField,
  Typography,
  InputAdornment,
} from "@mui/material";

import { Icon } from "@iconify/react";


const SearchSection = () => {
  const tags = [
    "Dermatologist",
    "Gynecologist",
    "Paediatrician",
    "Orthopaedic",
    "Dentist",
  ];

  return (
    <Box
      className="
      max-w-350
      mx-auto
      px-4
      sm:px-6
      lg:px-8
      -mt-10
      relative
      py-12
      "
    >
      {/* Search Box */}

      <Box
        sx={{
          bgcolor: "#fff",
          borderRadius: "18px",
          boxShadow: "0 8px 30px rgba(0,0,0,.08)",
          border: "1px solid #E5E7EB",
          p: 2,
        }}
      >
        <Grid container spacing={2}>
          {/* Location */}

          <Grid size={{ xs: 12, md: 3, lg: 2 }}>
            <Select
              fullWidth
              defaultValue="location"
              displayEmpty
              sx={{
                height: 56,
                borderRadius: "14px",
              }}
              startAdornment={
                <InputAdornment position="start">
                  <Icon
                    icon="famicons:location-outline"
                    height={24}
                    width={24}
                  />
                </InputAdornment>
              }
            >
              <MenuItem value="location">Select Location</MenuItem>

              <MenuItem value="Mumbai">Mumbai</MenuItem>

              <MenuItem value="Pune">Pune</MenuItem>

              <MenuItem value="Delhi">Delhi</MenuItem>
            </Select>
          </Grid>

          {/* Search */}

          <Grid size={{ xs: 12, md: 6, lg: 8 }}>
            <TextField
              fullWidth
              placeholder="Search Doctors, Specialities, Clinics and Hospitals..."
              slotProps={{
                input: {
                  startAdornment: (
                    <Icon
                      icon="iconamoon:search-light"
                      height={24}
                      width={24}
                    />
                  ),
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "14px",
                  height: 56,
                },
              }}
            />
          </Grid>

          {/* Button */}

          <Grid size={{ xs: 12, md: 3, lg: 2 }}>
            <Button
              fullWidth
              variant="contained"
              sx={{
                bgcolor: "#0D9488",
                height: 55,
                borderRadius: "14px",
                textTransform: "none",
                fontSize: "17px",
                "&:hover": {
                  bgcolor: "#0F766E",
                },
              }}
            >
              Search
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Popular Searches */}

      <Box
        className="
        mt-8
        flex
        flex-col
        md:flex-row
        md:items-center
        gap-4
        flex-wrap
        "
      >
        <Typography
          sx={{
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          Popular Searches:
        </Typography>

        <Box className="flex flex-wrap gap-3">
          {tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              clickable
              sx={{
                bgcolor: "#F9FAFB",
                border: "1px solid #E5E7EB",
                borderRadius: "999px",
                px: 1,
                "&:hover": {
                  bgcolor: "#E6FFFA",
                },
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default SearchSection;
