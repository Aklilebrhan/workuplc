import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  BatteryCharging,
  Building2,
  ClipboardCheck,
  Compass,
  Droplet,
  Droplets,
  FileSpreadsheet,
  FileText,
  Gauge,
  Globe2,
  GraduationCap,
  Landmark,
  Layers,
  SearchCheck,
  Settings,
  Shield,
  Sun,
  Wrench,
  Zap,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  sun: Sun,
  battery: BatteryCharging,
  zap: Zap,
  layers: Layers,
  gauge: Gauge,
  droplets: Droplets,
  compass: Compass,
  fileSpreadsheet: FileSpreadsheet,
  fileText: FileText,
  searchCheck: SearchCheck,
  shield: Shield,
  clipboardCheck: ClipboardCheck,
  settings: Settings,
  activity: Activity,
  wrench: Wrench,
  graduationCap: GraduationCap,
  droplet: Droplet,
  building2: Building2,
  globe2: Globe2,
  landmark: Landmark,
};

export function getIconComponent(key: string): LucideIcon {
  return ICON_MAP[key] ?? Settings;
}
