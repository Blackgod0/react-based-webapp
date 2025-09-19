const pratice_data = [
    {
      title: "Cloud Computing",
      slug: "cloud-computing",
      description: "We empower organizations to harness the full potential of cloud computing by delivering secure, scalable, and intelligent solutions tailored to their needs. Our services cover the entire cloud lifecycle—from strategy and migration to automation and optimization. With expertise in public, private, and hybrid cloud environments, we ensure agility, reliability, and cost-efficiency. Whether you're modernizing infrastructure or scaling digital services, our solutions help you innovate with confidence. We bring industry best practices, compliance-ready frameworks, and hands-on engineering to build cloud-native architectures that support business growth. Our focus is on transforming legacy systems, improving operational efficiency, and accelerating your journey to a digital-first enterprise.",
      subServices: [
        {
          title: "VM Configuration and Implementation",
          description: "Provision, manage, and optimize virtual machines across private, public, and hybrid cloud environments."
        },
        {
          title: "Backup Solutions",
          description: "Reliable, automated backup strategies to ensure business continuity and data integrity."
        },
        {
          title: "DR Implementation",
          description: "Set up Disaster Recovery strategies for failover, replication, and minimal downtime."
        },
        {
          title: "Cloud Automation",
          description: "Automate server maintenance, monitoring, patching, and scaling tasks to optimize cloud operations."
        },
        {
          title: "Cloud Mail Hosting",
          description: "Configure and maintain secure, enterprise-grade email hosting via Microsoft 365 or GSuite."
        }
      ]
    },
    {
      title: "ERP Implementation and Rollouts",
      slug: "erp-implementation",
      description: "Seamlessly implement, expand, or transform ERP systems for global scale. Our end-to-end ERP services are designed to align technology with your business goals—covering everything from requirement analysis and vendor selection to configuration, deployment, and post-go-live support. We specialize in greenfield implementations, re-implementations, and global rollouts across multiple geographies, languages, and currencies. Our approach ensures minimal disruption, process optimization, and faster ROI. Whether you're adopting SAP, Oracle, or any leading ERP platform, we ensure a smooth, scalable, and future-ready transformation tailored to your industry.",
      subServices: [
        {
          title: "Initial Implementation / Re-Implementation",
          description: "Full-cycle ERP deployment tailored to business objectives, industry standards, and localization needs."
        },
        {
          title: "Global Rollouts",
          description: "Deploy ERP systems across geographies with multilingual, multi-currency configurations."
        },
        {
          title: "Program Management",
          description: "Drive successful ERP programs through robust governance and timelines."
        },
        {
          title: "Change Management",
          description: "Prepare teams for ERP adoption with training and communication."
        },
        {
          title: "Instance Management",
          description: "Manage multiple ERP instances and integration touchpoints effectively."
        }
      ]
    },
    {
      title: "ERP Upgrades",
      slug: "erp-upgrades",
      description: "Future-proof your ERP systems with strategic updates and modernizations that enhance performance, security, and functionality. We help organizations upgrade legacy ERP environments—covering application, database, and operating system layers—while minimizing business disruption. Our upgrade strategies ensure backward compatibility, compliance with evolving regulations, and improved user experience. Whether it's a technical upgrade or a functional enhancement, we assess dependencies, optimize customizations, and deliver seamless transitions. By modernizing your ERP, you unlock better integration, analytics, and scalability to support your evolving business needs.",
      subServices: [
        {
          title: "Assessment",
          description: "Conduct readiness checks and risk planning before ERP upgrades."
        },
        {
          title: "Application Upgrade",
          description: "Migrate to the latest ERP version with compliance and feature alignment."
        },
        {
          title: "Database Upgrade",
          description: "Upgrade ERP databases while preserving data integrity and uptime."
        },
        {
          title: "OS Upgrade",
          description: "Align OS upgrades with ERP platform compatibility."
        }
      ]
    },
    {
      title: "Support Services",
      slug: "support-services",
      description: "Responsive, multi-level technical support tailored to enterprise operations and complex system landscapes. Our team delivers L1, L2, and L3 support across applications, databases, and infrastructure layers to ensure uninterrupted business continuity. From proactive monitoring and issue resolution to performance tuning and bug fixes, we offer round-the-clock assistance aligned with SLAs. We support both on-premise and cloud environments, integrating seamlessly with your internal teams. With streamlined ticketing systems, expert escalation handling, and domain-specific knowledge, we ensure your enterprise systems run smoothly, securely, and efficiently.",
      subServices: [
        {
          title: "L1 / L2 / L3 Support",
          description: "Tiered support for application, database, and OS-related incidents."
        },
        {
          title: "User-Friendly Ticketing System",
          description: "Clean interface to raise, track, and resolve issues effectively."
        },
        {
          title: "Shared Support Services",
          description: "Cost-effective support across multiple clients or business units."
        }
      ]
    },
    {
      title: "Consulting Services",
      slug: "consulting-services",
      description: "Expert-driven insights to elevate performance, streamline operations, and align IT strategy with business goals. Our consulting services span solution architecture, process reengineering, and technology advisory—delivering measurable improvements in efficiency and agility. We help organizations adopt industry best practices, assess digital maturity, and build scalable roadmaps for transformation. Whether you're optimizing existing systems or planning a large-scale ERP implementation, our consultants bring cross-domain expertise and proven frameworks to guide every decision. From gap analysis to KPI-driven outcomes, we act as your strategic partner in innovation and growth.",
      subServices: [
        {
          title: "Solution Consulting",
          description: "Design solutions aligned with strategic goals and IT capacity."
        },
        {
          title: "Industrial Automation",
          description: "Bridge IT and OT with smart automation for industries."
        },
        {
          title: "Business Best Practices / KPI Analysis",
          description: "Benchmark and optimize KPIs using industry data and standards."
        },
        {
          title: "Implementation Audits",
          description: "Evaluate compliance, system integrity, and effectiveness."
        }
      ]
    },
    {
      title: "Technical Services",
      slug: "technical-services",
      description: "Enabling technical excellence through custom development, integration, and platform enhancements tailored to your enterprise ecosystem. Our technical services cover a wide range of ERP customizations, including RICE components, OAF/ADF development, workflows, BI reporting, and FBDI integrations. We specialize in building scalable, maintainable, and performance-optimized solutions that align with your business logic and compliance needs. Whether enhancing user interfaces, automating complex processes, or connecting third-party systems, our team ensures robust, future-ready technical architecture. From design to deployment, we transform technical challenges into strategic advantages.",
      subServices: [
        {
          title: "Business Intelligence (BI)",
          description: "Build analytics dashboards and insights-driven reports."
        },
        {
          title: "RICE Component Development",
          description: "Custom Reports, Interfaces, Conversions, and Extensions for ERP."
        },
        {
          title: "OAF / ADF / Workflows / Forms",
          description: "Enhance ERP UI through Oracle development frameworks."
        },
        {
          title: "FBDI / BI Publisher / OIC Integrations",
          description: "Integrate ERP systems using Fusion middleware and cloud connectors."
        }
      ]
    },
    {
      title: "Database Services",
      slug: "database-services",
      description: "Secure, optimize, and scale enterprise data infrastructure with our comprehensive database services. We specialize in installation, upgrades, performance tuning, high availability setups, and data lifecycle management across platforms like Oracle, MySQL, and PostgreSQL. Our services include backup strategies, archival, disaster recovery implementation, and replication using tools like GoldenGate. With a focus on data integrity, compliance, and business continuity, we ensure your database environment is resilient, scalable, and ready to support mission-critical applications. Whether on-premise or in the cloud, we deliver expert-driven solutions tailored to your enterprise needs.",
      subServices: [
        {
          title: "DB Upgrade & Maintenance",
          description: "Plan and execute safe migrations with minimal downtime."
        },
        {
          title: "Disaster Recovery Setup",
          description: "Ensure uptime with real-time failover and recovery testing."
        },
        {
          title: "Clone / Archive / Purge / Backup",
          description: "Data lifecycle management with optimized retention."
        },
        {
          title: "High Availability & Golden Gate",
          description: "Implement replication and failover with minimal impact."
        },
        {
          title: "Performance Tuning",
          description: "Eliminate bottlenecks for high-performing databases."
        }
      ]
    }
  ]
export default pratice_data;