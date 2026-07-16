import { Activity, Loader, Snowflake, Waves, type LucideProps } from "lucide-react";
import type { ComponentType } from "react";

const ICON_MAP: Record<string, ComponentType<LucideProps>> = {
  snowflake: Snowflake,
  activity: Activity,
  loader: Loader,
  waves: Waves,
};

export function ProcessIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name] ?? Snowflake;
  return <Icon className={className} aria-hidden />;
}
