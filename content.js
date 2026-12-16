// ============================================================================
// PORTFOLIO CONTENT CONFIGURATION
// ============================================================================
// HOW TO UPDATE THIS FILE ON GITHUB:
// 1. Click the pencil icon (Edit this file) in the top-right of this file view.
// 2. Add, edit, or remove entries in the sections below (follow the same
//    { ... }, format for each item, keeping quotes and commas intact).
// 3. To link a new downloadable document, first upload it to the `files/`
//    folder ("Add file" -> "Upload files"), then add an entry to `files` below
//    with path: "files/your-filename.pdf".
// 4. Click "Commit changes..." when done. Your site updates automatically!
// ============================================================================

window.PORTFOLIO_DATA = {
  siteConfig: {
    name: "Connor Odenthal",
    headline: "Supply Chain & Operations Management | Logistics & Systems",
    location: "Bloomington, MN",
    bio: "Supply Chain and Operations Management student and logistics specialist focused on warehouse operations, inventory accuracy, process optimization, and practical software tooling."
  },

  experiences: [
    {
      role: "Shipping & Receiving Specialist",
      company: "WirthCo Engineering",
      location: "Edina, MN",
      period: "June 2026 - Present",
      highlights: [
        "Manage inbound receiving, outbound freight coordination, and shipment verification.",
        "Maintain inventory accuracy and streamline warehouse material flow and staging."
      ]
    },
    {
      role: "Operations & Logistics Associate",
      company: "Prior Fulfillment & Warehouse Operations",
      location: "Twin Cities Metro, MN",
      period: "2023 - May 2026",
      highlights: [
        "Executed order picking, packing, cycle counting, and carrier handoffs under daily SLA targets.",
        "Supported continuous improvement initiatives to reduce dock-to-stock turnaround times."
      ]
    }
  ],

  projects: [
    {
      title: "Local Python / Flask / SQLite Personal Finance & Game Tracking Applications",
      category: "Software & Systems",
      description: "Built self-hosted web applications using Python, Flask, and SQLite for personal budgeting, expense categorization, and structured game library/progression tracking with clean local-first data storage."
    },
    {
      title: "Custom Shop & Workstation Furniture Engineering",
      category: "Design & Fabrication",
      description: "Designed and fabricated ergonomic workshop benches and modular workstation furniture, optimizing material yield, structural rigidity, and tool-flow layout."
    },
    {
      title: "Supply Chain Operations Optimization",
      category: "Operations & Analytics",
      description: "Applied inventory control models, reorder point calculations, and warehouse layout analysis to reduce handling bottlenecks and improve fulfillment reliability."
    }
  ],

  education: [
    {
      degree: "B.S. in Supply Chain and Operations Management",
      institution: "Metropolitan State University",
      location: "St. Paul, MN",
      status: "Expected Summer 2027",
      details: "Coursework in logistics systems, procurement, operations strategy, quality management, and quantitative business analysis."
    }
  ],

  files: [
    {
      title: "Files Directory Guide",
      description: "Instructions for uploading resumes, project briefs, and spreadsheets to the files/ folder.",
      path: "files/README.md",
      type: "Markdown"
    }
  ]
};
