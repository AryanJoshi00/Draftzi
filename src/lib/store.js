import { daysFromToday } from "./dates";
import { buildDocumentText } from "./documentText";

// All demo data lives in this browser's local storage.
const read = (key) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
};

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false; // storage blocked or full
  }
};

const sampleClients = () => [
    {
      id: 1,
      name: "Aryan & Co.",
      firmName: "Aryan & Co.",
      email: "contact@aryanco.com",
      phone: "+1 (555) 123-4567",
      joinDate: daysFromToday(-54),
      firmAddress: "12, Business Park, Mumbai",
      clientIndustry: "Technology",
      gstNumber: "27AAAAA0000A1Z5",
      notes: "Priority corporate client.",
      pinned: false,
    },
    {
      id: 2,
      name: "Kevin Law Associates",
      firmName: "Kevin Law Associates",
      email: "info@kevinlaw.com",
      phone: "+1 (555) 987-6543",
      joinDate: daysFromToday(-50),
      firmAddress: "21, Central Ave, Bengaluru",
      clientIndustry: "Legal Services",
      gstNumber: "29BBBBB1111B2Z6",
      notes: "Focus: IP and trademarks.",
      pinned: false,
    },
    {
      id: 3,
      name: "Smith & Partners",
      firmName: "Smith & Partners",
      email: "hello@smithpartners.com",
      phone: "+1 (555) 456-7890",
      joinDate: daysFromToday(-46),
      firmAddress: "45, Corporate Park, Delhi",
      clientIndustry: "Manufacturing",
      gstNumber: "07CCCCC2222C3Z7",
      notes: "International contracts.",
      pinned: false,
    },
    {
      id: 4,
      name: "Johnson Legal Group",
      firmName: "Johnson Legal Group",
      email: "contact@johnsonlegal.com",
      phone: "+1 (555) 321-0987",
      joinDate: daysFromToday(-42),
      firmAddress: "88, Lake View, Pune",
      clientIndustry: "Healthcare",
      gstNumber: "27DDDDD3333D4Z8",
      notes: "Family law desk.",
      pinned: false,
    },
    // Additional seeded clients (10 more)
    {
      id: 5,
      name: "BrightFuture LLP",
      firmName: "BrightFuture LLP",
      email: "contact@brightfuture.com",
      phone: "+1 (555) 210-3344",
      joinDate: daysFromToday(-38),
      firmAddress: "77, Tech Park, Hyderabad",
      clientIndustry: "Technology",
      gstNumber: "36EEEEE4444E5Z9",
      notes: "Startup compliance.",
      pinned: false,
    },
    {
      id: 6,
      name: "Urban Realty",
      firmName: "Urban Realty",
      email: "hello@urbanrealty.com",
      phone: "+1 (555) 654-2211",
      joinDate: daysFromToday(-34),
      firmAddress: "9, Market Street, Chennai",
      clientIndustry: "Real Estate",
      gstNumber: "33FFFFF5555F6Z0",
      notes: "Property contracts",
      pinned: false,
    },
    {
      id: 7,
      name: "GreenLeaf Ventures",
      firmName: "GreenLeaf Ventures",
      email: "info@greenleaf.com",
      phone: "+1 (555) 740-9988",
      joinDate: daysFromToday(-30),
      firmAddress: "16, Eco Towers, Jaipur",
      clientIndustry: "Manufacturing",
      gstNumber: "08GGGGG6666G7Z1",
      notes: "Sustainability M&A",
      pinned: false,
    },
    {
      id: 8,
      name: "PrimeTextiles",
      firmName: "PrimeTextiles",
      email: "legal@primetextiles.com",
      phone: "+1 (555) 993-2210",
      joinDate: daysFromToday(-26),
      firmAddress: "2, Industrial Area, Surat",
      clientIndustry: "Manufacturing",
      gstNumber: "24HHHHH7777H8Z2",
      notes: "Labour compliance",
      pinned: false,
    },
    {
      id: 9,
      name: "BlueOcean Shipping",
      firmName: "BlueOcean Shipping",
      email: "contact@blueocean.com",
      phone: "+1 (555) 112-3344",
      joinDate: daysFromToday(-22),
      firmAddress: "Dockyard Road, Kochi",
      clientIndustry: "Manufacturing",
      gstNumber: "32IIIII8888I9Z3",
      notes: "Admiralty matters",
      pinned: false,
    },
    {
      id: 10,
      name: "Zen Health Pvt Ltd",
      firmName: "Zen Health Pvt Ltd",
      email: "legal@zenhealth.com",
      phone: "+1 (555) 554-8899",
      joinDate: daysFromToday(-18),
      firmAddress: "Wellness Park, Ahmedabad",
      clientIndustry: "Healthcare",
      gstNumber: "24JJJJJ9999J1Z4",
      notes: "Healthcare compliance",
      pinned: false,
    },
    {
      id: 11,
      name: "Nimbus Tech",
      firmName: "Nimbus Tech",
      email: "counsel@nimbustech.io",
      phone: "+1 (555) 775-6600",
      joinDate: daysFromToday(-14),
      firmAddress: "Cloud Hub, Gurugram",
      clientIndustry: "Technology",
      gstNumber: "06KKKKK0000K2Z5",
      notes: "SaaS contracts",
      pinned: false,
    },
    {
      id: 12,
      name: "Aurora Foods",
      firmName: "Aurora Foods",
      email: "legal@aurorafoods.co",
      phone: "+1 (555) 442-8822",
      joinDate: daysFromToday(-10),
      firmAddress: "Food Park, Indore",
      clientIndustry: "Manufacturing",
      gstNumber: "23LLLLL1111L3Z6",
      notes: "FSSAI & labeling",
      pinned: false,
    },
    {
      id: 13,
      name: "Velocity Motors",
      firmName: "Velocity Motors",
      email: "law@velocitymotors.com",
      phone: "+1 (555) 909-1010",
      joinDate: daysFromToday(-6),
      firmAddress: "Auto Zone, Nashik",
      clientIndustry: "Manufacturing",
      gstNumber: "27MMMMM2222M4Z7",
      notes: "Vendor agreements",
      pinned: false,
    },
    {
      id: 14,
      name: "Crest Finance",
      firmName: "Crest Finance",
      email: "gc@crestfinance.in",
      phone: "+1 (555) 300-7700",
      joinDate: daysFromToday(-2),
      firmAddress: "IFSC Complex, GIFT City",
      clientIndustry: "Others",
      gstNumber: "24NNNNN3333N5Z8",
      notes: "NBFC compliance",
      pinned: false,
    },
];

