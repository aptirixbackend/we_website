import { PhoneCall, MessagesSquare, Workflow, Globe, Smartphone, type LucideProps } from "lucide-react";

const ICONS = { voice: PhoneCall, chat: MessagesSquare, auto: Workflow, web: Globe, app: Smartphone };

export default function ServiceIcon({ name, ...props }: { name: keyof typeof ICONS } & LucideProps) {
  const Icon = ICONS[name];
  return <Icon strokeWidth={1.8} aria-hidden {...props} />;
}
