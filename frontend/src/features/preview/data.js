import {
  Code2,
  Fingerprint,
  KeyRound,
  LayoutDashboard,
  LockKeyhole,
  LogIn,
  ShieldCheck,
  UserRoundPlus,
  Users,
} from "lucide-react";

export const initialProjects = [
  { id: "docmed", name: "DOCmed", environment: "Development" },
  { id: "college", name: "CollegeNest", environment: "Production" },
];

export const initialUsers = [
  {
    id: "1",
    name: "Aarav Mehta",
    email: "aarav@example.com",
    role: "User",
    status: "Active",
    created: "Dec 20, 2026",
  },
  {
    id: "2",
    name: "Priya Sharma",
    email: "priya@example.com",
    role: "Admin",
    status: "Active",
    created: "Dec 19, 2026",
  },
  {
    id: "3",
    name: "Rohan Singh",
    email: "rohan@example.com",
    role: "User",
    status: "Pending",
    created: "Dec 18, 2026",
  },
  {
    id: "4",
    name: "Ishita Verma",
    email: "ishita@example.com",
    role: "Shop owner",
    status: "Active",
    created: "Dec 18, 2026",
  },
  {
    id: "5",
    name: "Kabir Joshi",
    email: "kabir@example.com",
    role: "User",
    status: "Active",
    created: "Dec 17, 2026",
  },
  {
    id: "6",
    name: "Ananya Das",
    email: "ananya@example.com",
    role: "User",
    status: "Suspended",
    created: "Dec 16, 2026",
  },
  {
    id: "7",
    name: "Vihaan Rao",
    email: "vihaan@example.com",
    role: "User",
    status: "Active",
    created: "Dec 15, 2026",
  },
  {
    id: "8",
    name: "Sara Khan",
    email: "sara@example.com",
    role: "User",
    status: "Pending",
    created: "Dec 14, 2026",
  },
];

export const navigationGroups = [
  {
    label: "Workspace",
    items: [
      { id: "overview", label: "Overview", icon: LayoutDashboard },
      { id: "users", label: "Users", icon: Users },
      { id: "sessions", label: "Sessions", icon: Fingerprint },
      { id: "settings", label: "Authentication", icon: LockKeyhole },
    ],
  },
  {
    label: "Resources",
    items: [{ id: "library", label: "Components", icon: Code2 }],
  },
];

export const activityItems = [
  {
    icon: UserRoundPlus,
    title: "New user registered",
    detail: "aarav@example.com",
    time: "2 min ago",
    tone: "green",
  },
  {
    icon: LogIn,
    title: "Successful sign-in",
    detail: "priya@example.com",
    time: "14 min ago",
    tone: "gray",
  },
  {
    icon: ShieldCheck,
    title: "Role updated",
    detail: "Ishita · Shop owner",
    time: "38 min ago",
    tone: "green",
  },
  {
    icon: KeyRound,
    title: "API key rotated",
    detail: "Development key",
    time: "2 hr ago",
    tone: "orange",
  },
];

export const statusVariant = (status) =>
  status === "Active" ? "success" : status === "Pending" ? "warning" : "danger";