const sampleDocument = (id, title, client, daysAgo, status, answers) => ({
  id,
  title,
  client,
  createdDate: daysFromToday(-daysAgo),
  lastModified: daysFromToday(-daysAgo),
  status,
  content: buildDocumentText(title, answers),
});

const sampleDocuments = () => [
  sampleDocument(3, "NDA", "Nimbus Tech", 4, "In Review", [
    { id: 1, answer: "Nimbus Tech" },
    { id: 2, answer: "Cloud Hub, Gurugram" },
    { id: 3, answer: daysFromToday(-4) },
    { id: 4, answer: "Crest Finance" },
    { id: 5, answer: "IFSC Complex, GIFT City" },
    { id: 6, answer: "product roadmap and customer data" },
    { id: 7, answer: "3" },
  ]),
  sampleDocument(2, "Rent Agreement", "Urban Realty", 19, "Approved", [
    { id: 1, answer: "Urban Realty" },
    { id: 2, answer: "9, Market Street, Chennai" },
    { id: 3, answer: daysFromToday(-19) },
    { id: 4, answer: "14, Lake View Road, Chennai" },
    { id: 5, question: "Monthly Rent Amount?", answer: "50000" },
    { id: 6, question: "Security Deposit Amount?", answer: "100000" },
    { id: 7, answer: daysFromToday(-15) },
    { id: 8, answer: daysFromToday(315) },
    { id: 9, answer: "Sample Landlord" },
    { id: 11, answer: "Office" },
    { id: 12, answer: "Semi-Furnished" },
    { id: 10, answer: "+91 98765 43210" },
    { id: 13, question: "Maintenance Charges?", answer: "4000" },
    { id: 14, answer: "30" },
    { id: 15, answer: "No structural changes without written consent." },
  ]),
  sampleDocument(1, "NDA", "Zen Health Pvt Ltd", 37, "Approved", [
    { id: 1, answer: "Zen Health Pvt Ltd" },
    { id: 2, answer: "Wellness Park, Ahmedabad" },
    { id: 3, answer: daysFromToday(-37) },
    { id: 4, answer: "BlueOcean Shipping" },
    { id: 5, answer: "Dockyard Road, Kochi" },
    { id: 6, answer: "supplier pricing" },
    { id: 7, answer: "5" },
  ]),
];

const sampleDeadlines = () => [
  { id: 1, client: "Crest Finance", type: "Compliance", date: daysFromToday(1), priority: "high", description: "ROC filing" },
  { id: 2, client: "Nimbus Tech", type: "Contract", date: daysFromToday(3), priority: "low", description: "NDA renewals" },
  { id: 3, client: "Urban Realty", type: "Tax", date: daysFromToday(6), priority: "medium", description: "Advance tax" },
  { id: 4, client: "Zen Health Pvt Ltd", type: "Policy", date: daysFromToday(14), priority: "high", description: "Privacy update" },
];

// Samples are only used until something has been saved; an emptied list stays empty.
export const loadClients = () => read("clientsData") ?? sampleClients();
export const saveClients = (clients) => write("clientsData", clients);
export const loadDocuments = () => read("generatedDocuments") ?? sampleDocuments();
export const saveDocuments = (documents) => write("generatedDocuments", documents);
export const loadDeadlines = () => read("deadlinesData") ?? sampleDeadlines();
export const saveDeadlines = (deadlines) => write("deadlinesData", deadlines);

export const countDocuments = (client, documents) =>
  documents.filter((d) => (d.clientId != null ? d.clientId === client.id : d.client === client.name)).length;

export const loadProfile = () => {
  try {
    return JSON.parse(localStorage.getItem("userProfile")) || null;
  } catch {
    return null;
  }
};
export const saveProfile = (profile) => {
  try { localStorage.setItem("userProfile", JSON.stringify(profile)); } catch { /* storage blocked */ }
};
export const clearProfile = () => {
  try { localStorage.removeItem("userProfile"); } catch { /* storage blocked */ }
};
