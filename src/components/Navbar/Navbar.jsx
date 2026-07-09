import {
  AppBar,
  Box,
  Button,
  Collapse,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
  Toolbar,
} from "@mui/material";
import { useState } from "react";

import PermIdentityIcon from "@mui/icons-material/PermIdentity";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import { Icon } from "@iconify/react";


import logo from "../../assets/mainlogo.png";

const menuItems = [
  {
    title: "Home",
  },
  {
    title: "Solutions",
    dropdown: ["Solution 1", "Solution 2", "Solution 3"],
  },
  {
    title: "For Patients",
    dropdown: ["Patient 1", "Patient 2", "Patient 3"],
  },
  {
    title: "For Providers",
    dropdown: ["Provider 1", "Provider 2", "Provider 3"],
  },
  {
    title: "Pricing",
  },
  {
    title: "Resources",
  },
];

const Navbar = () => {
  // Desktop dropdown
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedMenu, setSelectedMenu] = useState(null);

  // Mobile drawer
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Mobile submenu
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const handleOpen = (event, item) => {
    if (!item.dropdown) return;

    setAnchorEl(event.currentTarget);
    setSelectedMenu(item);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setSelectedMenu(null);
  };

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  const toggleMobileDropdown = (title) => {
    setMobileDropdown((prev) => (prev === title ? null : title));
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "#fff",
          borderBottom: "1px solid #E5E7EB",
        }}
      >
        <Toolbar
          className="
            max-w-350
            mx-auto
            w-full
            h-20
            px-4
            sm:px-6
            lg:px-8
            flex
            justify-between
          "
        >
          {/* Logo */}
          <Box>
            <img
              src={logo}
              alt="logo"
              className="h-14 lg:h-20 object-contain"
            />
          </Box>

          {/* Desktop Navigation */}
          <Box className="hidden lg:flex items-center gap-2">
            {menuItems.map((item) => (
              <Button
                key={item.title}
                onClick={(e) => handleOpen(e, item)}
                endIcon={item.dropdown ? <KeyboardArrowDownIcon /> : null}
                sx={{
                  color: "#111827",
                  textTransform: "none",
                  fontWeight: 500,
                  fontSize: "15px",
                }}
              >
                {item.title}
              </Button>
            ))}

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
            >
              {selectedMenu?.dropdown?.map((item) => (
                <MenuItem key={item} onClick={handleClose}>
                  {item}
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Desktop Buttons */}
          <Box className="hidden lg:flex gap-3">
            <Button
              variant="outlined"
              startIcon={<Icon icon="mdi:user-outline" />}
              sx={{
                textTransform: "none",
                borderRadius: "10px",
                bgcolor: "#EEF4F3",
                borderColor: "#EEF4F3",
                color: "#0D8B72",
                px: 3,
                "&:hover": {
                  bgcolor: "#DDE0E4",
                  borderColor: "#DDE0E4",
                },
              }}
            >
              Sign Up
            </Button>

            <Button
              variant="contained"
              startIcon={<Icon icon="mdi:user-outline" />}
              sx={{
                bgcolor: "#0D8B72",
                textTransform: "none",
                borderRadius: "10px",
                px: 3,
                "&:hover": {
                  bgcolor: "#0F766E",
                },
              }}
            >
              Login
            </Button>
          </Box>

          {/* Mobile Menu Button */}
          <Box className="lg:hidden">
            <IconButton onClick={toggleDrawer}>
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer}>
        <Box
          sx={{
            width: 300,
            p: 2,
          }}
        >
          {/* Drawer Header */}
          <Box className="flex justify-between items-center mb-5">
            <img src={logo} alt="logo" className="h-12" />

            <IconButton onClick={toggleDrawer}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Mobile Navigation */}
          <List>
            {menuItems.map((item) => (
              <Box key={item.title}>
                <ListItemButton
                  onClick={() => {
                    if (item.dropdown) {
                      toggleMobileDropdown(item.title);
                    } else {
                      toggleDrawer();
                    }
                  }}
                >
                  <ListItemText primary={item.title} />

                  {item.dropdown &&
                    (mobileDropdown === item.title ? (
                      <ExpandLessIcon />
                    ) : (
                      <ExpandMoreIcon />
                    ))}
                </ListItemButton>

                {item.dropdown && (
                  <Collapse
                    in={mobileDropdown === item.title}
                    timeout="auto"
                    unmountOnExit
                  >
                    {item.dropdown.map((sub) => (
                      <ListItemButton key={sub} sx={{ pl: 5 }}>
                        <ListItemText primary={sub} />
                      </ListItemButton>
                    ))}
                  </Collapse>
                )}
              </Box>
            ))}
          </List>

          {/* Mobile Buttons */}
          <Box className="mt-8 flex flex-col gap-3">
            <Button
              fullWidth
              variant="outlined"
              startIcon={<PermIdentityIcon />}
              sx={{
                textTransform: "none",
                borderRadius: "10px",
              }}
            >
              Sign Up
            </Button>

            <Button
              fullWidth
              variant="contained"
              startIcon={<PermIdentityIcon />}
              sx={{
                bgcolor: "#0D8B72",
                textTransform: "none",
                borderRadius: "10px",
                "&:hover": {
                  bgcolor: "#0F766E",
                },
              }}
            >
              Login
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
