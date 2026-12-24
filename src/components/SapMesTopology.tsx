import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Cpu } from 'lucide-react';
import type { IconKey } from '../data/siteData';
import { DomainIcon } from './DomainIcon';

type TierId = 'enterprise' | 'integration' | 'operations';

interface TopologyNode {
  id: string;
  label: string;
  shortSub: string;
  tier: TierId;
  x: number; // SVG center X (0..900)
  y: number; // SVG center Y (0..400)
  iconKey: IconKey;
  description: string;
  protocols: string[];
  capabilities: string[];
  technologies: string[];
  targetTo: string;
  targetLabel: string;
}

interface TopologyEdge {
  from: string;
  to: string;
  label: string;
}

const TOPOLOGY_NODES: TopologyNode[] = [
  // Tier 1: Enterprise Core
  {
    id: 'sap-erp',
    label: 'SAP ERP Core',
    shortSub: 'PP · PM · QM · MM · FI/CO',
    tier: 'enterprise',
    x: 290,
    y: 66,
    iconKey: 'domain',
    description:
      'System of record governing production orders, master data, inventory postings, plant maintenance, and quality inspection lots.',
    protocols: ['RFC / BAPI', 'OData', 'REST Proxy'],
    capabilities: [
      'Order lifecycle & variance reconciliation',
      'Material & batch master governance',
      'QM inspection lot & usage decisions',
      'Automated goods movement alignment',
    ],
    technologies: ['SAP ERP', 'SAP PP', 'SAP QM', 'SAP MM'],
    targetTo: '/solutions/sap-erp-solutions',
    targetLabel: 'Explore SAP & ERP Solutions',
  },
  {
    id: 'entra-id',
    label: 'Microsoft Entra ID',
    shortSub: 'SSO · RBAC · Audit',
    tier: 'enterprise',
    x: 610,
    y: 66,
    iconKey: 'shield',
    description:
      'Central identity and access governance layer enforcing single sign-on, group-based RBAC permissions, and session auditing across portals.',
    protocols: ['OAuth 2.0', 'OIDC', 'SAML 2.0'],
    capabilities: [
      'Centralized corporate single sign-on',
      'Role-based approval queue access',
      'Automated user provisioning & revocation',
      'Consistent cross-application identity claims',
    ],
    technologies: ['Microsoft Entra ID', 'REST API', 'RBAC'],
    targetTo: '/technology',
    targetLabel: 'View Security Stack',
  },

  // Tier 2: Integration & Data Backbone
  {
    id: 'api-gateway',
    label: 'REST API Middleware',
    shortSub: 'FastAPI · Validation',
    tier: 'integration',
    x: 190,
    y: 202,
    iconKey: 'api',
    description:
      'Typed middleware service decoupling shop-floor user ergonomics from core ERP transaction rules through schema validation and retries.',
    protocols: ['HTTPS REST', 'JSON / OpenAPI'],
    capabilities: [
      'Pydantic payload & unit-of-measure validation',
      'Idempotent transaction keys preventing duplicates',
      'Versioned endpoints for web & mobile clients',
      'Structured exception routing for supervisors',
    ],
    technologies: ['Python', 'FastAPI', 'REST API', 'Docker'],
    targetTo: '/solutions/system-integration',
    targetLabel: 'Explore System Integration',
  },
  {
    id: 'sync-queue',
    label: 'Staging & Sync Queue',
    shortSub: 'Event Retry · Ledger',
    tier: 'integration',
    x: 450,
    y: 202,
    iconKey: 'hub',
    description:
      'Resilient staging queue buffering plant-floor confirmations and lab approvals so brief network interruptions never drop transactions.',
    protocols: ['Async Queue', 'Dead-Letter Log'],
    capabilities: [
      'Safe retry orchestration with backoff rules',
      'Reconciliation queue for failed ERP posts',
      'Chronological event trace & status audit',
      'Decoupled batch vs real-time dispatch',
    ],
    technologies: ['Python', 'PostgreSQL', 'REST API'],
    targetTo: '/insights',
    targetLabel: 'Read Integration Insights',
  },
  {
    id: 'data-store',
    label: 'SQL & Telemetry DB',
    shortSub: 'SQL Server · PostgreSQL',
    tier: 'integration',
    x: 710,
    y: 202,
    iconKey: 'database',
    description:
      'Normalized relational data store holding CMDB assets, immutable stock ledgers, OEE downtime events, and analytics views.',
    protocols: ['SQL / TDS', 'SSL Pooled'],
    capabilities: [
      'Normalized operational & audit schemas',
      'Append-only warehouse movement ledger',
      'Shift-level OEE & SLA reporting views',
      'Indexed traceability by batch or asset ID',
    ],
    technologies: ['Microsoft SQL Server', 'PostgreSQL', 'Docker'],
    targetTo: '/technology',
    targetLabel: 'Inspect Database Layer',
  },

  // Tier 3: Plant & Business Operations
  {
    id: 'mes',
    label: 'MES Shop Floor',
    shortSub: 'OEE · Downtime · PP',
    tier: 'operations',
    x: 135,
    y: 336,
    iconKey: 'manufacturing',
    description:
      'Tablet-ready execution interface capturing shift output, line efficiency (OEE), downtime reason codes, and SAP PP confirmations.',
    protocols: ['REST / HTTPS', 'Live Polling'],
    capabilities: [
      'Real-time Availability, Performance, Quality',
      'Structured downtime root-cause logging',
      'Bi-directional SAP PP work order validation',
      'Supervisor shift handoff summaries',
    ],
    technologies: ['React', 'SQL Server', 'SAP PP'],
    targetTo: '/solutions/manufacturing-systems',
    targetLabel: 'Explore Manufacturing Systems',
  },
  {
    id: 'wms',
    label: 'WMS Barcode',
    shortSub: 'Bin Transfers · Trace',
    tier: 'operations',
    x: 345,
    y: 336,
    iconKey: 'warehouse',
    description:
      'Mobile barcode workflow guiding goods receipt, put-away, bin-to-bin transfers, and rolling cycle counts aligned with SAP MM.',
    protocols: ['REST API', 'Barcode Scan'],
    capabilities: [
      'Dual-scan bin & lot verification',
      'Goods receipt variance exception alerts',
      'Immutable movement audit history',
      'SAP MM stock balance alignment',
    ],
    technologies: ['AppSheet', 'PostgreSQL', 'REST API'],
    targetTo: '/solutions/warehouse-management-systems',
    targetLabel: 'Explore Warehouse Systems',
  },
  {
    id: 'lims',
    label: 'LIMS Quality',
    shortSub: 'Samples · COA · QM',
    tier: 'operations',
    x: 555,
    y: 336,
    iconKey: 'science',
    description:
      'Quality sample lifecycle management linking inspection parameters, out-of-spec flags, and Certificate of Analysis (COA) release gates.',
    protocols: ['REST API', 'Digital Sign-off'],
    capabilities: [
      'Auto-linked inspection lot sampling plans',
      'Spec tolerance threshold checks',
      'COA verification & batch release sync',
      'Complete analyst timestamp lineage',
    ],
    technologies: ['Python', 'SAP QM', 'PostgreSQL'],
    targetTo: '/solutions/laboratory-information-management-systems',
    targetLabel: 'Explore LIMS Solutions',
  },
  {
    id: 'itsm',
    label: 'ITSM Portal',
    shortSub: 'SLA · Change · CMDB',
    tier: 'operations',
    x: 765,
    y: 336,
    iconKey: 'support',
    description:
      'Unified IT service desk governing incident intake, SLA timers, change approvals, and hardware/SAP role CMDB asset dependencies.',
    protocols: ['SSO / OIDC', 'REST API'],
    capabilities: [
      'Automated SLA response & resolution clocks',
      'CMDB hardware & license dependency mapping',
      'Change request approval workflows',
      'Corporate & plant IT queue separation',
    ],
    technologies: ['Next.js', 'FastAPI', 'SQL Server', 'Entra ID'],
    targetTo: '/solutions/it-service-management',
    targetLabel: 'Explore ITSM Solutions',
  },
];

