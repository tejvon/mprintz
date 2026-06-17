import {
  Building2,
  BadgeCheck,
  Maximize,
  CreditCard,
  BookOpen,
  FileText,
  Image as ImageIcon,
  Sticker,
  IdCard,
  Sparkles,
  Clock,
  ShieldCheck,
  Headset,
  Users,
  Settings2,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const map: Record<string, ComponentType<LucideProps>> = {
  Building2,
  BadgeCheck,
  Maximize,
  CreditCard,
  BookOpen,
  FileText,
  Image: ImageIcon,
  Sticker,
  IdCard,
  Sparkles,
  Clock,
  ShieldCheck,
  Headset,
  Users,
  Settings2,
};

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = map[name] ?? Sparkles;
  return <Cmp {...props} />;
}
