// The four services offered on the Quote and Ship forms (docs/CONTENT.md §7.1, names and
// summaries from §3.1). `name` is the value stored with the quote or shipment.

export type ServiceOptionId = 'express' | 'freight' | 'vehicle' | 'vault';

export interface ServiceOption {
  id: ServiceOptionId;
  name: string;
  summary: string;
}

export const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: 'express',
    name: 'Veltrix Express',
    summary: 'The quickest way we move urgent parcels and papers, to addresses around the world.',
  },
  {
    id: 'freight',
    name: 'Global Freight Forwarding',
    summary: 'Air, sea and road capacity on set departure days, planned around volumes that repeat.',
  },
  {
    id: 'vehicle',
    name: 'Vehicle Logistics',
    summary: 'Cars, bikes and fleets moved at home or across oceans.',
  },
  {
    id: 'vault',
    name: 'High-Security Cargo',
    summary: 'Sealed carriage and tightly controlled hand-offs for cargo you cannot afford to lose.',
  },
];

/** The option whose id or name matches `value` (case-insensitive), or the first option. */
export function findServiceOption(value?: string): ServiceOption {
  const v = (value || '').trim().toLowerCase();
  return SERVICE_OPTIONS.find((s) => s.id === v || s.name.toLowerCase() === v) || SERVICE_OPTIONS[0];
}
