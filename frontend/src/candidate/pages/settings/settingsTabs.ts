import {
  User,
  Bell,
  ShieldCheck,
  CreditCard,
  AlertTriangle,
  Shield,
} from "lucide-react";
import type { ElementType } from "react";

export type TabId =
  | "account"
  | "notifications"
  | "privacy"
  | "billing"
  | "danger"
  | "security";

export const TABS: { id: TabId; label: string; icon: ElementType }[] = [
  { id: "account", label: "Account", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "privacy", label: "Privacy", icon: ShieldCheck },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "danger", label: "Danger zone", icon: AlertTriangle },
];
