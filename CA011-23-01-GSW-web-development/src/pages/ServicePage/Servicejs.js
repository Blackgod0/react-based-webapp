const serviceData = [
  {
    id: 1,
    main_title:"Cloud Computing",
    content:"At Glisten InfoTech, we harness the power of the cloud to help enterprises reimagine their IT landscape, reduce infrastructure costs, and improve agility in an ever-evolving digital world.",
    slug: "cloud-computing",
    title: "Experience agility and innovation with our Cloud Computing services",
    shortDescription: "Accelerating transformation with scalable, secure, and intelligent cloud solutions.",
    paragraphs: [
      "Glisten’s Cloud Computing services are built to empower organizations to innovate faster and operate smarter. From infrastructure modernization to ERP cloud migrations, our cloud strategy is focused on delivering measurable outcomes.",
      "Our team specializes in cloud-first ERP implementations, system upgrades, and data migration strategies across leading platforms like Oracle Fusion Cloud and SAP. We ensure your journey to the cloud is secure, scalable, and aligned with your business vision.",
      "Whether you’re migrating from legacy systems or optimizing your current cloud setup, we deliver a seamless experience—combining technology, industry insights, and execution excellence.",
      "We bring together cloud architecture, ERP integration, and automation to help you unlock performance, ensure compliance, and enhance user experiences—across functions, devices, and geographies."
    ],
    image: require("../../assets/images/cloud_computing.jpg"),
    side_image: require("../../assets/images/cloud_computing.jpg"),
  },
  {
    id: 2,
    slug: "oracle-ebs-fusion",
    main_title:"Oracle EBS and Fusion Cloud",
    content:" At Glisten InfoTech, we enable organizations to unlock the full potential of Oracle EBS and Fusion Cloud with expert-led implementations and continuous support tailored to their business goals.",
    title: "Achieve operational excellence with Oracle ERP services",
    shortDescription: "Seamless implementation and reliable support for your Oracle ERP ecosystem.",
    paragraphs: [
      "Glisten’s Oracle ERP services help organizations modernize, optimize, and transform their enterprise operations. Our certified experts deliver end-to-end implementation and support services for Oracle E-Business Suite (EBS) and Fusion Cloud, ensuring a smooth transition and sustained business value.",
      "Whether you're deploying a new instance, migrating from EBS to Fusion Cloud, or enhancing your current ERP environment, our team combines technical depth with functional expertise to align the solution with your industry-specific needs.",
      "Our services span project planning, configuration, data migration, integration, testing, go-live support, and ongoing managed services.",
      "We also provide custom enhancements and change management to maximize user adoption and ROI."
    ],
    image: require("../../assets/images/Implementation_and_Support.jpg"),
    side_image: require("../../assets/images/Implementation_and_Support.jpg"),
  },
  {
    id: 3,
    main_title:"SAP Implementation and Support",
    content:"At Glisten InfoTech, we empower businesses to transform their operations with robust SAP implementations and proactive support that ensure long-term success and scalability.",
    slug: "sap-implementation",
    title: "Unlock business potential with expert SAP services",
    shortDescription: "Driving enterprise agility through intelligent SAP solutions.",
    paragraphs: [
      "Glisten’s SAP services help enterprises streamline complex processes, improve data visibility, and accelerate digital transformation. We specialize in end-to-end SAP implementation and post-deployment support tailored to your business requirements.",
      "From blueprinting and module configuration to integration, testing, and training, our team ensures a structured, value-driven rollout that aligns with your operational goals.",
      "Whether it’s SAP S/4HANA or legacy SAP ERP, we help you adopt best practices, reduce risks, and improve efficiency.",
      "Our managed support services include performance tuning, issue resolution, upgrades, and continuous optimization to keep your SAP systems running at peak performance."
    ],
    image: require("../../assets/images/SAP_Implementation_and_Support.jpg"),
    side_image: require("../../assets/images/SAP_Implementation_and_Support.jpg"),
  },
  {
    id: 4,
    main_title:"Salesforce Implementation and Support",
    content:"At Glisten InfoTech, we help businesses elevate their customer relationships through strategic Salesforce implementations and continuous support that drive engagement, efficiency, and growth.",
    slug: "salesforce",
    title: "Deliver impact and innovation with Salesforce services",
    shortDescription: "Transform customer experiences with tailored Salesforce solutions.",
    paragraphs: [
      "Our Salesforce services are designed to empower your sales, service, and marketing teams with intelligent CRM capabilities. From greenfield implementations to system enhancements, we provide scalable solutions that align Salesforce with your unique business processes.",
      "We guide you through every step of your Salesforce journey—from requirement gathering and customization to integration, deployment, and post-launch support.",
      "Whether you're adopting Sales Cloud, Service Cloud, Marketing Cloud, or building custom apps on the Salesforce platform, we help you unlock the full potential of your CRM investment.",
      "With a focus on user experience, automation, and data accuracy, Glisten delivers Salesforce solutions that drive meaningful customer interactions and measurable business results."
    ],
    image: require("../../assets/images/sales_force.png"),
    side_image: require("../../assets/images/sales_force.png"),
  },
  {
    id: 5,
    main_title:"ERP Process Re-Engineering",
    content:"At Glisten InfoTech, we help organizations optimize and transform their ERP landscape through intelligent process re-engineering—enabling streamlined operations, improved compliance, and faster decision-making.",
    slug: "erp-reengineering",
    title: "Drive continuous improvement through ERP modernization",
    shortDescription: "Reimagine and realign your ERP for modern business performance.",
    paragraphs: [
      "Our ERP Process Re-Engineering services are focused on helping businesses adapt to change, eliminate inefficiencies, and unlock new levels of performance. Whether you’re planning a full transformation or a targeted redesign, we apply deep industry knowledge and ERP expertise to align your processes with best practices.",
      "Our capabilities extend across legacy ERP systems, modern cloud platforms, and hybrid architectures—ensuring you stay agile, compliant, and future-ready."
    ],
    subSections: [
      {
        subheading: "Upgrade (Operating System, Database, and Application)",
        description: "Ensure your ERP infrastructure stays secure, supported, and high-performing. We handle complex upgrades with minimal downtime and zero data loss."
      },
      {
        subheading: "Fusion Cloud Migration from EBS",
        description: "Our proven migration frameworks ensure smooth transitions from EBS to Fusion Cloud—covering data migration, configuration, user adoption, and change management."
      },
      {
        subheading: "Oracle Business Intelligence – OBIEE",
        description: "We build and support custom dashboards and analytics using OBIEE to drive smarter, faster decision-making."
      },
      {
        subheading: "Oracle Hyperion",
        description: "We help organizations implement and manage Oracle Hyperion for budgeting, forecasting, and financial consolidation."
      },
      {
        subheading: "Data Migrations, Archival & Purge",
        description: "We provide full-lifecycle data services from migrations to archival and intelligent purging to ensure performance and compliance."
      }
    ],
    image: require("../../assets/images/erp.png"),
    side_image: require("../../assets/images/erp.png"),
  },
  {
    id: 6,
    main_title:"Financial Management",
    content:"At Glisten InfoTech, we help organizations build resilient financial systems by aligning ERP capabilities with business goals—delivering transparency, compliance, and strategic control.",
    slug: "financial-management",
    title: "Experience clarity and control with Financial Management services",
    shortDescription: "Streamlining finance operations with ERP-driven precision and insight.",
    paragraphs: [
      "Our financial services cover core areas like accounting, reporting, planning, and integration—powered by platforms like Oracle and Hyperion. From implementing robust forecasting models to integrating ERP with third-party systems and mobile apps, we enable finance teams to make smarter, faster decisions with confidence."
    ],
    image: require("../../assets/images/Financial_Management.jpeg"),
    side_image: require("../../assets/images/Financial_Management.jpeg"),
  },
  {
    id: 7,
    main_title:"Planning (Hyperion)",
    content:"At Glisten InfoTech, we implement Oracle Hyperion to help organizations gain greater control over financial planning, budgeting, and forecasting with accuracy and agility.",
    slug: "hyperion-planning",
    title: "Drive performance with enterprise-grade planning solutions",
    shortDescription: "Enabling agile forecasting and strategic planning with Hyperion solutions.",
    paragraphs: [
      "Our Hyperion Planning services empower finance teams to model complex business scenarios, align financial targets, and streamline planning cycles.",
      "With integrations to EBS, Fusion, and external systems, we deliver a unified platform that drives accountability, visibility, and better decision-making across the enterprise."
    ],
    image: require("../../assets/images/Planning.jpeg"),
    side_image: require("../../assets/images/Planning.jpeg"),
  },
  {
    id: 8,
    main_title:"Integrations with EBS and Fusion",
    content:" At Glisten InfoTech, we specialize in building robust integration frameworks that unify Oracle EBS and Fusion Cloud with third-party systems, mobile applications, and hardware interfaces.",
    slug: "erp-integration",
    title: "Enable connected workflows and real-time data flow",
    shortDescription: "Seamlessly connecting ERP systems with external applications and devices.",
    paragraphs: [
      "Our integration services ensure your ERP communicates effortlessly across platforms—be it CRM tools, IoT devices, payment gateways, or custom mobile apps.",
      "With real-time synchronization, automated data exchange, and secure APIs, we help you eliminate silos, reduce manual errors, and drive operational efficiency."
    ],
    image: require("../../assets/images/Integrations_with_EBS_and_Fusion.jpeg"),
    side_image: require("../../assets/images/Integrations_with_EBS_and_Fusion.jpeg"),
  },
  {
    id: 9,
    main_title:"Applications Development",
    content:" At Glisten InfoTech, we design and develop ERP applications that enhance usability, streamline operations, and deliver the custom functionality your business demands.",
    slug: "custom-enterprise-apps",
    title: "Extend your ERP with powerful, purpose-built applications",
    shortDescription: "Building tailored ERP extensions to meet evolving business needs.",
    paragraphs: [
      "Our development services include scalable customizations that seamlessly integrate with your Oracle ERP landscape. From data capture to automation, we deliver precision-coded solutions that evolve with your business."
    ],
    subSections: [
      {
        subheading: "Forms, Reports, APIs, Workflows",
        description: "We build interactive forms, real-time dashboards, system APIs, and automated workflows to streamline business operations."
      },
      {
        subheading: "Triggers, Customizations",
        description: "We develop custom logic using triggers and extensions tailored to your business rules."
      },
      {
        subheading: "Personalization’s & Extensions",
        description: "We apply non-intrusive personalizations that maintain upgrade safety and user flexibility."
      },
      {
        subheading: "OAF and ADF",
        description: "We use Oracle’s frameworks to build rich, responsive, enterprise-grade applications."
      }
    ],
    image: require("../../assets/images/Applications_Development.png"),
    side_image: require("../../assets/images/Applications_Development.png"),
  }
];

export default serviceData;