const TOPOLOGY_EDGES: TopologyEdge[] = [
  { from: 'sap-erp', to: 'api-gateway', label: 'Orders / QM / MM' },
  { from: 'sap-erp', to: 'sync-queue', label: 'Confirmations' },
  { from: 'entra-id', to: 'api-gateway', label: 'JWT Claims' },
  { from: 'entra-id', to: 'data-store', label: 'RBAC Groups' },
  { from: 'entra-id', to: 'itsm', label: 'SSO' },
  { from: 'api-gateway', to: 'sync-queue', label: 'Validated Events' },
  { from: 'sync-queue', to: 'data-store', label: 'Audit Ledger' },
  { from: 'api-gateway', to: 'mes', label: 'PP Sync' },
  { from: 'api-gateway', to: 'wms', label: 'Bin Ops' },
  { from: 'sync-queue', to: 'mes', label: 'OEE Feed' },
  { from: 'sync-queue', to: 'wms', label: 'Stock Posts' },
  { from: 'sync-queue', to: 'lims', label: 'QM Release' },
  { from: 'data-store', to: 'lims', label: 'Specs & COA' },
  { from: 'data-store', to: 'itsm', label: 'CMDB / SLA' },
];

const NODE_W = 172;
const NODE_H = 62;

function getTierLabel(tier: TierId): string {
  switch (tier) {
    case 'enterprise':
      return 'Enterprise Core Tier';
    case 'integration':
      return 'Integration & Data Tier';
    case 'operations':
      return 'Plant & Operations Tier';
  }
}

