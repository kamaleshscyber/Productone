// Product catalog — Productone
// Each product uses a monospace "spec sheet" format for its key stats.
// `img` points at an SVG illustration in assets/img/ — swap the file (keep the
// same name) to use real product photos instead.

const PRODUCTS = [
  {
    id: "lp-001",
    name: "Aether 14 Pro",
    category: "laptops",
    price: 1899,
    tag: "New",
    img: "assets/img/lp-001.svg",
    specs: { cpu: "10-core / 3.6GHz", ram: "32GB", storage: "1TB NVMe", display: '14.2" 3024x1964' },
    blurb: "Thin-and-light workhorse for people who compile things for a living."
  },
  {
    id: "lp-002",
    name: "Ridgeline 16",
    category: "laptops",
    price: 2399,
    tag: "Creator",
    img: "assets/img/lp-002.svg",
    specs: { cpu: "14-core / 4.2GHz", ram: "64GB", storage: "2TB NVMe", display: '16" 3456x2234' },
    blurb: "Desktop-class rendering power without the desktop."
  },
  {
    id: "lp-003",
    name: "Fieldbook Air",
    category: "laptops",
    price: 1099,
    tag: null,
    img: "assets/img/lp-003.svg",
    specs: { cpu: "8-core / 3.1GHz", ram: "16GB", storage: "512GB NVMe", display: '13.6" 2560x1664' },
    blurb: "Under 2.7lbs. Full day of battery. Fits in the bag you already own."
  },
  {
    id: "lp-004",
    name: "Gridworks G15",
    category: "laptops",
    price: 1649,
    tag: "Gaming",
    img: "assets/img/lp-004.svg",
    specs: { cpu: "16-core / 4.8GHz", ram: "32GB", storage: "1TB NVMe", display: '15.6" 165Hz QHD' },
    blurb: "RTX-class graphics with a chassis that stays quiet under load."
  },
  {
    id: "dt-001",
    name: "Monolith SFF",
    category: "desktops",
    price: 1499,
    tag: null,
    img: "assets/img/dt-001.svg",
    specs: { cpu: "12-core / 5.0GHz", ram: "32GB", storage: "1TB NVMe", gpu: "12GB VRAM" },
    blurb: "Small-form-factor tower that doesn't compromise on airflow."
  },
  {
    id: "dt-002",
    name: "Foundry Workstation",
    category: "desktops",
    price: 3299,
    tag: "Pro",
    img: "assets/img/dt-002.svg",
    specs: { cpu: "24-core / 4.5GHz", ram: "128GB", storage: "4TB NVMe", gpu: "24GB VRAM" },
    blurb: "Built for simulation, rendering, and multi-VM workloads."
  },
  {
    id: "dt-003",
    name: "Basecamp Mini",
    category: "desktops",
    price: 649,
    tag: "Budget",
    img: "assets/img/dt-003.svg",
    specs: { cpu: "6-core / 3.8GHz", ram: "16GB", storage: "512GB NVMe", gpu: "Integrated" },
    blurb: "Everything a desk needs and nothing it doesn't."
  },
  {
    id: "cp-001",
    name: "Trace 2TB NVMe SSD",
    category: "components",
    price: 149,
    tag: null,
    img: "assets/img/cp-001.svg",
    specs: { interface: "PCIe 4.0 x4", read: "7,400 MB/s", write: "6,900 MB/s", warranty: "5yr" },
    blurb: "Drop-in speed upgrade for anything with an M.2 slot."
  },
  {
    id: "cp-002",
    name: "Volt 850W Platinum PSU",
    category: "components",
    price: 179,
    tag: null,
    img: "assets/img/cp-002.svg",
    specs: { efficiency: "94% @ 50% load", modular: "Fully", warranty: "10yr", noise: "18dB" },
    blurb: "Quiet, efficient, and rated for a decade of uptime."
  },
  {
    id: "cp-003",
    name: "Lattice 64GB DDR5 Kit",
    category: "components",
    price: 229,
    tag: null,
    img: "assets/img/cp-003.svg",
    specs: { speed: "6400MT/s", latency: "CL32", modules: "2x32GB", voltage: "1.35V" },
    blurb: "Headroom for the browser tabs you'll never close."
  },
  {
    id: "ac-001",
    name: "Anchor Dock 14-in-1",
    category: "accessories",
    price: 129,
    tag: null,
    img: "assets/img/ac-001.svg",
    specs: { ports: "14", display: "Dual 4K@60Hz", power: "100W passthrough", cable: "0.8m" },
    blurb: "One cable turns any laptop into a full desk setup."
  },
  {
    id: "ac-002",
    name: "Keyplate Mechanical",
    category: "accessories",
    price: 159,
    tag: "Popular",
    img: "assets/img/ac-002.svg",
    specs: { switches: "Hot-swap tactile", layout: "75%", connect: "Wired / BT / 2.4GHz", battery: "4000mAh" },
    blurb: "Built to be opened, tuned, and never replaced."
  },
  {
    id: "ac-003",
    name: "Point Precision Mouse",
    category: "accessories",
    price: 79,
    tag: null,
    img: "assets/img/ac-003.svg",
    specs: { sensor: "26,000 DPI", weight: "58g", battery: "70hr", connect: "Wired / 2.4GHz" },
    blurb: "Featherweight tracking for people who notice the difference."
  }
];
