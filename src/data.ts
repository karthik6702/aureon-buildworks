import { Project, Service, TeamMember, TimelineEvent, JobOpening, TestimonialItem, FAQItem, GalleryItem } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'residential',
    title: 'Residential Construction',
    description: 'Bespoke architectural estates and luxury multi-family residences crafted with uncompromising standards.',
    longDescription: 'Aureon BuildWorks delivers ultra-luxury residential properties that merge iconic design with state-of-the-art structural engineering. From sprawling coastal villas to high-rise penthouse residences, we supervise every facet of the design-build spectrum. We partner with leading international architects to turn visionary drafts into enduring estates of the highest caliber.',
    icon: 'Home',
    benefits: [
      'Custom bespoke architectural engineering tailored to micro-climatic settings',
      'Integration of high-end, premium sustainability standards (LEED Gold/Platinum certifiable)',
      'Smart home automation and advanced geothermal climate system integration',
      'Uncompromising quality control and sourcing of premium rare marble, steel, and timber'
    ],
    process: [
      'Client Briefing & Spatial Planning (Weeks 1-4)',
      'Architectural Modeling & High-Definition 3D Rendering (Weeks 5-12)',
      'Structural Engineering, Permitting & Local Compliance Approval (Weeks 13-18)',
      'Substructure Excavation & Reinforced Concrete Foundation Construction (Weeks 19-24)',
      'Superstructure Framing, Smart Utility Conduiting, and External Envelope (Weeks 25-45)',
      'Premium Interior Fit-outs, Hand-Selected Finishes & Acoustic Buffering (Weeks 46-60)',
      'Final Structural Inspection, Air Quality Sealing & Handover (Weeks 61-64)'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'commercial',
    title: 'Commercial Construction',
    description: 'Iconic skyscrapers, high-end corporate headquarters, and state-of-the-art commercial hubs.',
    longDescription: 'Our commercial division shapes urban horizons. We build commercial structures engineered for peak functional efficiency, safety, and modern spatial versatility. Operating with strict adherence to critical paths, tight timelines, and international commercial building codes, we manage scale without sacrificing elegance.',
    icon: 'Building2',
    benefits: [
      'Innovative steel-reinforced column designs for maximum open-plan floorplates',
      'High-performance energy-saving double-glazed low-E glass envelope systems',
      'Strict critical-path scheduling ensuring guaranteed delivery dates and budget bounds',
      'Full compliance with safety, environmental standards and local structural codes'
    ],
    process: [
      'Feasibility Study, Zoning Analysis & Spatial Planning (Weeks 1-6)',
      'Structural Steel and Post-Tensioned Concrete Engineering Design (Weeks 7-16)',
      'Excavation, Deep Piling Foundations, and Retaining Wall Systems (Weeks 17-26)',
      'Core & Superstructure Concrete Framing and Structural Steel Trusses (Weeks 27-56)',
      'Curtain Wall System Installation and Exterior Thermal Enveloping (Weeks 57-72)',
      'Commercial MEP Systems, Elevators, Fire Suppression & Telecoms (Weeks 73-90)',
      'Tenant Fit-outs, Facility Commissioning, and Occupancy Permitting (Weeks 91-104)'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'industrial',
    title: 'Industrial Construction',
    description: 'Heavy industrial facilities, state-of-the-art distribution warehouses, and advanced manufacturing plants.',
    longDescription: 'Industrial engineering demands absolute accuracy and structural durability. Aureon BuildWorks specializes in creating robust, heavy-duty industrial facilities featuring specialized concrete slab ratings, high-strength structural framing, complex MEP distribution channels, and advanced security containment systems.',
    icon: 'Factory',
    benefits: [
      'Super-flat floor slabs designed for heavy-equipment robotics and distribution',
      'High-clearance portal frame steel spans for streamlined assembly layouts',
      'Specialized engineering for hazardous material storage and custom acoustic insulation',
      'Advanced central high-voltage sub-stations and optimized heavy drainage systems'
    ],
    process: [
      'Technical Process Flow, Layout Planning & Load Analysis (Weeks 1-8)',
      'Advanced Geotechnical Mapping, Earth-stabilization & Heavy Piling (Weeks 9-14)',
      'Precision Base Foundation pouring with specialized concrete curing agents (Weeks 15-20)',
      'Erection of High-Strength Portal Frame Structural Steel Spans (Weeks 21-32)',
      'Heavy-duty Utility Routing, High-Voltage Lines & Crane Rail Alignment (Weeks 33-44)',
      'Industrial Envelope Cladding, Environmental Venting & Safety Systems (Weeks 45-54)',
      'Rigorous Stress Testing, Vibration Isolation Analysis & Commissioning (Weeks 55-60)'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'architecture',
    title: 'Architecture & Engineering',
    description: 'Forward-looking design ideas balanced with hyper-precise mathematical engineering and modeling.',
    longDescription: 'We merge form and physics. Our architecture and engineering experts offer fully integrated structural, mechanical, and civil engineering consulting. By utilizing advanced BIM (Building Information Modeling) technologies, we eliminate structural discrepancies in the virtual workspace before they ever reach the physical job site.',
    icon: 'Compass',
    benefits: [
      'Full multi-disciplinary BIM spatial clash-detection modeling',
      'Advanced virtual reality walkthroughs during preliminary design review',
      'Seismic-resistant, aerodynamic structural modeling in simulated testing fields',
      'Custom structural calculations supporting unique architectural cantilevers'
    ],
    process: [
      'Conceptual Ideation, Massing Studies & Form Layouts (Weeks 1-4)',
      'Detailed Architectural Schematic Drafts & Interior Spatial Matrix (Weeks 5-8)',
      'BIM Integration, MEP Clash Detection & Structural Optimization (Weeks 9-14)',
      'Material Specification Matrix, Acoustical Simulations & Wind Engineering (Weeks 15-18)',
      'Engineering Calculations Certification & Complete Permit Submission Dossier (Weeks 19-22)'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'interior-design',
    title: 'Interior Fit-outs & Design',
    description: 'Custom luxury millwork, fine natural stone elements, and breathtaking space-defining layouts.',
    longDescription: 'The soul of a landmark exists within its walls. Our interior artisans handle high-end commercial tenant fit-outs and luxury residential interiors. Combining custom millwork, curated lighting dynamics, acoustic baffle designs, and rare materials, we curate environments that inspire productivity and luxury living.',
    icon: 'Palette',
    benefits: [
      'Exclusive access to rare international stone quarries and bespoke wood mills',
      'Custom acoustic damping calculations for private executive suites and home theaters',
      'Custom fixtures, bespoke cabinetry, and luxury hidden-recess LED lighting schemes',
      'Seamless architectural integration where structural lines cleanly interface with millwork'
    ],
    process: [
      'Interior Moodboard Development, Lighting Plan and Material Sourcing (Weeks 1-4)',
      'Detailed Joinery Workshop Drawings and Material Sample Reviews (Weeks 5-8)',
      'Sub-wall Framing, Thermal/Acoustic insulation, and Conduit Placement (Weeks 9-12)',
      'Drywalling, Custom Suspended Ceilings, and Wet Area Water-proofing (Weeks 13-16)',
      'Stone Cladding, Marble Bookmatching, Custom Wood Veneers (Weeks 17-22)',
      'Fixture Installation, Curated Lighting Commissioning, Polish & Handover (Weeks 23-26)'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'renovation',
    title: 'Heritage Renovation & Retrofits',
    description: 'Historical restoration of classical buildings combined with modern structural seismic retrofitting.',
    longDescription: 'Breathing renewed life into classical frameworks requires specialized sensitivity and deep materials expertise. We preserve original artistic masonry and classical timberwork, while seamlessly injecting modern HVAC systems, high-speed wiring, and core seismic reinforcement to exceed contemporary safety demands.',
    icon: 'Hammer',
    benefits: [
      'Expert preservation of historical facades and decorative heritage elements',
      'Carbon-fiber composite retrofitting for high-performance earthquake safety',
      'Stealth integration of modern high-efficiency services behind antique finishes',
      'Eco-restoration materials preventing historical timber decay and stone weathering'
    ],
    process: [
      'Heritage Impact Assessment, Material Decay Analysis & Core Drilling (Weeks 1-6)',
      'Seismic Retrofit Computations and Facade Preservation Engineering Plan (Weeks 7-12)',
      'Shoring, Structural Bracing & Structural Facade Stabilization (Weeks 13-18)',
      'Carbon-fiber Layering, Foundation Underpinning & Crack Epoxies (Weeks 19-32)',
      'Stealth Utility Coring, HVAC Duct Channelling & Eco-insulation (Weeks 33-46)',
      'Heritage Stonemasonry Restoration, Timber Revitalisation & Patina Matching (Weeks 47-58)'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80'
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'lumina-tower',
    name: 'Lumina Corporate Tower',
    tagline: 'A sustainable architectural beacon redefine urban commercial space.',
    category: 'commercial',
    location: 'Metropolitan Financial District',
    year: 2025,
    size: '45,000 sq m',
    status: 'Completed',
    description: 'Lumina Corporate Tower is an award-winning commercial headquarters built with a high-performance double-glazed glass facade and post-tensioned structural slabs, optimizing column-free layouts and capturing breathtaking skyline perspectives. Sited on a premium corner of the central financial core, the building serves as a structural blueprint for smart green office ecosystems worldwide.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    challenge: 'The central city core lot sat directly over major active underground subway tunnels, constraining structural loads and excavation depth while imposing rigorous acoustic and vibration damping guidelines.',
    solution: 'We engineered a highly integrated deep piling configuration coupled with massive neoprene sound-isolation pads directly underneath the structural foundation. This safely decoupled the high-rise column system from metropolitan tremors.',
    materials: ['Sika-grade self-healing smart concrete', 'Low-E Double-Glazed insulated structural glass panels', 'Eco-certified recycled high-strength post-tensioned steel'],
    specifications: [
      { label: 'Structural Type', value: 'High-rise steel & post-tensioned concrete core' },
      { label: 'Sustainability Rating', value: 'LEED Platinum Certified' },
      { label: 'Total Height', value: '185 Meters (42 Stories)' },
      { label: 'Floors', value: '42 Above Ground, 4 Sub-basement levels' }
    ],
    timeline: [
      { phase: 'Subway Isolation Foundation & Piling', duration: '6 Months', status: 'Completed' },
      { phase: 'Superstructure Core Structural Casting', duration: '12 Months', status: 'Completed' },
      { phase: 'High-Performance Curtain Wall Envelopment', duration: '5 Months', status: 'Completed' },
      { phase: 'Commercial MEP & Smart Building Integration', duration: '6 Months', status: 'Completed' }
    ],
    testimonial: {
      author: 'Marcus Vance',
      role: 'Chief Infrastructure Officer, Lumina Holdings',
      quote: "Aureon BuildWorks orchestrated a masterclass in urban commercial construction. Despite the extreme subterranean subway constraints, they delivered this commercial landmark three weeks ahead of schedule, with flawless execution on safety parameters."
    }
  },
  {
    id: 'vienna-estate',
    name: 'The Vienna Luxury Estate',
    tagline: 'An ultra-luxurious hillside sanctuary engineered for immersive living.',
    category: 'luxury-villas',
    location: 'Hillcrest Heights Overlook',
    year: 2024,
    size: '1,450 sq m',
    status: 'Completed',
    description: 'This ultra-exclusive architectural residential villa is sculpted into the steep cliffs of Hillcrest, showing clean structural lines, beautiful floating concrete cantilevers, a massive pool cantilevered over the natural canopy, and glass panoramic walls that disappear into limestone channels with a simple touch.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    challenge: 'A steep 45-degree granite rock slope meant the structure needed to float elegantly while possessing maximum seismic resilience against fault line shifting.',
    solution: 'Our engineering crew core-drilled 32 structural micro-piles directly into the bedrock, tying the monolithic cast concrete base using solid steel rock anchors and tension brackets, supporting a 6-meter architectural overhang.',
    materials: ['Imported Turkish Travertine Limestone', 'Anti-corrosive marine-grade structural structural steel', 'Frameless structural glass with specialized thermal insulation'],
    specifications: [
      { label: 'Structure Type', value: 'Bedrock-anchored monolithic concrete cantilever' },
      { label: 'Smart Tech', value: 'Control4 integrated home system' },
      { label: 'Bedrooms / Baths', value: '6 En-suite Bedrooms, 8 Bathrooms' },
      { label: 'Key Features', value: '18m Cantilevered infinity pool, Private underground winery' }
    ],
    timeline: [
      { phase: 'Rock Core Drilling & Micro-pile Anchoring', duration: '4 Months', status: 'Completed' },
      { phase: 'Cast-in-place Concrete Core & Overhangs', duration: '6 Months', status: 'Completed' },
      { phase: 'Frameless Glazing & Exterior Thermal Siding', duration: '3 Months', status: 'Completed' },
      { phase: 'Luxury Travertine Cladding & Fine Millwork', duration: '5 Months', status: 'Completed' }
    ],
    testimonial: {
      author: 'Evelyn & Robert Stern',
      role: 'Owners, The Vienna Estate',
      quote: "We wanted an estate that felt integrated into the hillside, floating above the trees. Aureon BuildWorks realized this dream. Their structural engineers worked alongside our Italian architects with a degree of care and precision that borders on high art."
    }
  },
  {
    id: 'aurora-nexus',
    name: 'Aurora Aerospace Hub',
    tagline: 'A massive high-clearance manufacturing and industrial assembly plant.',
    category: 'industrial',
    location: 'Northshore Advanced Industrial Zone',
    year: 2026,
    size: '110,000 sq m',
    status: 'Ongoing',
    description: 'The Aurora Aerospace Hub is a massive industrial hangar and manufacturing facility engineered to support advanced robotics and high-precision assembly. Featuring super-flat floor slabs and colossal heavy structural steel portal frames, this space offers unmatched load-bearing capacity and spatial flexibility.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80',
    challenge: 'The aerospace machinery demands a completely flat floor with zero structural slab deflections exceeding 1mm across any 10-meter span to keep assembly laser lines straight.',
    solution: 'We executed a continuous concrete laser screed pour utilizing specialized heavy aggregates and chemical shrinkage controllers, accompanied by real-time laser elevation tracking for absolute flatness.',
    materials: ['Super-flat high-density fiber-reinforced concrete', 'Pre-engineered massive span steel arches', 'Advanced multi-zone exhaust systems'],
    specifications: [
      { label: 'Industrial Slab Rating', value: 'TR34 FM1 Category (Highest Flatness Grade)' },
      { label: 'Clear Ceiling Span', value: '24 Meters vertical clearance, 80 Meters column-free span' },
      { label: 'Hangar Door Width', value: '65 Meters horizontal opening' },
      { label: 'Power Supply', value: 'Dedicated 12MW dual-feed industrial substation' }
    ],
    timeline: [
      { phase: 'Geotechnical Soil Stabilization & Excavation', duration: '5 Months', status: 'Completed' },
      { phase: 'TR34 FM1 Super-flat Concrete Slab Pouring', duration: '4 Months', status: 'Completed' },
      { phase: 'Erection of High-Strength Structural Arches', duration: '6 Months', status: 'Completed' },
      { phase: 'Roofing Systems and Smart High-Voltage MEP', duration: '6 Months', status: 'Ongoing' }
    ],
    testimonial: {
      author: 'Dr. Alistair Chen',
      role: 'VP of Manufacturing, Aurora Aviation',
      quote: "Slab deflection is the bane of laser assembly calibration. Aureon BuildWorks understood this completely. They delivered a floor that exceeded our precision standards, creating a seamless foundation for our spacecraft robotics."
    }
  },
  {
    id: 'marina-causeway',
    name: 'Marina Transit Infrastructure',
    tagline: 'A critical marine passage and complex bridge engineering project.',
    category: 'infrastructure',
    location: 'Coastal Delta Estuary',
    year: 2023,
    size: '4.2 km length',
    status: 'Completed',
    description: 'The Marina Transit Causeway is a monumental civil infrastructure bridge project that bridges the delta channel. Designed to withstand corrosive saltwater, heavy gale wind currents, and regional seismic activities, the bridge incorporates state-of-the-art diagnostic sensors within its concrete core.',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80',
    challenge: 'The estuary presents unpredictable, highly corrosive coastal environments, extreme tidal ranges, and soft muddy silt bedrock layers.',
    solution: 'Our civil engineering team utilized marine-grade silica concrete and epoxy-coated steel bars, driving specialized pre-stressed concrete piles 65 meters below the mud-line to anchor directly into hard slate layers.',
    materials: ['Anti-corrosive marine-grade silica concrete', 'High-strength structural carbon fiber tension cables', 'Real-time structural fiber-optic telemetry sensors'],
    specifications: [
      { label: 'Bridge Classification', value: 'Cable-stayed structural marine bridge' },
      { label: 'Designed Lifespan', value: '120 Years without core structural repairs' },
      { label: 'Seismic Rating', value: 'Designed to absorb magnitude 8.5 earth tremors' },
      { label: 'Telemetry', value: '1,200 Embedded real-time strain-gauge sensors' }
    ],
    timeline: [
      { phase: 'Deep Underwater Silt Core Drilling', duration: '8 Months', status: 'Completed' },
      { phase: 'Pillar Construction & Concrete Pier Casting', duration: '10 Months', status: 'Completed' },
      { phase: 'Cable-stayed Cantilever Section Erection', duration: '12 Months', status: 'Completed' },
      { phase: 'Asphalt paving, Telemetry & Load Validation', duration: '4 Months', status: 'Completed' }
    ],
    testimonial: {
      author: 'Hon. Diane Ridley',
      role: 'Director of Transport Infrastructure, Regional Authority',
      quote: "Building in a saline estuary is a battle against chemical corrosion and shifting soils. Aureon BuildWorks brought advanced civil engineering methods that are already yielding insights via integrated telemetry. An outstanding national asset."
    }
  },
  {
    id: 'heritage-guild',
    name: 'Heritage Guild Restorations',
    tagline: 'Preserving a landmark 19th-century facade with futuristic core structures.',
    category: 'renovation',
    location: 'Historic Quarter Center',
    year: 2024,
    size: '8,200 sq m',
    status: 'Completed',
    description: 'This restoration project stabilized and restored the ornate red-brick and limestone facade of a iconic 1890s library building, while entirely gutting and rebuilding the inner frame. We added carbon-fiber reinforcement and a brand-new internal steel skeleton, transforming it into a high-tech corporate innovation center.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    challenge: 'The historical masonry facade was highly unstable and could crumble if the building interior was removed without specialized load transfer mechanisms.',
    solution: 'We engineered a massive exterior structural steel truss bracing system that securely clamped the original facade in place. This allowed us to complete the interior demo and cast a new integrated concrete skeleton behind it.',
    materials: ['Bespoke heritage brick-matching lime mortar', 'Carbon fiber composite structural fabric sheets', 'Structural grade lightweight interior structural steel frames'],
    specifications: [
      { label: 'Heritage Class', value: 'Grade II Listed Preservation Facade' },
      { label: 'Structural Addition', value: 'Full internal core steel replacement' },
      { label: 'Energy Retrofit', value: 'Insulated lime-plaster thermal walls' },
      { label: 'Key Feature', value: '4-story central atrium with structural glass skylights' }
    ],
    timeline: [
      { phase: 'Facade Stabilization & Exterior Bracing', duration: '4 Months', status: 'Completed' },
      { phase: 'Internal Structural Gutting & Demolition', duration: '3 Months', status: 'Completed' },
      { phase: 'Core Foundations & Steel Skeleton Pouring', duration: '6 Months', status: 'Completed' },
      { phase: 'Lime Plastering, Masonry Restoration & Detailing', duration: '5 Months', status: 'Completed' }
    ],
    testimonial: {
      author: 'Julian Thorne',
      role: 'Chairman, Historic Preservation Society',
      quote: "Many firms claim to understand historic materials, but Aureon BuildWorks demonstrated academic-level sensitivity. They preserved every intricate stone detail while building a modern office structure that will stand for another century."
    }
  },
  {
    id: 'solace-offices',
    name: 'Solace Headquarters Fit-out',
    tagline: 'High-end corporate interior fit-out featuring sculptural acoustic structures.',
    category: 'corporate-offices',
    location: 'Skye Financial Plaza, Level 30-34',
    year: 2025,
    size: '6,400 sq m',
    status: 'Completed',
    description: 'Sited on the upper levels of the Skye Plaza, the Solace HQ is a magnificent interior fit-out showing curved custom oak timber cladding, sound-insulated glass panels, and rare Calacatta marble elements. The workspace is structured to foster modern workflow, merging quiet micro-offices with collaborative hubs.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    challenge: 'Moving large marble slabs and 4-meter glass walls to the 30th floor with standard elevator dimensions required precise logistics planning.',
    solution: 'We engineered custom structural rigging cranes mounted on the upper terrace, hoisting materials up the tower exterior during night shifts under strict safety controls, avoiding traffic disruptions.',
    materials: ['Bookmatched Italian Calacatta Marble', 'Curved certified American White Oak panels', 'High-acoustic double-wall glass partitions (STC 55 rating)'],
    specifications: [
      { label: 'Space Layout', value: 'Agile work zones, 12 Executive Boardrooms, Wellness center' },
      { label: 'Acoustic rating', value: 'STC 55 high-efficiency acoustic partitions' },
      { label: 'Energy Design', value: 'LED intelligent light arrays tied to daylight sensors' },
      { label: 'Lead Architect', value: 'Studio G+S Architects' }
    ],
    timeline: [
      { phase: 'Demolition & Spatial Infrastructure Layout', duration: '2 Months', status: 'Completed' },
      { phase: 'Acoustic Ceiling Grid & Underfloor Utilities', duration: '3 Months', status: 'Completed' },
      { phase: 'Bespoke Oak Veneer Wall installation', duration: '3 Months', status: 'Completed' },
      { phase: 'Marble bookmatching, Lighting & Commissioning', duration: '2 Months', status: 'Completed' }
    ],
    testimonial: {
      author: 'Sarah Jenkins',
      role: 'Head of Operations, Solace Global',
      quote: "Aureon BuildWorks transformed four empty concrete shells into a breathtaking workspace. Their attention to detail in the wood jointing and the bookmatching of marble was exceptional, bringing premium quality to every square inch of our new headquarters."
    }
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Arthur Vance',
    role: 'Founder & CEO',
    bio: 'Arthur possesses over 30 years of global heavy-civil construction experience. He established Aureon BuildWorks with a simple mission: to execute landmark engineering designs that elevate surrounding communities while setting unparalleled safety standards.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=500&q=80'
  },
  {
    id: 'team-2',
    name: 'Dr. Elena Rostova',
    role: 'Chief Structural Engineer',
    bio: 'Elena holds a Doctorate in Civil Engineering from ETH Zürich and has spearheaded the structural designs of three of the region\'s tallest skyscrapers. She specializes in deep piling foundations and seismic damping systems.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=500&q=80'
  },
  {
    id: 'team-3',
    name: 'Marcus Thorne',
    role: 'Director of Luxury Residential',
    bio: 'Marcus has spent two decades overseeing bespoke, ultra-luxury residential projects for royal families, tech executives, and international developers. He brings an artisan\'s dedication to structural millwork and stone detailing.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=500&q=80'
  },
  {
    id: 'team-4',
    name: 'Clara Beaumont',
    role: 'Principal Architect & BIM Director',
    bio: 'Clara is a leader in advanced digital building modeling. She coordinates the integrated BIM platform across all design divisions, ensuring zero clash anomalies exist prior to excavation.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=500&q=80'
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '1998',
    title: 'Inception of Aureon BuildWorks',
    description: 'Arthur Vance establishes a boutique structural engineering consultancy in a small coastal office, executing deep pile calculations for local bridges.'
  },
  {
    year: '2005',
    title: 'Transition to Heavy Infrastructure',
    description: 'Secured the first major municipal contract to engineer and construct the Coastal Delta Aqueduct, delivering the project 2 months early.'
  },
  {
    year: '2012',
    title: 'Launching the Luxury Residential Division',
    description: 'Recognizing a market gap for highly engineered bespoke properties, Aureon launched a luxury residential studio, building clifftop estates.'
  },
  {
    year: '2018',
    title: 'Pioneering BIM and Smart Materials',
    description: 'Shifted all active workflows to the unified 5D BIM framework, completely removing onsite layout collisions and integrating smart concrete technologies.'
  },
  {
    year: '2025',
    title: 'Global Sustainability Milestone',
    description: 'Delivered Lumina Tower, earning worldwide acclaim and the International Sustainable Landmark Award with a perfect LEED rating.'
  }
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-1',
    title: 'Senior Structural Engineer (Seismic Specialty)',
    department: 'Engineering',
    location: 'Metropolitan Office (Hybrid)',
    type: 'Full-Time',
    salary: '$140,000 - $180,000',
    requirements: [
      'Master of Civil/Structural Engineering from an accredited institution (PE or SE license required)',
      'Minimum of 8 years of active structural design experience on high-rise or complex steel frames',
      'Advanced proficiency in SAP2000, ETABS, and integrated Autodesk Revit BIM modeling workflows',
      'Extensive experience computing pile-soil interactions and advanced earthquake dynamic dampers'
    ],
    benefits: [
      'Premium health, dental, vision, and wellness coverage',
      'Fully-matching 401(k) retirement plan up to 6%',
      'Annual technical education stipend and engineering licensing renewal coverage',
      'Performance bonuses tied to milestone completions'
    ]
  },
  {
    id: 'job-2',
    title: 'Luxury Residential Project Manager',
    department: 'Project Management',
    location: 'Hillcrest Heights Construction Site',
    type: 'Full-Time',
    salary: '$110,000 - $140,000',
    requirements: [
      'Bachelor in Construction Management or Architecture (PMP certification is a strong asset)',
      'Minimum 5 years of experience managing luxury, custom-build residential projects on steep hillsides',
      'Deep material knowledge in Travertine stonemasonry, custom joinery, and structural glazing systems',
      'Excellent subcontractor coordination, cost management, and client communication skills'
    ],
    benefits: [
      'Company vehicle and premium site office setup',
      'Comprehensive medical coverage and wellness memberships',
      'Generous paid-time-off (4 weeks annual)',
      'Quarterly performance bonuses based on site safety and timing metric excellence'
    ]
  },
  {
    id: 'job-3',
    title: 'Lead BIM Modeler / Clash Coordinator',
    department: 'Design',
    location: 'Metropolitan Office (Hybrid)',
    type: 'Full-Time',
    salary: '$95,000 - $120,000',
    requirements: [
      'Degree in Architecture or Architectural Technology',
      'Expert-level mastery of Autodesk Revit, Navisworks Manage, and BIM 360 cloud integration',
      'Proven experience conducting full MEP architectural/structural clash coordination on large commercial projects',
      'Ability to write scripts in Dynamo or Python to automate BIM model extraction is preferred'
    ],
    benefits: [
      'Flexible working arrangements (2 days remote per week)',
      'Complete high-end workstation hardware provision',
      'Health insurance benefits and retirement matching',
      'Annual professional training in advanced algorithmic architecture'
    ]
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    author: 'Sarah Jenkins',
    company: 'Solace Global',
    role: 'Head of Operations',
    rating: 5,
    text: "Aureon BuildWorks transformed four empty concrete shells into a breathtaking corporate office. Their attention to detail in the wood jointing and the bookmatching of marble was exceptional, bringing premium quality to every square inch. We could not recommend them more.",
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
    projectType: 'Commercial Interior',
    location: 'Skye Financial Plaza'
  },
  {
    id: 'test-2',
    author: 'Marcus Vance',
    company: 'Lumina Holdings',
    role: 'Chief Infrastructure Officer',
    rating: 5,
    text: "Orchestrating Lumina Tower was a logistical nightmare due to the underlying subway lines. Aureon did a masterclass in foundation isolation. They completed the build early, showing zero compromises on structural or safety metrics.",
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80',
    projectType: 'Commercial Skyscraper',
    location: 'Central Financial Core'
  },
  {
    id: 'test-3',
    author: 'Robert Stern',
    company: 'The Vienna Estate',
    role: 'Luxury Villa Owner',
    rating: 5,
    text: "Our architects drafts were extremely bold, featuring cantilevers that many local builders deemed impossible. Aureon's team worked tirelessly to compute custom micro-pile anchor arrays. The result is a floating sanctuary that feels rock-solid.",
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80',
    projectType: 'Ultra-Luxury Residence',
    location: 'Hillcrest Heights'
  },
  {
    id: 'test-4',
    author: 'Dr. Alistair Chen',
    company: 'Aurora Aviation Group',
    role: 'VP of Manufacturing',
    rating: 5,
    text: "Slab deflection is the bane of laser assembly calibration. Aureon BuildWorks delivered a TR34 FM1 super-flat concrete slab that exceeded our specifications. Their engineering capability is truly top-tier.",
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80',
    projectType: 'Industrial Manufacturing Hangar',
    location: 'Northshore Zone'
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How long does a premium construction project typically take?',
    answer: 'Timeline scales strictly with project complexity, soil variables, and size. Luxury residential villas generally require 12 to 18 months from final permits to handover. High-rise commercial towers require 18 to 30 months, while complex industrial assembly spaces take 14 to 24 months. We provide a highly detailed critical-path Microsoft Project or Primavera schedule at contract signing, detailing every minor construction phase.',
    category: 'Process'
  },
  {
    id: 'faq-2',
    question: 'How is pricing calculated for luxury and commercial developments?',
    answer: 'We operate on a transparent, detailed cost-plus-fixed-fee or guaranteed-maximum-price (GMP) model. Preliminary estimates are computed using structural volumetric sizing and material specifications. Once 80% of architectural drafts are finalized, we source hard bids from certified structural subcontractors. This ensures that the final budget we present represents an accurate, binding cost structure with zero surprise expenses.',
    category: 'Pricing'
  },
  {
    id: 'faq-3',
    question: 'Do you provide in-house architectural design services?',
    answer: 'Yes, Aureon BuildWorks possesses a fully integrated architectural drafting and engineering consulting team. We can manage your project end-to-end under a unified "design-build" contract. Alternatively, we regularly collaborate with pre-appointed, award-winning international architects, acting as their technical structural engineering and physical building partner.',
    category: 'Services'
  },
  {
    id: 'faq-4',
    question: 'Do you offer comprehensive turnkey solutions?',
    answer: 'Absolutely. Our turnkey model ensures that from geotechnical drilling and regulatory approvals through structural pouring, plumbing, premium lighting fixtures, and interior styling, Aureon coordinates everything. You receive a fully commissioned, tested, and occupied-ready building, including all local municipal fire and spatial certifications.',
    category: 'Services'
  },
  {
    id: 'faq-5',
    question: 'What construction warranties do you provide upon project handover?',
    answer: 'We provide an industry-leading warranty framework: a 10-year major structural warranty guaranteeing concrete base, foundation wall, and steel framing integrity; a 3-year water-tightness warranty covering building envelope membranes, glass seals, and roofing; and a 1-year mechanical, electrical, and plumbing engineering warranty covering primary climate and power arrays.',
    category: 'Policy'
  },
  {
    id: 'faq-6',
    question: 'Can I track active project progress in real time?',
    answer: 'Yes. Every client is granted a secure login to our unified Client Portal. Within the portal, you can view weekly structural milestone tracking reports, real-time onsite high-definition time-lapse camera feeds, approved billing milestones, and drone photography updates. This keeps communication open and transparent.',
    category: 'Process'
  },
  {
    id: 'faq-7',
    question: 'Do you execute construction projects internationally?',
    answer: 'While our main corporate headquarters is based in North America, our industrial engineering and commercial divisions accept landmark project proposals globally. We dispatch expert lead engineers, BIM coordinators, and site directors to supervise local certified crews in Europe, South America, and Asia, ensuring Aureon quality metrics are maintained anywhere.',
    category: 'Policy'
  },
  {
    id: 'faq-8',
    question: 'How do I request a formal structural quotation?',
    answer: 'You can begin by using our multi-step Request Quote portal on this website, or by directly emailing our engineering bid desk. If you possess preliminary blueprints, load calculations, or spatial studies, please upload them. Our estimators and structural engineers will review your dossier and schedule a preliminary consultation within 48 business hours.',
    category: 'Process'
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-1',
    url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
    title: 'The Vienna Hillside Estate Pool Deck',
    category: 'villas',
    description: 'An architectural 18-meter pool floating above the tree canopy on high-strength cantilevers.'
  },
  {
    id: 'gal-2',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    title: 'Lumina Corporate Tower Facade',
    category: 'commercial',
    description: 'High-performance low-E glass panels capturing beautiful sky reflections.'
  },
  {
    id: 'gal-3',
    url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
    title: 'Aurora Aerospace Hub Framing',
    category: 'industrial',
    description: 'Heavy structural steel spans showing massive load capabilities and spatial clear spans.'
  },
  {
    id: 'gal-4',
    url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    title: 'Solace Headquarters Boardroom',
    category: 'interiors',
    description: 'Curved white oak acoustical wall cladding integrated with automated light bands.'
  },
  {
    id: 'gal-5',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    title: 'The Vienna Estate Architectural Lines',
    category: 'villas',
    description: 'Sleek white cast concrete slabs paired with high-end glass partitions.'
  },
  {
    id: 'gal-6',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    title: 'Skye Plaza Level 32 Lobby',
    category: 'interiors',
    description: 'Italian bookmatched Travertine wall cladding mirroring geometric structural columns.'
  },
  {
    id: 'gal-7',
    url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    title: 'Precision Foundation Inspection',
    category: 'progress',
    description: 'Our lead quality engineer analyzing rebar alignments prior to concrete core casting.'
  },
  {
    id: 'gal-8',
    url: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=800&q=80',
    title: 'Lumina Tower Upper Cantilevers',
    category: 'details',
    description: 'Symmetrical structural bracing reflecting structural integrity and architectural beauty.'
  },
  {
    id: 'gal-9',
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    title: 'The Vienna Master Bath Detailing',
    category: 'interiors',
    description: 'Solid marble custom-carved floating washbasins set against seamless limestone tiles.'
  }
];
