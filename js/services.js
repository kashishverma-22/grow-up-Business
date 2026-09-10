document.addEventListener("DOMContentLoaded", function () {
  /* =========================================================
     SERVICE DATABASE
  ========================================================= */

  const services = {
    /* =========================================================
       01 BUSINESS CONSULTING
    ========================================================= */

    "business-consulting": {
      number: "01",
      title: "Business Consulting",
      category: "Business Growth",
      icon: "fa-solid fa-chart-line",

      shortDescription:
        "Strategic guidance and practical solutions to help businesses improve operations, identify opportunities and achieve sustainable growth.",

      overviewTitle: "Build A Stronger Business With",
      overviewHighlight: "Smart Strategy.",

      overview: [
        "Our Business Consulting service helps businesses identify challenges, improve their processes and create practical strategies for sustainable growth.",
        "We work with you to understand your business goals, market position and opportunities so you can make better decisions with confidence.",
      ],

      offers: [
        {
          icon: "fa-solid fa-bullseye",
          title: "Business Strategy",
          description:
            "Develop clear strategies aligned with your business goals.",
        },
        {
          icon: "fa-solid fa-magnifying-glass-chart",
          title: "Business Analysis",
          description: "Identify strengths, weaknesses and opportunities.",
        },
        {
          icon: "fa-solid fa-lightbulb",
          title: "Growth Planning",
          description: "Create practical plans for long-term business growth.",
        },
        {
          icon: "fa-solid fa-chart-line",
          title: "Performance Improvement",
          description: "Improve business performance through better processes.",
        },
        {
          icon: "fa-solid fa-users",
          title: "Customer Strategy",
          description:
            "Understand customers and create stronger relationships.",
        },
        {
          icon: "fa-solid fa-compass",
          title: "Business Direction",
          description:
            "Get professional guidance for important business decisions.",
        },
      ],

      process: [
        {
          title: "Understand",
          description: "We understand your business, goals and challenges.",
        },
        {
          title: "Analyze",
          description: "We study your current position and opportunities.",
        },
        {
          title: "Plan",
          description: "We create a practical strategy for your business.",
        },
        {
          title: "Grow",
          description: "We help you implement and improve the strategy.",
        },
      ],

      benefitsTitle: "Why Your Business Needs",

      benefitsDescription:
        "Professional consulting can help you make better decisions, reduce inefficiencies and identify new opportunities for growth.",

      benefits: [
        "Better Business Decisions",
        "Clear Growth Strategy",
        "Improved Operations",
        "New Business Opportunities",
        "Stronger Market Position",
        "Long-Term Growth Planning",
      ],
    },

    /* =========================================================
       02 TELE CALLING
    ========================================================= */

    "tele-calling": {
      number: "02",
      title: "Tele Calling",
      category: "Customer Communication",
      icon: "fa-solid fa-phone-volume",

      shortDescription:
        "Professional telecalling support designed to connect with customers, follow up leads and improve conversions.",

      overviewTitle: "Connect With Customers Through",
      overviewHighlight: "Professional Calling.",

      overview: [
        "Our Tele Calling service helps businesses communicate with potential and existing customers professionally.",
        "From lead follow-ups and customer enquiries to appointment confirmations, our calling support helps you maintain consistent communication.",
      ],

      offers: [
        {
          icon: "fa-solid fa-phone",
          title: "Outbound Calling",
          description: "Professional outbound calls to potential customers.",
        },
        {
          icon: "fa-solid fa-user-check",
          title: "Lead Follow-Up",
          description: "Consistent follow-up to improve lead conversion.",
        },
        {
          icon: "fa-solid fa-calendar-check",
          title: "Appointment Calling",
          description: "Schedule and confirm customer appointments.",
        },
        {
          icon: "fa-solid fa-headset",
          title: "Customer Support",
          description: "Professional communication with existing customers.",
        },
        {
          icon: "fa-solid fa-filter-circle-dollar",
          title: "Lead Qualification",
          description: "Identify and qualify potential customers.",
        },
        {
          icon: "fa-solid fa-comments",
          title: "Customer Communication",
          description: "Maintain professional communication with customers.",
        },
      ],

      process: [
        {
          title: "Understand",
          description:
            "Understand your target audience and calling requirements.",
        },
        {
          title: "Prepare",
          description: "Create calling scripts and communication guidelines.",
        },
        {
          title: "Connect",
          description: "Our team connects with customers professionally.",
        },
        {
          title: "Report",
          description: "Track calls, responses and follow-up requirements.",
        },
      ],

      benefitsTitle: "Improve Your Customer Communication",

      benefitsDescription:
        "Professional calling support helps businesses save time, maintain consistent follow-ups and create more sales opportunities.",

      benefits: [
        "Professional Customer Communication",
        "Better Lead Follow-Up",
        "More Sales Opportunities",
        "Improved Customer Experience",
        "Organized Calling Process",
        "Regular Call Reporting",
      ],
    },

    /* =========================================================
       03 DIGITAL MARKETING
    ========================================================= */

    "digital-marketing": {
      number: "03",
      title: "Digital Marketing",
      category: "Digital Growth",
      icon: "fa-solid fa-bullhorn",

      shortDescription:
        "Result-focused digital marketing strategies to increase visibility, attract customers and build your online presence.",

      overviewTitle: "Grow Your Online Presence With",
      overviewHighlight: "Digital Marketing.",

      overview: [
        "Our Digital Marketing solutions help businesses reach the right audience, increase online visibility and generate new opportunities.",
        "We combine different digital channels with strategic planning to create a stronger and more consistent online presence.",
      ],

      offers: [
        {
          icon: "fa-solid fa-magnifying-glass",
          title: "SEO",
          description:
            "Improve search visibility and reach customers organically.",
        },
        {
          icon: "fa-solid fa-bullhorn",
          title: "Online Advertising",
          description: "Reach targeted audiences through digital advertising.",
        },
        {
          icon: "fa-solid fa-chart-line",
          title: "Performance Marketing",
          description: "Focus marketing activities on measurable results.",
        },
        {
          icon: "fa-solid fa-globe",
          title: "Online Presence",
          description: "Build a professional and consistent digital presence.",
        },
        {
          icon: "fa-solid fa-users",
          title: "Audience Targeting",
          description: "Reach audiences that are relevant to your business.",
        },
        {
          icon: "fa-solid fa-chart-pie",
          title: "Campaign Analytics",
          description: "Monitor campaign performance and improve results.",
        },
      ],

      process: [
        {
          title: "Research",
          description:
            "Understand your industry, competitors and target audience.",
        },
        {
          title: "Strategy",
          description: "Create a customized digital marketing strategy.",
        },
        {
          title: "Execute",
          description: "Launch and manage marketing campaigns.",
        },
        {
          title: "Optimize",
          description: "Analyze results and continuously improve performance.",
        },
      ],

      benefitsTitle: "Build A Stronger Digital Presence",

      benefitsDescription:
        "A strategic digital marketing approach can help your business reach more people, generate leads and build long-term brand visibility.",

      benefits: [
        "Increased Online Visibility",
        "More Website Traffic",
        "Better Lead Generation",
        "Stronger Brand Awareness",
        "Targeted Customer Reach",
        "Measurable Marketing Results",
      ],
    },

    /* =========================================================
       04 SOCIAL MEDIA PLANNING
    ========================================================= */

    "social-media-planning": {
      number: "04",
      title: "Social Media Planning",
      category: "Social Media",
      icon: "fa-brands fa-instagram",

      shortDescription:
        "Strategic social media planning, content ideas and campaigns that help brands connect with their audience.",

      overviewTitle: "Make Your Brand More Powerful With",
      overviewHighlight: "Social Media.",

      overview: [
        "We help businesses plan and manage their social media presence with clear strategies and engaging content ideas.",
        "Our approach focuses on consistency, audience engagement and creating a recognizable brand identity across social platforms.",
      ],

      offers: [
        {
          icon: "fa-solid fa-calendar-days",
          title: "Content Calendar",
          description: "Plan social media content with an organized calendar.",
        },
        {
          icon: "fa-solid fa-pen",
          title: "Content Ideas",
          description: "Create relevant and engaging content ideas.",
        },
        {
          icon: "fa-solid fa-hashtag",
          title: "Hashtag Strategy",
          description: "Use relevant hashtags to improve content discovery.",
        },
        {
          icon: "fa-solid fa-users",
          title: "Audience Engagement",
          description: "Create strategies to improve audience interaction.",
        },
        {
          icon: "fa-solid fa-image",
          title: "Creative Planning",
          description: "Plan visuals and creative social media campaigns.",
        },
        {
          icon: "fa-solid fa-chart-line",
          title: "Social Analytics",
          description: "Track performance and improve social strategies.",
        },
      ],

      process: [
        {
          title: "Research",
          description: "Understand your brand and target audience.",
        },
        {
          title: "Plan",
          description: "Create content themes and publishing schedules.",
        },
        {
          title: "Create",
          description: "Develop content ideas and creative campaigns.",
        },
        {
          title: "Improve",
          description: "Analyze performance and optimize the strategy.",
        },
      ],

      benefitsTitle: "Create A Strong Social Presence",

      benefitsDescription:
        "A planned social media strategy helps your brand remain consistent, relevant and connected with its audience.",

      benefits: [
        "Consistent Social Presence",
        "Better Audience Engagement",
        "Stronger Brand Identity",
        "Organized Content Planning",
        "Improved Content Reach",
        "Better Social Performance",
      ],
    },

    /* =========================================================
       05 DATA ANALYTICS
    ========================================================= */

    "data-analytics": {
      number: "05",
      title: "Data Analytics",
      category: "Business Intelligence",
      icon: "fa-solid fa-chart-pie",

      shortDescription:
        "Turn your business data into useful insights that support smarter decisions and better performance.",

      overviewTitle: "Turn Your Data Into",
      overviewHighlight: "Business Insights.",

      overview: [
        "Our Data Analytics service helps businesses understand their data and use meaningful insights to make better decisions.",
        "We organize, analyze and interpret business information so you can identify trends, opportunities and areas that need improvement.",
      ],

      offers: [
        {
          icon: "fa-solid fa-database",
          title: "Data Organization",
          description: "Organize business data into useful structures.",
        },
        {
          icon: "fa-solid fa-chart-column",
          title: "Data Analysis",
          description: "Analyze information to identify meaningful patterns.",
        },
        {
          icon: "fa-solid fa-chart-line",
          title: "Performance Tracking",
          description: "Monitor important business performance indicators.",
        },
        {
          icon: "fa-solid fa-magnifying-glass-chart",
          title: "Trend Analysis",
          description: "Identify trends and opportunities in your data.",
        },
        {
          icon: "fa-solid fa-table-columns",
          title: "Reports",
          description: "Create easy-to-understand business reports.",
        },
        {
          icon: "fa-solid fa-lightbulb",
          title: "Business Insights",
          description: "Convert data into useful business decisions.",
        },
      ],

      process: [
        {
          title: "Collect",
          description: "Gather relevant business information and data.",
        },
        {
          title: "Clean",
          description: "Organize and prepare data for analysis.",
        },
        {
          title: "Analyze",
          description: "Identify patterns, trends and opportunities.",
        },
        {
          title: "Decide",
          description: "Use insights to support smarter decisions.",
        },
      ],

      benefitsTitle: "Make Better Decisions With Data",

      benefitsDescription:
        "Understanding your business data helps you identify opportunities, reduce inefficiencies and make informed decisions.",

      benefits: [
        "Better Business Decisions",
        "Clear Performance Insights",
        "Trend Identification",
        "Improved Planning",
        "Data-Based Strategy",
        "Performance Monitoring",
      ],
    },

    /* =========================================================
       06 LEADS SERVICES
    ========================================================= */

    "leads-services": {
      number: "06",
      title: "Leads Services",
      category: "Lead Generation",
      icon: "fa-solid fa-user-plus",

      shortDescription:
        "Lead generation solutions designed to help businesses find potential customers and create new sales opportunities.",

      overviewTitle: "Find More Potential Customers Through",
      overviewHighlight: "Lead Generation.",

      overview: [
        "Our Lead Services help businesses identify and reach potential customers who may be interested in their products or services.",
        "We focus on building a consistent flow of opportunities so your sales team can spend more time converting prospects.",
      ],

      offers: [
        {
          icon: "fa-solid fa-users",
          title: "Lead Generation",
          description: "Find potential customers for your business.",
        },
        {
          icon: "fa-solid fa-filter",
          title: "Lead Qualification",
          description: "Identify leads that match your business requirements.",
        },
        {
          icon: "fa-solid fa-bullseye",
          title: "Target Audience",
          description: "Focus on audiences relevant to your business.",
        },
        {
          icon: "fa-solid fa-magnet",
          title: "Lead Campaigns",
          description: "Create campaigns designed to generate enquiries.",
        },
        {
          icon: "fa-solid fa-phone",
          title: "Lead Follow-Up",
          description: "Support consistent communication with prospects.",
        },
        {
          icon: "fa-solid fa-chart-line",
          title: "Lead Tracking",
          description: "Track lead performance and opportunities.",
        },
      ],

      process: [
        {
          title: "Target",
          description: "Define the ideal customer for your business.",
        },
        {
          title: "Generate",
          description: "Create campaigns and strategies to attract leads.",
        },
        {
          title: "Qualify",
          description: "Filter leads according to your requirements.",
        },
        {
          title: "Convert",
          description: "Support your sales process with better opportunities.",
        },
      ],

      benefitsTitle: "Create More Sales Opportunities",

      benefitsDescription:
        "A consistent lead generation strategy can help businesses maintain a healthy pipeline of potential customers.",

      benefits: [
        "More Potential Customers",
        "Consistent Lead Flow",
        "Better Lead Quality",
        "Targeted Customer Reach",
        "Improved Sales Pipeline",
        "More Business Opportunities",
      ],
    },

    /* =========================================================
       07 WEBSITE DESIGNING
    ========================================================= */

    "website-designing": {
      number: "07",
      title: "Website Designing",
      category: "Web Development",
      icon: "fa-solid fa-laptop-code",

      shortDescription:
        "Modern, responsive and user-friendly websites designed to create a strong digital identity for your business.",

      overviewTitle: "Build Your Digital Identity With",
      overviewHighlight: "A Professional Website.",

      overview: [
        "We design modern and responsive websites that help businesses present their products, services and brand professionally online.",
        "Our websites are created with user experience, responsive design, performance and business goals in mind.",
      ],

      offers: [
        {
          icon: "fa-solid fa-palette",
          title: "UI Design",
          description: "Create attractive and professional website interfaces.",
        },
        {
          icon: "fa-solid fa-mobile-screen",
          title: "Responsive Design",
          description: "Websites that work smoothly across devices.",
        },
        {
          icon: "fa-solid fa-code",
          title: "Website Development",
          description: "Develop functional and reliable business websites.",
        },
        {
          icon: "fa-solid fa-gauge-high",
          title: "Performance",
          description: "Build websites with performance and usability in mind.",
        },
        {
          icon: "fa-solid fa-magnifying-glass",
          title: "SEO Friendly",
          description: "Structure websites with search visibility in mind.",
        },
        {
          icon: "fa-solid fa-shield-halved",
          title: "Website Support",
          description: "Ongoing support and improvements for your website.",
        },
      ],

      process: [
        {
          title: "Discuss",
          description: "Understand your business and website requirements.",
        },
        {
          title: "Design",
          description: "Create the visual structure and user experience.",
        },
        {
          title: "Develop",
          description: "Convert the design into a functional website.",
        },
        {
          title: "Launch",
          description: "Test, optimize and launch your website.",
        },
      ],

      benefitsTitle: "Create A Strong Online Identity",

      benefitsDescription:
        "A professional website builds credibility, communicates your services and provides customers with an easy way to connect with your business.",

      benefits: [
        "Professional Brand Image",
        "Mobile Responsive Design",
        "Better Customer Experience",
        "Online Business Presence",
        "Lead Generation Opportunities",
        "Easy Customer Communication",
      ],
    },

    /* =========================================================
       08 CONTENT WRITING
    ========================================================= */

    "content-writing": {
      number: "08",
      title: "Content Writing",
      category: "Creative Content",
      icon: "fa-solid fa-pen-nib",

      shortDescription:
        "Clear, engaging and purposeful content for websites, social media, marketing campaigns and business communication.",

      overviewTitle: "Communicate Your Brand Through",
      overviewHighlight: "Better Content.",

      overview: [
        "Good content helps businesses communicate their ideas, explain their services and connect with their audience.",
        "We create clear and engaging content designed around your brand, audience and marketing objectives.",
      ],

      offers: [
        {
          icon: "fa-solid fa-globe",
          title: "Website Content",
          description: "Professional content for business websites.",
        },
        {
          icon: "fa-solid fa-hashtag",
          title: "Social Media Content",
          description: "Engaging content for social platforms.",
        },
        {
          icon: "fa-solid fa-bullhorn",
          title: "Marketing Content",
          description: "Content designed to support marketing campaigns.",
        },
        {
          icon: "fa-solid fa-file-lines",
          title: "Business Writing",
          description: "Clear content for professional communication.",
        },
        {
          icon: "fa-solid fa-blog",
          title: "Blog Content",
          description: "Informative and useful blog content.",
        },
        {
          icon: "fa-solid fa-pen",
          title: "Brand Messaging",
          description: "Content that communicates your brand clearly.",
        },
      ],

      process: [
        {
          title: "Research",
          description: "Understand your brand, industry and audience.",
        },
        {
          title: "Plan",
          description: "Create content structure and messaging.",
        },
        {
          title: "Write",
          description: "Develop clear and engaging content.",
        },
        {
          title: "Refine",
          description: "Review and optimize the final content.",
        },
      ],

      benefitsTitle: "Communicate With Confidence",

      benefitsDescription:
        "Professional content helps businesses explain their value, connect with customers and maintain a consistent brand voice.",

      benefits: [
        "Clear Brand Communication",
        "Professional Website Content",
        "Better Audience Engagement",
        "Consistent Brand Voice",
        "Marketing Support",
        "Improved Online Presence",
      ],
    },

    /* =========================================================
       09 PHOTOGRAPHY
    ========================================================= */

    photography: {
      number: "09",
      title: "Photography",
      category: "Creative Services",
      icon: "fa-solid fa-camera",

      shortDescription:
        "Professional photography solutions to showcase your products, services, brand and business professionally.",

      overviewTitle: "Showcase Your Business With",
      overviewHighlight: "Professional Photography.",

      overview: [
        "High-quality visuals can make your products and brand more attractive and professional.",
        "Our photography services help businesses create useful visual assets for websites, catalogues, social media and marketing.",
      ],

      offers: [
        {
          icon: "fa-solid fa-box",
          title: "Product Photography",
          description: "Professional images for your products.",
        },
        {
          icon: "fa-solid fa-building",
          title: "Business Photography",
          description: "Showcase your business and workplace professionally.",
        },
        {
          icon: "fa-solid fa-camera-retro",
          title: "Brand Photography",
          description: "Visual content that represents your brand.",
        },
        {
          icon: "fa-solid fa-image",
          title: "Marketing Visuals",
          description: "Create images for promotional campaigns.",
        },
        {
          icon: "fa-brands fa-instagram",
          title: "Social Media Images",
          description: "Professional images for social platforms.",
        },
        {
          icon: "fa-solid fa-folder-open",
          title: "Visual Assets",
          description: "Build a useful library of business images.",
        },
      ],

      process: [
        {
          title: "Plan",
          description: "Understand the purpose and requirements.",
        },
        {
          title: "Prepare",
          description: "Prepare products, locations and concepts.",
        },
        {
          title: "Capture",
          description: "Create professional photographs.",
        },
        {
          title: "Deliver",
          description: "Prepare final images for your business use.",
        },
      ],

      benefitsTitle: "Make Your Brand More Visual",

      benefitsDescription:
        "Professional photography helps your business create stronger first impressions and present products and services attractively.",

      benefits: [
        "Professional Brand Image",
        "Better Product Presentation",
        "High-Quality Visual Content",
        "Social Media Assets",
        "Marketing Materials",
        "Stronger Customer Impression",
      ],
    },

    /* =========================================================
       10 CATALOGUE DESIGNING
    ========================================================= */

    "catalogue-designing": {
      number: "10",
      title: "Catalogue Designing",
      category: "Graphic Design",
      icon: "fa-solid fa-file-image",

      shortDescription:
        "Attractive and professional catalogues that present your products and services in a clear and engaging format.",

      overviewTitle: "Present Your Products Through",
      overviewHighlight: "Professional Catalogues.",

      overview: [
        "A well-designed catalogue helps customers understand your products and services quickly.",
        "We create clean and professional catalogue designs that organize product information, images and pricing in an attractive format.",
      ],

      offers: [
        {
          icon: "fa-solid fa-layer-group",
          title: "Catalogue Layout",
          description: "Create organized and professional catalogue layouts.",
        },
        {
          icon: "fa-solid fa-image",
          title: "Product Presentation",
          description: "Present products with attractive visuals.",
        },
        {
          icon: "fa-solid fa-font",
          title: "Typography",
          description: "Use professional typography for better readability.",
        },
        {
          icon: "fa-solid fa-palette",
          title: "Brand Design",
          description: "Maintain your brand colors and visual identity.",
        },
        {
          icon: "fa-solid fa-file-pdf",
          title: "Digital Catalogue",
          description: "Create catalogues suitable for digital sharing.",
        },
        {
          icon: "fa-solid fa-print",
          title: "Print Ready",
          description: "Prepare professional designs for printing.",
        },
      ],

      process: [
        {
          title: "Collect",
          description: "Collect product details, images and information.",
        },
        {
          title: "Structure",
          description: "Organize products and content logically.",
        },
        {
          title: "Design",
          description: "Create the catalogue visual design.",
        },
        {
          title: "Deliver",
          description: "Prepare the final catalogue for use.",
        },
      ],

      benefitsTitle: "Present Your Products Better",

      benefitsDescription:
        "A professional catalogue makes it easier for customers to understand your offerings and helps your brand look more professional.",

      benefits: [
        "Professional Product Presentation",
        "Better Product Organization",
        "Strong Brand Identity",
        "Easy Customer Reference",
        "Digital Sharing",
        "Print Ready Design",
      ],
    },

    /* =========================================================
       11 ONLINE MARKETPLACE
    ========================================================= */

    "online-marketplace": {
      number: "11",
      title: "Online Marketplace Handling",
      category: "E-Commerce Management",
      icon: "fa-solid fa-store",

      shortDescription:
        "Marketplace management support to help businesses manage products, listings, orders and online sales channels.",

      overviewTitle: "Manage Your Online Sales With",
      overviewHighlight: "Professional Marketplace Support.",

      overview: [
        "Managing online marketplace operations can take significant time. Our support helps businesses organize their products, listings and online sales activities.",
        "We help maintain marketplace information so your products can be presented clearly and professionally.",
      ],

      offers: [
        {
          icon: "fa-solid fa-box-open",
          title: "Product Listing",
          description: "Create and maintain product listings.",
        },
        {
          icon: "fa-solid fa-image",
          title: "Product Content",
          description: "Manage product titles, descriptions and images.",
        },
        {
          icon: "fa-solid fa-tags",
          title: "Catalogue Management",
          description: "Organize products and marketplace catalogues.",
        },
        {
          icon: "fa-solid fa-cart-shopping",
          title: "Order Support",
          description: "Support marketplace order management processes.",
        },
        {
          icon: "fa-solid fa-chart-line",
          title: "Performance Tracking",
          description: "Monitor marketplace performance.",
        },
        {
          icon: "fa-solid fa-store",
          title: "Marketplace Management",
          description: "Maintain your overall online marketplace presence.",
        },
      ],

      process: [
        {
          title: "Setup",
          description: "Understand your marketplace and product requirements.",
        },
        {
          title: "Organize",
          description: "Prepare products, images and listing information.",
        },
        {
          title: "Manage",
          description: "Maintain marketplace listings and information.",
        },
        {
          title: "Improve",
          description: "Monitor performance and identify improvements.",
        },
      ],

      benefitsTitle: "Manage Your Marketplace More Efficiently",

      benefitsDescription:
        "Professional marketplace handling helps businesses maintain organized listings and focus more on sales and customer growth.",

      benefits: [
        "Organized Product Listings",
        "Better Product Presentation",
        "Reduced Management Work",
        "Consistent Marketplace Presence",
        "Improved Product Information",
        "Better Online Sales Support",
      ],
    },

    /* =========================================================
       12 GOVERNMENT TRADE PORTAL
    ========================================================= */

    "government-trade-portal": {
      number: "12",
      title: "Government Trade Portal Handling",
      category: "Business Portal Support",
      icon: "fa-solid fa-building-columns",

      shortDescription:
        "Assistance with online government trade portals and related digital processes for businesses.",

      overviewTitle: "Simplify Your Digital Business Processes With",
      overviewHighlight: "Portal Support.",

      overview: [
        "Online government and trade portals can involve multiple digital processes and documentation requirements.",
        "We provide practical assistance with portal-related business processes so you can manage digital requirements more efficiently.",
      ],

      offers: [
        {
          icon: "fa-solid fa-building-columns",
          title: "Portal Assistance",
          description: "Support with online government and trade portals.",
        },
        {
          icon: "fa-solid fa-file-lines",
          title: "Document Support",
          description:
            "Help organize information required for portal processes.",
        },
        {
          icon: "fa-solid fa-upload",
          title: "Online Submission",
          description: "Assistance with digital submission processes.",
        },
        {
          icon: "fa-solid fa-user-gear",
          title: "Account Support",
          description: "Support with portal account-related processes.",
        },
        {
          icon: "fa-solid fa-list-check",
          title: "Process Guidance",
          description: "Guidance through relevant digital procedures.",
        },
        {
          icon: "fa-solid fa-headset",
          title: "Digital Assistance",
          description: "Practical support for online business processes.",
        },
      ],

      process: [
        {
          title: "Understand",
          description: "Understand the portal requirement and business need.",
        },
        {
          title: "Prepare",
          description: "Organize the required information and documents.",
        },
        {
          title: "Process",
          description: "Assist with the relevant online process.",
        },
        {
          title: "Complete",
          description: "Review the process and complete the required steps.",
        },
      ],

      benefitsTitle: "Simplify Your Online Business Processes",

      benefitsDescription:
        "Professional portal assistance can save time and make complex digital business processes easier to manage.",

      benefits: [
        "Simplified Digital Processes",
        "Better Document Organization",
        "Professional Portal Assistance",
        "Reduced Administrative Work",
        "Process Guidance",
        "Time Saving",
      ],
    },

    /* =========================================================
       13 LOAN SERVICE
    ========================================================= */

    "loan-service": {
      number: "13",
      title: "Loan Service",
      category: "Financial Support",
      icon: "fa-solid fa-sack-dollar",

      shortDescription:
        "Get tailored loan guidance and support to access the right funding options for your business or financial goals.",

      overviewTitle: "Access Growth With",
      overviewHighlight: "Right Loan Guidance.",

      overview: [
        "Our Loan Service helps individuals and businesses understand the right financing options based on their goals, profile and repayment capacity.",
        "We simplify the process by aligning your requirement with suitable loan solutions and giving you practical guidance at each stage.",
      ],

      offers: [
        {
          icon: "fa-solid fa-hand-holding-dollar",
          title: "Loan Guidance",
          description:
            "Understand which loan option fits your requirement best.",
        },
        {
          icon: "fa-solid fa-file-contract",
          title: "Documentation Support",
          description:
            "Prepare the right documents and application information.",
        },
        {
          icon: "fa-solid fa-calculator",
          title: "Eligibility Review",
          description:
            "Check your profile and repayment readiness before applying.",
        },
        {
          icon: "fa-solid fa-building-columns",
          title: "Business Funding",
          description:
            "Explore financing options for business growth and expansion.",
        },
        {
          icon: "fa-solid fa-chart-line",
          title: "Financial Planning",
          description:
            "Align your funding decision with future business plans.",
        },
        {
          icon: "fa-solid fa-check-double",
          title: "Application Support",
          description:
            "Move forward through a clearer, more structured process.",
        },
      ],

      process: [
        {
          title: "Assess",
          description:
            "Understand your requirement, profile and loan objective.",
        },
        {
          title: "Review",
          description:
            "Assess eligibility, documentation and suitable options.",
        },
        {
          title: "Guide",
          description: "Receive practical guidance on the next steps.",
        },
        {
          title: "Support",
          description:
            "Move forward with a more informed and structured application process.",
        },
      ],

      benefitsTitle: "Make Funding Decisions With Confidence",

      benefitsDescription:
        "A well-guided loan process helps you choose the right financial solution and avoid unnecessary delays or confusion.",

      benefits: [
        "Right Loan Match",
        "Better Funding Clarity",
        "Strong Application Planning",
        "Faster Decision Support",
        "Business Growth Readiness",
        "Simplified Process",
      ],
    },

    /* =========================================================
       14 VIRTUAL CFO
    ========================================================= */

    "virtual-cfo": {
      number: "14",
      title: "Virtual CFO",
      category: "Financial Strategy",
      icon: "fa-solid fa-chart-pie",

      shortDescription:
        "Get the financial direction of an experienced CFO without the cost of a full-time hire—built around your business goals and growth stage.",

      overviewTitle: "Make Confident Decisions With",
      overviewHighlight: "Financial Clarity.",

      overview: [
        "Our Virtual CFO service gives founders and growing businesses a clear view of their financial health, cash flow and future requirements.",
        "We turn financial information into practical insights, planning support and regular guidance so you can focus on running and growing your business.",
      ],

      offers: [
        {
          icon: "fa-solid fa-chart-line",
          title: "Financial Planning",
          description: "Create practical budgets, forecasts and growth plans.",
        },
        {
          icon: "fa-solid fa-wallet",
          title: "Cash Flow Management",
          description: "Track cash movement and plan for upcoming needs.",
        },
        {
          icon: "fa-solid fa-file-invoice-dollar",
          title: "Management Reporting",
          description:
            "Receive clear reports that make performance easy to understand.",
        },
        {
          icon: "fa-solid fa-bullseye",
          title: "Profitability Analysis",
          description:
            "Identify where margins can improve and costs can be managed.",
        },
        {
          icon: "fa-solid fa-handshake",
          title: "Fundraising Readiness",
          description:
            "Prepare financial information for lenders and investors.",
        },
        {
          icon: "fa-solid fa-compass",
          title: "Strategic Guidance",
          description:
            "Get a finance-focused perspective for important business decisions.",
        },
      ],

      process: [
        {
          title: "Assess",
          description:
            "Review your business model, numbers and current priorities.",
        },
        {
          title: "Plan",
          description: "Set budgets, targets and a financial roadmap.",
        },
        {
          title: "Monitor",
          description: "Track performance through regular reports and reviews.",
        },
        {
          title: "Guide",
          description: "Use insights to support confident, timely decisions.",
        },
      ],

      benefitsTitle: "Bring Financial Leadership To Your Business",

      benefitsDescription:
        "A Virtual CFO helps you stay prepared, understand your numbers and build a stronger financial foundation for growth.",

      benefits: [
        "Clear Financial Visibility",
        "Better Cash Flow Control",
        "Smarter Growth Decisions",
        "Regular Performance Insights",
        "Cost and Profitability Focus",
        "Flexible Expert Support",
      ],
    },
  };

  /* =========================================================
     GET SERVICE FROM URL
  ========================================================= */

  const urlParams = new URLSearchParams(window.location.search);

  let serviceKey = urlParams.get("service");

  if (!serviceKey || !services[serviceKey]) {
    serviceKey = "business-consulting";
  }

  const service = services[serviceKey];

  /* =========================================================
     SERVICE PRICING
  ========================================================= */

  const websitePricing = document.getElementById("websitePricing");

  if (websitePricing) {
    websitePricing.hidden = serviceKey !== "website-designing";
  }

  const cfoPricing = document.getElementById("cfoPricing");

  if (cfoPricing) {
    cfoPricing.hidden = serviceKey !== "virtual-cfo";
  }

  /* =========================================================
     ELEMENTS
  ========================================================= */

  const heroIcon = document.getElementById("heroIcon");
  const heroBigIcon = document.getElementById("heroBigIcon");
  const heroCategory = document.getElementById("heroCategory");
  const serviceTitle = document.getElementById("serviceTitle");
  const heroDescription = document.getElementById("serviceShortDescription");
  const breadcrumbTitle = document.getElementById("breadcrumbTitle");

  const overviewTitle = document.getElementById("overviewTitle");
  const overviewContent = document.getElementById("overviewContent");
  const overviewIcon = document.getElementById("overviewIcon");
  const overviewNumber = document.getElementById("overviewNumber");
  const overviewCardTitle = document.getElementById("overviewCardTitle");

  const offerGrid = document.getElementById("offerGrid");
  const processGrid = document.getElementById("processGrid");

  const benefitsTitle = document.getElementById("benefitsTitle");
  const benefitsDescription = document.getElementById("benefitsDescription");
  const benefitsList = document.getElementById("benefitsList");

  /* =========================================================
     UPDATE PAGE TITLE
  ========================================================= */

  document.title = `${service.title} | Grow Up With RD`;

  /* =========================================================
     HERO
  ========================================================= */

  if (heroIcon) {
    heroIcon.className = service.icon;
  }

  if (heroBigIcon) {
    heroBigIcon.className = service.icon;
  }

  if (heroCategory) {
    heroCategory.textContent = service.category;
  }

  if (serviceTitle) {
    serviceTitle.textContent = service.title;
  }

  if (heroDescription) {
    heroDescription.textContent = service.shortDescription;
  }

  if (breadcrumbTitle) {
    breadcrumbTitle.textContent = service.title;
  }

  /* =========================================================
     OVERVIEW
  ========================================================= */

  if (overviewTitle) {
    overviewTitle.innerHTML = `
      ${service.overviewTitle}
      <span>${service.overviewHighlight}</span>
    `;
  }

  if (overviewContent) {
    overviewContent.innerHTML = service.overview
      .map(function (paragraph) {
        return `<p>${paragraph}</p>`;
      })
      .join("");
  }

  if (overviewIcon) {
    overviewIcon.className = service.icon;
  }

  if (overviewNumber) {
    overviewNumber.textContent = service.number;
  }

  if (overviewCardTitle) {
    overviewCardTitle.textContent = service.title;
  }

  /* =========================================================
     OFFERS
  ========================================================= */

  if (offerGrid) {
    offerGrid.innerHTML = service.offers
      .map(function (offer) {
        return `
          <article class="offer-card">
            <div class="offer-icon">
              <i class="${offer.icon}"></i>
            </div>

            <h3>${offer.title}</h3>

            <p>${offer.description}</p>
          </article>
        `;
      })
      .join("");
  }

  /* =========================================================
     PROCESS
  ========================================================= */

  if (processGrid) {
    processGrid.innerHTML = service.process
      .map(function (step, index) {
        return `
          <article class="process-card">

            <div class="process-number">
              ${String(index + 1).padStart(2, "0")}
            </div>

            <h3>${step.title}</h3>

            <p>${step.description}</p>

          </article>
        `;
      })
      .join("");
  }

  /* =========================================================
     BENEFITS
  ========================================================= */

  if (benefitsTitle) {
    benefitsTitle.innerHTML = `
      ${service.benefitsTitle}
      <span>For Your Business.</span>
    `;
  }

  if (benefitsDescription) {
    benefitsDescription.textContent = service.benefitsDescription;
  }

  if (benefitsList) {
    benefitsList.innerHTML = service.benefits
      .map(function (benefit) {
        return `
          <div class="benefit-item">

            <i class="fa-solid fa-check"></i>

            <h3>${benefit}</h3>

          </div>
        `;
      })
      .join("");
  }

  /* =========================================================
     MOBILE NAVIGATION
  ========================================================= */

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function (event) {
      event.stopPropagation();

      navMenu.classList.toggle("active");

      const icon = menuToggle.querySelector("i");

      if (!icon) {
        return;
      }

      if (navMenu.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
      } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
      }
    });
  }

  /* =========================================================
     MOBILE DROPDOWN
  ========================================================= */

  const dropdowns = document.querySelectorAll(".dropdown");

  dropdowns.forEach(function (dropdown) {
    const dropdownToggle = dropdown.querySelector(".dropdown-toggle");

    if (!dropdownToggle) {
      return;
    }

    dropdownToggle.addEventListener("click", function (event) {
      if (window.innerWidth <= 992) {
        event.preventDefault();
        event.stopPropagation();

        dropdowns.forEach(function (otherDropdown) {
          if (otherDropdown !== dropdown) {
            otherDropdown.classList.remove("active");
          }
        });

        dropdown.classList.toggle("active");
      }
    });
  });

  /* =========================================================
     CLOSE MOBILE MENU ON LINK CLICK
  ========================================================= */

  const navLinks = document.querySelectorAll(
    ".nav-menu a:not(.dropdown-toggle)",
  );

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 992 && navMenu) {
        navMenu.classList.remove("active");

        dropdowns.forEach(function (dropdown) {
          dropdown.classList.remove("active");
        });

        if (menuToggle) {
          const icon = menuToggle.querySelector("i");

          if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
          }
        }
      }
    });
  });

  /* =========================================================
     CLOSE MOBILE MENU ON OUTSIDE CLICK
  ========================================================= */

  document.addEventListener("click", function (event) {
    if (!navMenu || !menuToggle) {
      return;
    }

    const clickedInsideMenu = navMenu.contains(event.target);

    const clickedToggle = menuToggle.contains(event.target);

    if (
      window.innerWidth <= 992 &&
      navMenu.classList.contains("active") &&
      !clickedInsideMenu &&
      !clickedToggle
    ) {
      navMenu.classList.remove("active");

      dropdowns.forEach(function (dropdown) {
        dropdown.classList.remove("active");
      });

      const icon = menuToggle.querySelector("i");

      if (icon) {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
      }
    }
  });

  /* =========================================================
     RESET MOBILE MENU ON DESKTOP
  ========================================================= */

  window.addEventListener("resize", function () {
    if (window.innerWidth > 992) {
      if (navMenu) {
        navMenu.classList.remove("active");
      }

      dropdowns.forEach(function (dropdown) {
        dropdown.classList.remove("active");
      });

      if (menuToggle) {
        const icon = menuToggle.querySelector("i");

        if (icon) {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-bars");
        }
      }
    }
  });

  /* =========================================================
     FORMSUBMIT EMAIL CONFIGURATION
  ========================================================= */

  const FORMSUBMIT_EMAIL = "growupwithrohitdhiman@gmail.com";

  const serviceForm = document.getElementById("serviceEnquiryForm");

  if (serviceForm) {
    /* =======================================================
       FORMSUBMIT AJAX ENDPOINT

       IMPORTANT:
       AJAX endpoint is used so the FormSubmit page
       does NOT open after submitting.
    ======================================================= */

    const formSubmitURL = `https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`;

    /* =======================================================
       HELPER - SET HIDDEN FIELD
    ======================================================= */

    function setHiddenField(name, value) {
      let input = serviceForm.querySelector(`input[name="${name}"]`);

      if (!input) {
        input = document.createElement("input");

        input.type = "hidden";
        input.name = name;

        serviceForm.appendChild(input);
      }

      input.value = value;
    }

    /* =======================================================
       INITIAL HIDDEN FIELDS
    ======================================================= */

    setHiddenField("_subject", `New Service Enquiry - ${service.title}`);

    setHiddenField("_captcha", "false");

    setHiddenField("_template", "table");

    setHiddenField("service_name", service.title);

    setHiddenField("service_category", service.category);

    setHiddenField("service_number", service.number);

    setHiddenField("page_url", window.location.href);

    setHiddenField("submission_date", new Date().toLocaleString("en-IN"));

    /* =======================================================
       AUTO FILL SERVICE NAME
    ======================================================= */

    const serviceNameInput = document.getElementById("serviceName");

    if (serviceNameInput) {
      serviceNameInput.value = service.title;
    }

    /* =======================================================
       AUTO FILL FORM NAME
    ======================================================= */

    const formNameInput = document.getElementById("formName");

    if (formNameInput) {
      formNameInput.value = "Service Enquiry Form";
    }

    /* =======================================================
       SERVICE DISPLAY
    ======================================================= */

    const serviceDisplay = document.getElementById("serviceDisplay");

    if (serviceDisplay) {
      serviceDisplay.textContent = service.title;
    }

    /* =======================================================
       FORM SUBMIT
    ======================================================= */

    serviceForm.addEventListener("submit", async function (event) {
      /*
          IMPORTANT:
          Prevent normal FormSubmit submission.
          Otherwise FormSubmit's thank-you page will open.
        */

      event.preventDefault();

      /* ===================================================
           FORM ELEMENTS
        =================================================== */

      const userName = document.getElementById("userName");

      const businessName = document.getElementById("businessName");

      const userPhone = document.getElementById("userPhone");

      const userEmail = document.getElementById("userEmail");

      const userMessage = document.getElementById("userMessage");

      /* ===================================================
           VALUES
        =================================================== */

      const nameValue = userName ? userName.value.trim() : "";

      const businessValue = businessName ? businessName.value.trim() : "";

      const phoneValue = userPhone ? userPhone.value.trim() : "";

      const emailValue = userEmail ? userEmail.value.trim() : "";

      const messageValue = userMessage ? userMessage.value.trim() : "";

      /* ===================================================
           NAME VALIDATION
        =================================================== */

      if (nameValue.length < 2) {
        alert("Please enter your full name.");

        if (userName) {
          userName.focus();
        }

        return;
      }

      /* ===================================================
           PHONE VALIDATION
        =================================================== */

      const phonePattern = /^[6-9]\d{9}$/;

      if (!phonePattern.test(phoneValue)) {
        alert("Please enter a valid 10-digit Indian mobile number.");

        if (userPhone) {
          userPhone.focus();
        }

        return;
      }

      /* ===================================================
           EMAIL VALIDATION
        =================================================== */

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(emailValue)) {
        alert("Please enter a valid email address.");

        if (userEmail) {
          userEmail.focus();
        }

        return;
      }

      /* ===================================================
           MESSAGE VALIDATION
        =================================================== */

      if (messageValue.length < 5) {
        alert("Please enter your enquiry.");

        if (userMessage) {
          userMessage.focus();
        }

        return;
      }

      /* ===================================================
           UPDATE FORM DATA
        =================================================== */

      setHiddenField("_subject", `New Service Enquiry - ${service.title}`);

      setHiddenField("service_name", service.title);

      setHiddenField("service_category", service.category);

      setHiddenField("service_number", service.number);

      setHiddenField("page_url", window.location.href);

      setHiddenField("submission_date", new Date().toLocaleString("en-IN"));

      /* ===================================================
           REPLY TO CUSTOMER EMAIL
        =================================================== */

      setHiddenField("_replyto", emailValue);

      /* ===================================================
           BUSINESS NAME
           Make sure it is included even if HTML
           does not have a name attribute.
        =================================================== */

      if (businessName) {
        setHiddenField("business_name", businessValue);
      }

      /* ===================================================
           ENSURE MAIN FORM FIELDS HAVE NAME ATTRIBUTES
        =================================================== */

      if (userName && !userName.name) {
        userName.name = "user_name";
      }

      if (userPhone && !userPhone.name) {
        userPhone.name = "user_phone";
      }

      if (userEmail && !userEmail.name) {
        userEmail.name = "user_email";
      }

      if (userMessage && !userMessage.name) {
        userMessage.name = "message";
      }

      /* ===================================================
           SUBMIT BUTTON
        =================================================== */

      const submitButton = serviceForm.querySelector(
        'button[type="submit"], input[type="submit"]',
      );

      let originalButtonText = "";

      if (submitButton) {
        if (submitButton.tagName === "BUTTON") {
          originalButtonText = submitButton.innerHTML;

          submitButton.innerHTML = `
              <i class="fa-solid fa-spinner fa-spin"></i>
              Sending...
            `;
        } else {
          originalButtonText = submitButton.value;

          submitButton.value = "Sending...";
        }

        submitButton.disabled = true;
      }

      /* ===================================================
           SEND FORM USING AJAX
        =================================================== */

      try {
        const formData = new FormData(serviceForm);

        const response = await fetch(formSubmitURL, {
          method: "POST",

          headers: {
            Accept: "application/json",
          },

          body: formData,
        });

        let result = {};

        try {
          result = await response.json();
        } catch (jsonError) {
          result = {};
        }

        /* ===============================================
             SUCCESS
          =============================================== */

        if (response.ok) {
          alert("Thank you! Your enquiry has been submitted successfully.");

          /* Clear form */

          serviceForm.reset();

          /* Restore service information */

          if (serviceNameInput) {
            serviceNameInput.value = service.title;
          }

          if (formNameInput) {
            formNameInput.value = "Service Enquiry Form";
          }

          if (serviceDisplay) {
            serviceDisplay.textContent = service.title;
          }

          /* Restore hidden fields */

          setHiddenField("_subject", `New Service Enquiry - ${service.title}`);

          setHiddenField("_captcha", "false");

          setHiddenField("_template", "table");

          setHiddenField("service_name", service.title);

          setHiddenField("service_category", service.category);

          setHiddenField("service_number", service.number);

          setHiddenField("page_url", window.location.href);

          setHiddenField("submission_date", new Date().toLocaleString("en-IN"));
        } else {

        /* ===============================================
             ERROR
          =============================================== */
          console.error("FormSubmit Error:", result);

          alert(result.message || "Something went wrong. Please try again.");
        }
      } catch (error) {
        /* ===================================================
           NETWORK ERROR
        =================================================== */

        console.error("FormSubmit Error:", error);

        alert(
          "Unable to send your enquiry. Please check your internet connection and try again.",
        );
      } finally {
        /* ===================================================
           RESTORE BUTTON
        =================================================== */

        if (submitButton) {
          if (submitButton.tagName === "BUTTON") {
            submitButton.innerHTML = originalButtonText;
          } else {
            submitButton.value = originalButtonText;
          }

          submitButton.disabled = false;
        }
      }
    });
  }

  /* =========================================================
     CONSOLE CHECK
  ========================================================= */

  console.log(`Grow Up With RD | Service Loaded: ${service.title}`);
});
