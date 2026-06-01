import React from "react";
import { 
  Award, Sparkles, Cpu, HeartHandshake, ShieldCheck, 
  Workflow, Layers, Sun, EyeOff, Smile, Compass, 
  MonitorSmartphone, Activity, Coffee, Users, Phone,
  Calendar, Star, MapPin, Mail, Clock, Instagram, Menu, X, Check, ChevronDown, ChevronRight, CheckCircle2
} from "lucide-react";

export const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Award,
  Sparkles,
  Cpu,
  HeartHandshake,
  ShieldCheck, 
  Workflow,
  Layers,
  Sun,
  EyeOff,
  Smile,
  Compass, 
  MonitorSmartphone,
  Activity,
  Coffee,
  Users,
  Phone,
  Calendar,
  Star,
  MapPin,
  Mail,
  Clock,
  Instagram,
  Menu,
  X,
  Check,
  ChevronDown,
  ChevronRight,
  CheckCircle2
};

interface IconProps {
  name: string;
  className?: string;
  fallback?: React.ComponentType<{ className?: string }>;
}

export const DynamicIcon: React.FC<IconProps> = ({ name, className, fallback: Fallback = Sparkles }) => {
  const IconComponent = iconMap[name] || Fallback;
  return <IconComponent className={className} />;
};
