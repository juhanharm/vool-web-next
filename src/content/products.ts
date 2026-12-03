/**
 * Product facts for the machine-readable data on product pages (schema.org) and for public/llms.txt.
 * No prices are published, on the pages or in metadata (decided 3 December 2026).
 * Keep in step with the spec tables in src/content/pages-json/products__*.json.
 */
export interface ProductFacts { name: string; category: string; props: [string, string][]; offers?: { name: string; price: number }[] }

export const PRODUCTS: Record<string, ProductFacts> = {
  '/products/vool-charger/': {
    name: 'VOOL Charger', category: 'EV charger (AC wallbox)',
    props: [
      ['Charging power', 'Up to 22 kW, three-phase, with automatic phase switching'],
      ['Cable', '6.5 m, Type 2 plug'],
      ['Protection', 'IP55, IK10'],
      ['Operating temperature', '−30 °C to +45 °C'],
      ['Connectivity', 'Mobile internet, WiFi, Ethernet, Bluetooth'],
      ['OCPP', 'OCPP 1.6; OCPP 2.0.1 through the VOOL LMC'],
      ['Vehicle communication', 'ISO 15118-2 and ISO 15118-20, Plug & Charge (chargers produced from December 2026)'],
      ['Warranty', '5 years'],
      ['Made in', 'Estonia'],
    ],
  },
  '/products/vool-lmc/': {
    name: 'VOOL LMC Pro', category: 'Load management controller for EV charging',
    props: [
      ['Chargers', '100+'],
      ['Load management', 'Dynamic, per phase, at several fuse levels'],
      ['Measurement', 'Current clamps'],
      ['Integrations', 'OCPP, Modbus TCP'],
      ['Works without internet', 'Yes'],
      ['Solar charging', 'Yes'],
    ],
  },
  '/products/vool-lmc-s/': {
    name: 'VOOL LMC S', category: 'Load management controller for homes and small sites',
    props: [
      ['Chargers', 'Up to 4'],
      ['Measurement', 'Current clamps'],
      ['Setup', 'Bluetooth, VOOL App'],
      ['Availability', 'From January 2027'],
    ],
  },
  '/products/commercial-pole/': {
    name: 'VOOL Commercial Pole', category: 'Public EV charging pole (AC)',
    props: [
      ['Charging points', '2 × 22 kW'],
      ['Payment', 'QR code payment page, VOOL App, RFID'],
      ['Metering', 'Optional MID meter'],
    ],
  },
};
