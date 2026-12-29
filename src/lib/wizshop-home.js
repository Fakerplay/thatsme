import order from '../data/wizshop-home.txt?raw';
export const choices=[
  {
    "name": "Storefront hero",
    "key": "wizshop",
    "caption": "Building a wholesale storefront with AI"
  },
  {
    "name": "ERP sync",
    "key": "wizshop-detail-02",
    "caption": "Syncing price lists from NetSuite"
  },
  {
    "name": "Win-back campaign",
    "key": "wizshop-campaign",
    "caption": "Win-back campaign for inactive retailers"
  },
  {
    "name": "Go live",
    "key": "wizshop-detail-04",
    "caption": "Switching the store from draft to live"
  },
  {
    "name": "Daily store checks",
    "key": "wizshop-checks",
    "caption": "Daily storefront checks"
  },
  {
    "name": "WizAgents email",
    "key": "wizshop-detail-05",
    "caption": "Preparing a spring restock email with WizAgents"
  },
  {
    "name": "The usual way vs WizShop",
    "key": "wizshop-03",
    "caption": "The usual setup compared with WizShop"
  },
  {
    "name": "Integration agent",
    "key": "wizshop-04",
    "caption": "Mapping store data to an ERP"
  },
  {
    "name": "Launch steps",
    "key": "wizshop-05",
    "caption": "Four steps to launch"
  }
];
const titles=order.trim().split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
export const selected=titles.map(title=>choices.find(s=>s.name===title));
if(!selected.length||selected.some(s=>!s)||new Set(titles).size!==titles.length)throw Error('Check the WizShop homepage list for missing, duplicate or unknown slides.');
