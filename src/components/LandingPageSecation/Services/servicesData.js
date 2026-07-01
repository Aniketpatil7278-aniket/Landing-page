import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import BiotechOutlinedIcon from "@mui/icons-material/BiotechOutlined";
import MedicationOutlinedIcon from "@mui/icons-material/MedicationOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import MonitorHeartOutlinedIcon from "@mui/icons-material/MonitorHeartOutlined";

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
    icon: MedicationOutlinedIcon,
  },
  {
    title: "Health Records",
    description: "Access prescriptions, reports and medical history securely.",
    icon: DescriptionOutlinedIcon,
  },
  {
    title: "Insurance Claims",
    description: "Verify coverage, file claims and track approvals.",
    icon: ShieldOutlinedIcon,
  },
  {
    title: "Remote Monitoring",
    description: "Track your vitals and stay connected with your care team.",
    icon: MonitorHeartOutlinedIcon,
  },
];

export default services;
