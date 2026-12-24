import React from 'react';
import {
  Activity,
  Building2,
  Calendar,
  Code2,
  Cpu,
  Database,
  Factory,
  FlaskConical,
  Globe,
  HardDrive,
  Headphones,
  Layers,
  Network,
  Package,
  Rocket,
  ShieldCheck,
  Smartphone,
  Store,
  Terminal,
  TrendingUp,
  Warehouse,
  Zap,
} from 'lucide-react';
import type { IconKey } from '../data/siteData';

interface DomainIconProps {
  name: IconKey;
  className?: string;
}

export const DomainIcon: React.FC<DomainIconProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'domain':
      return <Building2 className={className} aria-hidden="true" />;
    case 'manufacturing':
      return <Factory className={className} aria-hidden="true" />;
    case 'warehouse':
      return <Warehouse className={className} aria-hidden="true" />;
    case 'science':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'support':
      return <Headphones className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={className} aria-hidden="true" />;
    case 'hub':
      return <Network className={className} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={className} aria-hidden="true" />;
    case 'pos':
      return <Activity className={className} aria-hidden="true" />;
    case 'storefront':
      return <Store className={className} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={className} aria-hidden="true" />;
    case 'inventory':
      return <Package className={className} aria-hidden="true" />;
    case 'database':
      return <Database className={className} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'web':
      return <Globe className={className} aria-hidden="true" />;
    case 'bolt':
      return <Zap className={className} aria-hidden="true" />;
    case 'storage':
      return <HardDrive className={className} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'api':
      return <Cpu className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    default:
      return <Building2 className={className} aria-hidden="true" />;
  }
};