function getTierBadgeClasses(tier: TierId): string {
  switch (tier) {
    case 'enterprise':
      return 'bg-electric-blue/15 text-electric-blue dark:text-sky-300 border-electric-blue/30';
    case 'integration':
      return 'bg-cyan-accent/15 text-info dark:text-cyan-accent border-cyan-accent/30';
    case 'operations':
      return 'bg-success/15 text-success dark:text-emerald-300 border-success/30';
  }
}

export const SapMesTopology: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('mes');

  const nodeMap = useMemo(() => {
    const map = new Map<string, TopologyNode>();
    TOPOLOGY_NODES.forEach((n) => map.set(n.id, n));
    return map;
  }, []);

  const selectedNode = nodeMap.get(selectedId) || TOPOLOGY_NODES[0];

  const connectedEdges = useMemo(
    () =>
      TOPOLOGY_EDGES.filter((e) => e.from === selectedId || e.to === selectedId),
    [selectedId]
  );

  const connectedNodeIds = useMemo(() => {
    const s = new Set<string>([selectedId]);
    connectedEdges.forEach((e) => {
      s.add(e.from);
      s.add(e.to);
    });
    return s;
  }, [connectedEdges, selectedId]);

  const makeCurve = (from: TopologyNode, to: TopologyNode) => {
    const startY = from.y < to.y ? from.y + NODE_H / 2 : from.y - NODE_H / 2;
    const endY = from.y < to.y ? to.y - NODE_H / 2 : to.y + NODE_H / 2;
    const isSameRow = Math.abs(from.y - to.y) < 10;
    if (isSameRow) {
      const startX = from.x < to.x ? from.x + NODE_W / 2 : from.x - NODE_W / 2;
      const endX = from.x < to.x ? to.x - NODE_W / 2 : to.x + NODE_W / 2;
      return `M ${startX} ${from.y} L ${endX} ${to.y}`;
    }
    const midY = (startY + endY) / 2;
    return `M ${from.x} ${startY} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${endY}`;
  };

  return (
    <section className="bg-dark-surface-container-low border border-dark-outline-variant rounded-2xl p-6 md:p-8 flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-dark-outline-variant pb-5">
        <div className="flex flex-col gap-1.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-info dark:text-cyan-accent">
            <Cpu className="w-3.5 h-3.5" />
            Interactive Reference Topology
          </span>
          <h2 className="font-headline text-xl md:text-2xl font-bold text-dark-on-surface">
            SAP &amp; MES Integration Architecture
          </h2>
          <p className="text-sm text-dark-on-surface-variant max-w-2xl">
            Click any architectural node below to inspect its capabilities, data protocols, and
            connected upstream or downstream systems.
          </p>
        </div>
        <span className="font-mono text-xs text-dark-outline shrink-0">
          {connectedEdges.length} Active Links Highlighted
        </span>
      </div>

      {/* Desktop Interactive SVG Topology Canvas */}
      <div className="hidden lg:block rounded-xl border border-dark-outline-variant bg-dark-section p-4 overflow-x-auto relative">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-dark-outline px-2 mb-1">
          <span>Enterprise Core</span>
          <span>Integration &amp; Data Backbone</span>
          <span>Plant &amp; Operations</span>
        </div>

        <svg
          viewBox="0 0 900 400"
          className="w-full h-auto select-none"
          role="group"
          aria-label="Interactive SAP and MES Architecture Topology Diagram"
        >
          {/* Tier guide bands */}
          <rect
            x="24"
            y="22"
            width="852"
            height="88"
            rx="12"
            className="fill-electric-blue/5 stroke-electric-blue/15"
          />
          <rect
            x="24"
            y="158"
            width="852"
            height="88"
            rx="12"
            className="fill-cyan-accent/5 stroke-cyan-accent/15"
          />
          <rect
            x="24"
            y="292"
            width="852"
            height="88"
            rx="12"
            className="fill-success/5 stroke-success/15"
          />

          {/* Connection Paths */}
          {TOPOLOGY_EDGES.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const active = edge.from === selectedId || edge.to === selectedId;
            const d = makeCurve(from, to);
            return (
              <path
                key={`${edge.from}-${edge.to}-${idx}`}
                d={d}
                fill="none"
                strokeWidth={active ? 2.4 : 1.3}
                className={
                  active
                    ? 'stroke-cyan-accent dwp-flow-dash'
                    : 'stroke-dark-outline-variant/80'
                }
                opacity={active ? 0.95 : 0.45}
              />
            );
          })}

          {/* Interactive Nodes */}
          {TOPOLOGY_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            const isConnected = connectedNodeIds.has(node.id);
            return (
              <g
                key={node.id}
                transform={`translate(${node.x - NODE_W / 2}, ${node.y - NODE_H / 2})`}
                onClick={() => setSelectedId(node.id)}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`${node.label}: ${node.shortSub}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  width={NODE_W}
                  height={NODE_H}
                  rx="10"
                  strokeWidth={isSelected ? 2 : 1.2}
                  className={
                    isSelected
                      ? 'fill-dark-surface-container-low stroke-cyan-accent'
                      : isConnected
                        ? 'fill-dark-surface-container-low stroke-electric-blue/60'
                        : 'fill-dark-surface-container-low stroke-dark-outline-variant'
                  }
                  opacity={isConnected ? 1 : 0.65}
                />
                <circle
                  cx="16"
                  cy="21"
                  r="4"
                  className={
                    isSelected
                      ? 'fill-cyan-accent'
                      : node.tier === 'enterprise'
                        ? 'fill-electric-blue'
                        : node.tier === 'integration'
                          ? 'fill-cyan-accent/70'
                          : 'fill-emerald-500/80'
                  }
                />
                <text
                  x="28"
                  y="25"
                  className="fill-dark-on-surface font-headline text-[12px] font-bold"
                >
                  {node.label}
                </text>
                <text
                  x="16"
                  y="45"
                  className="fill-dark-on-surface-variant font-mono text-[10px]"
                >
                  {node.shortSub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile / Tablet Node Picker */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 lg:hidden">
        {TOPOLOGY_NODES.map((node) => {
          const isSelected = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex items-center gap-3 ${
                isSelected
                  ? 'bg-dark-section border-cyan-accent'
                  : 'bg-dark-section/60 border-dark-outline-variant hover:border-cyan-accent/60'
              }`}
            >
              <span className="w-8 h-8 rounded-lg bg-cyan-accent/15 border border-cyan-accent/30 text-info dark:text-cyan-accent flex items-center justify-center shrink-0">
                <DomainIcon name={node.iconKey} className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-dark-on-surface truncate">{node.label}</p>
                <p className="font-mono text-[10px] text-dark-outline truncate">{node.shortSub}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Node Capability Inspector */}
      <div className="rounded-xl border border-cyan-accent/35 bg-dark-section p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-xl bg-cyan-accent/15 border border-cyan-accent/30 text-info dark:text-cyan-accent flex items-center justify-center shrink-0">
              <DomainIcon name={selectedNode.iconKey} className="w-5 h-5" />
            </span>
            <div>
              <span
                className={`inline-block font-mono text-[10px] font-medium px-2 py-0.5 rounded border mb-1 ${getTierBadgeClasses(
                  selectedNode.tier
                )}`}
              >
                {getTierLabel(selectedNode.tier)}
              </span>
              <h3 className="font-headline text-xl font-bold text-dark-on-surface">
                {selectedNode.label}
              </h3>
            </div>
          </div>
          <p className="text-sm text-dark-on-surface-variant leading-relaxed">
            {selectedNode.description}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {selectedNode.protocols.map((proto) => (
              <span
                key={proto}
                className="font-mono text-[10px] px-2 py-0.5 rounded bg-dark-surface-container border border-dark-outline-variant text-info dark:text-cyan-accent"
              >
                {proto}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-2.5">
          <h4 className="font-mono text-xs uppercase tracking-wider text-dark-outline">
            Node Capabilities
          </h4>
          <ul className="flex flex-col gap-2">
            {selectedNode.capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-2 text-sm text-dark-on-surface">
                <CheckCircle2 className="w-4 h-4 text-cyan-accent shrink-0 mt-0.5" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 flex flex-col justify-between gap-4 h-full">
          <div className="flex flex-col gap-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-dark-outline">
              Connected Flows
            </h4>
            <div className="flex flex-col gap-1.5">
              {connectedEdges.map((e, i) => {
                const otherId = e.from === selectedId ? e.to : e.from;
                const other = nodeMap.get(otherId);
                return (
                  <button
                    key={`${otherId}-${i}`}
                    type="button"
                    onClick={() => setSelectedId(otherId)}
                    className="text-left text-xs px-2.5 py-1.5 rounded-md bg-dark-surface-container border border-dark-outline-variant hover:border-cyan-accent text-dark-on-surface transition-colors cursor-pointer flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{other?.label}</span>
                    <span className="font-mono text-[10px] text-dark-outline shrink-0">
                      {e.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <Link
            to={selectedNode.targetTo}
            className="dwp-btn-sheen inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-cyan-accent text-deep-navy hover:bg-electric-blue hover:text-white font-semibold text-xs transition-colors"
          >
            <span>{selectedNode.targetLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
