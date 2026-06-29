export interface Company {
  id: string;
  name: string;
  industry: string;
  website: string;
  location: string;
  size: string;
}

export const demoCompanies: Company[] = [
  {
    id: "comp_apex",
    name: "Apex Properties",
    industry: "Real Estate",
    website: "https://apexproperties.co",
    location: "Mumbai, India",
    size: "50-100 employees"
  },
  {
    id: "comp_bright",
    name: "Brightminds Academy",
    industry: "Education",
    website: "https://brightminds.edu",
    location: "Bangalore, India",
    size: "10-50 employees"
  },
  {
    id: "comp_wander",
    name: "Wanderlust Travels",
    industry: "Travel",
    website: "https://wanderlusttravels.com",
    location: "Delhi, India",
    size: "50-200 employees"
  },
  {
    id: "comp_pixel",
    name: "PixelCraft Agency",
    industry: "Digital Marketing",
    website: "https://pixelcraft.io",
    location: "Pune, India",
    size: "10-25 employees"
  },
  {
    id: "comp_healthedge",
    name: "HealthEdge Diagnostics",
    industry: "Healthcare",
    website: "https://healthedge.care",
    location: "Hyderabad, India",
    size: "100-500 employees"
  },
  {
    id: "comp_vogue",
    name: "Vogue Retail",
    industry: "Retail",
    website: "https://vogueretail.in",
    location: "Chennai, India",
    size: "50-100 employees"
  },
  {
    id: "comp_nova",
    name: "Nova Manufacturing",
    industry: "Manufacturing",
    website: "https://novamanufacturing.com",
    location: "Ahmedabad, India",
    size: "200-1000 employees"
  },
  {
    id: "comp_epic",
    name: "Epic Events",
    industry: "Events",
    website: "https://epicevents.com",
    location: "Gurugram, India",
    size: "25-50 employees"
  }
];
