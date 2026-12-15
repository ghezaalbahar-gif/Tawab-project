export const profile = {
    name: 'Ahmad Tawab Faqiri',
    initials: 'AF',
    role: 'Electrical & Electronics Engineer',
    headline: ['Electrical and Electronics Engineer', 'Power Engineer', 'IEEE Power & Energy Society Researcher'],
    location: 'Kabul, Afghanistan',
    photo: '/images/engineering-portrait.jpg',
    bio: [
        "Ahmad Tawab Faqiri is an Electrical and Electronics Engineer specializing in power systems, renewable energy integration, microgrid optimization, and electrical infrastructure development. He holds a Bachelor's degree in Electrical and Electronics Engineering from Kabul University, graduating among the top five students in his class.",
        'His professional experience spans high-voltage substations, transmission and distribution networks, telecommunications power systems, and large-scale renewable energy projects. He has contributed to engineering initiatives involving 5 MW of distributed solar installations across 250 telecommunications sites and wind energy deployment at 35 remote telecommunications sites.',
        "Alongside his engineering career, he is an IEEE member and active researcher, with publications in IEEE Access and Wiley's Engineering Reports. His research and development interests focus on advancing power system reliability, renewable energy technologies, hybrid energy storage, power electronics, and intelligent microgrid solutions to support efficient, resilient, and sustainable electricity infrastructure.",
    ],
    /** Set to '/files/ahmad-tawab-faqiri-cv.pdf' once the CV PDF is added to /public/files. */
    cvFile: null,
};
export const researchInterests = [
    {
        title: 'Power System Research & Development',
        text: 'Engineering research, system analysis, technical assessment, and innovative solutions for improving electrical infrastructure performance and reliability.',
    },
    {
        title: 'Renewable Energy & Microgrid Optimization',
        text: 'Integration and optimization of solar, wind, and hybrid energy systems, with emphasis on energy efficiency, fuel consumption reduction, and carbon emission mitigation.',
    },
    {
        title: 'Power System Monitoring & Digitalization',
        text: 'Development and implementation of remote monitoring, control, and management solutions for power infrastructure, including RMS/NMS platforms and intelligent energy management systems.',
    },
    {
        title: 'Electrical Equipment Engineering & Optimization',
        text: 'Technical evaluation, specification, selection, and configuration of electrical equipment to enhance system efficiency, reliability, and operational performance.',
    },
    {
        title: 'Advanced Energy Storage & Power Electronics',
        text: 'Research and application of battery-supercapacitor hybrid systems, bidirectional converters, energy storage control, and DC bus stabilization.',
    },
    {
        title: 'Power System Stability & Grid Integration',
        text: 'Analysis of voltage and frequency stability, renewable energy interconnection, distributed generation, and the operation of weak and interconnected power networks.',
    },
];
export const impact = [
    { value: '220 kV', label: 'High-Voltage Substations', sub: 'Sheberghan projects' },
    { value: '63 MVA', label: 'Transformer Capacity', sub: 'Sheberghan AIS substation' },
    { value: '148 km', label: 'Distribution Networks', sub: 'Underground cables and overhead lines' },
    { value: '115', label: 'Distribution Assets', sub: 'Transformers and compact substations' },
    { value: '5 MW', label: 'Solar Deployment', sub: '250 AWCC telecommunications sites' },
    { value: '35', label: 'Wind-Powered Sites', sub: 'Remote telecommunications infrastructure' },
    { value: '86.4%', label: 'Transient Decay Reduction', sub: 'Experimental hybrid energy storage research' },
    { value: '364', label: 'Volunteer Hours', sub: 'Technical training and development initiatives' },
];
export const experience = [
    {
        role: 'Power Engineer',
        company: 'Afghan Wireless Communication Company (AWCC)',
        period: 'December 2024 – Present',
        logo: '/images/logos/awcc.png',
        points: [
            'Leading telecom microgrid development and optimization, focusing on renewable energy integration, fuel consumption reduction, and carbon emission mitigation.',
            'Managing and optimizing solar, wind, and hybrid power systems to enhance energy efficiency, operational reliability, and sustainability across telecom sites.',
            'Implementing and managing remote monitoring and control platforms, including Eaton DITPM, Huawei NetEco, KAPLAN RMS, and PMII, for equipment configuration, performance monitoring, and remote operational management.',
            'Conducting power equipment assessment, selection, and optimization under the Power Operations R&D function to improve microgrid performance, system efficiency, and reliability.',
            'Coordinating and consolidating departmental field operations, preparing technical and operational performance reports, and presenting progress, challenges, and recommendations to the Head of Department (HOD) and senior management.',
        ],
    },
    {
        role: 'Senior Electrical Design & Solar Engineer',
        company: 'Shams Ghaznain Construction & Electrical Power Company (SGCC)',
        period: 'March 2024 – December 2024',
        logo: '/images/logos/sgcc.jpg',
        points: [
            'Designed substations, MV/LV distribution networks, and solar PV Plants and Microgrids.',
            'Performed electrical calculations, technical assessments, and engineering reviews.',
            'Supported construction supervision, testing, and commissioning.',
        ],
    },
    {
        role: 'Maintenance Intern',
        company: 'Ariana Afghan Airlines',
        location: 'Kabul, Afghanistan',
        period: 'January 2024 – March 2024',
        logo: '/images/logos/ariana.png',
        points: [
            'Worked in the Maintenance Control Department under the supervision of senior engineers.',
            'Assisted with maintenance coordination, technical documentation, and aircraft maintenance control activities.',
            'Gained practical exposure to aviation maintenance procedures and engineering operations.',
        ],
    },
];
export const skills = [
    {
        title: 'Renewable Energy & Energy Storage',
        items: ['Solar PV Design', 'Wind Energy Systems', 'Hybrid Power Systems', 'BESS', 'Battery Energy Storage', 'LiFePO₄ Batteries', 'Supercapacitors'],
    },
    {
        title: 'Power Systems & Electrical Infrastructure',
        items: [
            'Telecom DC Microgrids (48V)',
            'Rectifier Systems',
            'Inverter/MPPT Systems',
            'Battery System Design',
            'Stabilizers & Transformers',
            'HV/MV/LV Substations',
            'Power Distribution',
            'Protection Systems',
            'Earthing & Grounding',
        ],
    },
    {
        title: 'Electrical Design & Engineering',
        items: ['Electrical System Design', 'Single Line Diagrams', 'Cable Sizing', 'Load Calculations', 'Equipment Selection', 'Technical Specifications'],
    },
    {
        title: 'Testing, Commissioning & Maintenance',
        items: [
            'Electrical Testing',
            'System Commissioning',
            'Troubleshooting',
            'QA/QC',
            'Preventive & Corrective Maintenance',
            'Site Acceptance Testing',
            'Fuel Consumption Reduction',
            'Carbon Emission Mitigation',
        ],
    },
    {
        title: 'Power Monitoring & Data Analysis',
        items: [
            'RMS/NMS',
            'Huawei NetEco',
            'Eaton DITPM',
            'PMII',
            'Kaplan RMS',
            'Power Quality Analysis',
            'Energy Monitoring',
            'Performance Optimization',
            'Root-Cause Analysis',
        ],
    },
];
export const software = {
    advanced: ['AutoCAD', 'ETAP', 'PVsyst', 'PV*SOL', 'DIALux EVO', 'MATLAB/Simulink', 'Proteus', 'Microsoft Office', 'Adobe Creative Suite'],
    intermediate: ['PowerWorld', 'Siemens PSS', 'Python', 'ANSYS HFSS', 'EPLANT'],
};
export const awards = [
    {
        meta: 'Professional Recognition / 2025–2026',
        badge: 'AWARDS',
        title: 'Professional Awards & Recognition',
        text: 'Recognition of professional contributions and engineering performance from AWCC, UNV, Ariana Afghan Airlines, AERO, and SGCC.',
        tags: ['AWCC', 'UNV', 'SGCC', 'Ariana Afghan Airlines', 'AERO', 'Professional Achievement'],
        image: '/images/award-recognition.jpg',
        imageAlt: 'Collage of professional awards and certificates presented to Ahmad Tawab Faqiri',
    },
    {
        meta: 'Professional Membership / 2024–Present',
        badge: 'MEMBERSHIP',
        title: 'IEEE & Power & Energy Society Membership',
        text: 'IEEE member since 2024, with membership in the IEEE Power & Energy Society (PES), supporting professional engagement in electrical engineering and power systems.',
        tags: ['IEEE', 'IEEE PES', 'Electrical Engineering'],
        image: '/images/award-ieee-membership.jpg',
        imageAlt: 'IEEE membership certificate for Ahmad Tawab Faqiri',
    },
    {
        meta: 'English Language Certification / October 2026',
        badge: 'CERTIFICATION',
        title: 'TOEFL iBT – English Language Proficiency',
        text: 'Achieved a TOEFL iBT score of 5.5/6.0, demonstrating English language proficiency across reading, listening, speaking, and writing.',
        tags: ['ETS', 'TOEFL iBT', 'English Proficiency'],
        image: '/images/award-toefl.jpg',
        imageAlt: 'TOEFL iBT Test Taker Score Report for Ahmad Tawab Faqiri showing an overall score of 5.5 of 6',
        imageContain: true,
    },
    {
        meta: 'Technical Training / 2023',
        badge: 'TRAINING',
        title: 'Professional Training & Technical Development',
        text: 'Completed specialized training and workshops in power system protection, electromagnetic simulation, nanotechnology, and engineering management and leadership.',
        tags: ['Protective Relays', 'Magnetic Simulation', 'Nano-Engineering', 'Leadership'],
        image: '/images/award-training.jpg',
        imageAlt: 'Collage of professional training completion certificates awarded to Ahmad Tawab Faqiri',
        imageContain: true,
    },
];
export const volunteering = [
    {
        meta: 'Kabul, Afghanistan / 2026',
        badge: 'TECHNICAL LEADERSHIP',
        title: 'Volunteer Lead & Technical Trainer',
        org: 'Kabul University & Afghan Wireless Communication Company (AWCC)',
        text: 'Co-led an industry-academic capacity-building initiative, coordinating technical workshops and practical engineering training for more than 120 engineering students. Delivered hands-on instruction in power electronics, circuit analysis, hybrid energy systems, and electrical diagnostics.',
        stats: [
            { value: '120+', label: 'Engineering students' },
            { value: '234', label: 'Training hours' },
        ],
        tags: ['Kabul University', 'AWCC', 'Technical Training', 'Capacity Building'],
        image: '/images/volunteer-kabul-leadership.jpg',
        imageAlt: 'Capacity-building workshop and technical training at Kabul University',
    },
    {
        meta: 'Kabul, Afghanistan / 2024',
        badge: 'TECHNICAL EDUCATION',
        title: 'Volunteer Electrical Engineer & Lead Instructor',
        org: 'AERO – Construction Electrical Systems Training Program',
        text: 'Authored the training curriculum Fundamentals of Construction Electrical Systems and Power Tools and delivered practical technical training to more than 200 builders, laborers, and job seekers, strengthening electrical installation skills and workplace safety awareness.',
        stats: [
            { value: '200+', label: 'Trainees' },
            { value: '112', label: 'Training hours' },
        ],
        tags: ['AERO', 'Curriculum Development', 'Electrical Training', 'Workforce Development'],
        image: '/images/volunteer-aero.jpg',
        imageAlt: 'AERO certificate of trust and electrical training session',
        download: { label: 'Download Manual', file: '/files/aero-electrical-training-manual.pdf' },
    },
];
export const goals = [
    {
        title: 'Opening Statement',
        paragraphs: [
            'My long-term ambition is to contribute to the development of a reliable, interconnected, and sustainable electricity infrastructure in Afghanistan through advanced engineering, applied research, and technological innovation.',
        ],
    },
    {
        title: 'Academic and Research Goals',
        paragraphs: [
            "My immediate academic goal is to pursue a Master's degree in Electrical Engineering, specializing in Power System Stability, Renewable Energy Integration, and Advanced Power Electronics. Building on my professional experience in transmission and distribution networks, renewable energy projects, and telecommunications microgrids, I aim to strengthen my expertise in power system modelling, stability analysis, grid-forming converters, distributed generation, and hybrid energy storage.",
            'I intend to develop practical solutions for weak-grid environments, focusing on renewable energy integration, voltage and frequency stability, energy storage, and microgrid optimization to improve the reliability and resilience of electricity networks.',
        ],
    },
    {
        title: 'Professional and Industrial Goals',
        paragraphs: [
            'Professionally, I aim to contribute to power system development through engineering leadership, research and development, and the implementation of innovative energy technologies. I seek to optimize microgrid performance, improve energy efficiency, reduce dependence on diesel generators, and accelerate the transition toward green energy by lowering fuel consumption and carbon emissions.',
            'I also aspire to support engineering capacity development by sharing technical knowledge, mentoring young engineers, and strengthening collaboration between academic institutions and the energy industry.',
        ],
    },
    {
        title: "Long-Term Vision: Contributing to Afghanistan's Energy Independence",
        paragraphs: [
            'Afghanistan has significant solar, wind, and hydropower potential but remains heavily dependent on imported electricity. My long-term vision is to help transform these resources into a reliable domestic energy supply.',
            "I aim to contribute to modernizing transmission and distribution networks, expanding renewable energy generation, integrating energy storage, and developing optimized, intelligent microgrids. Ultimately, I hope to bridge the gap between academic research and practical engineering implementation, supporting Afghanistan's energy independence and a cleaner, more reliable, and sustainable electricity future.",
        ],
    },
];
export const contact = {
    emails: ['tawab.faqiri@ieee.org', 'tawab.faqiri@afghan-wireless.com', 'tawabtawab73@gmail.com'],
    links: [
        {
            label: 'LinkedIn',
            href: 'https://www.linkedin.com/in/ahmad-tawab-faqiri-456425257?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
        },
        { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Ahmad-Tawab-Faqiri' },
        { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=mvmv-OwAAAAJ&hl=en' },
        { label: 'ORCID', value: '0009-0004-0770-6978', href: 'https://orcid.org/0009-0004-0770-6978' },
    ],
};
export const marquee = [
    'AutoCAD',
    'ETAP',
    'PVsyst',
    'PV*SOL',
    'DIALux EVO',
    'MATLAB/Simulink',
    'Proteus',
    'PowerWorld',
    'Siemens PSS',
    'Python',
    'ANSYS HFSS',
    'SolidWorks',
];
export const marquee2 = [
    'Solar PV Design',
    'Wind Energy Systems',
    'Hybrid Power Systems',
    'Battery Energy Storage',
    'Supercapacitors',
    'Telecom DC Microgrids (48V)',
    'HV/MV/LV Substations',
    'Protection Systems',
    'Single Line Diagrams',
    'Power Quality Analysis',
    'QA/QC',
    'System Commissioning',
];
export const nav = [
    { label: 'About', href: '/#about' },
    { label: 'Research', href: '/#research' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Contact', href: '/#contact' },
];
export function requestHref(subject) {
    const recipients = ['tawabtawab73@gmail.com', 'tawab.faqiri@ieee.org'];
    return `mailto:${recipients.join(',')}?subject=${encodeURIComponent(subject)}`;
}
