import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import BiotechOutlinedIcon from "@mui/icons-material/BiotechOutlined";
import VaccinesOutlinedIcon from "@mui/icons-material/VaccinesOutlined";
import CreateNewFolderOutlinedIcon from "@mui/icons-material/CreateNewFolderOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import SettingsRemoteOutlinedIcon from "@mui/icons-material/SettingsRemoteOutlined";
const services = [
  {
    title: "Doctor Consultation",
    description: "Book appointments with verified doctors across specialities.",
    icon: MedicalServicesOutlinedIcon,
  },
  {
    title: "Lab Tests",
    description: "Book lab tests at home with certified laboratories.",
    icon: BiotechOutlinedIcon,
  },
  {
    title: "Online Pharmacy",
    description:
      "Order medicines online and get them delivered to your doorstep.",
    icon: VaccinesOutlinedIcon,
  },
  {
    title: "Health Records",
    description: "Access prescriptions, reports and medical history securely.",
    icon: CreateNewFolderOutlinedIcon,
  },
  {
    title: "Insurance Claims",
    description: "Verify coverage, file claims and track approvals.",
    icon: VerifiedUserOutlinedIcon,
  },
  {
    title: "Remote Monitoring",
    description: "Track your vitals and stay connected with your care team.",
    icon: SettingsRemoteOutlinedIcon,
  },
];

export default services;
