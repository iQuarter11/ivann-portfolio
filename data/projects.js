/*
  Central project data for the portfolio.

  Every project card on the homepage and every case-study page is rendered from
  this file by assets/js/portfolio.js. To add a project, add one object to
  PORTFOLIO.projects. It is then reachable at projects/?p=<slug>; copy any stub
  in projects/ to give it a pretty URL (projects/<slug>.html).

  Paths are relative to the site root. Text is plain (no HTML).

  video.id: YouTube video ID (embedded via youtube-nocookie.com). Leave null to
  show a "walkthrough coming soon" placeholder. video.status is a note for Ian
  only; it is not shown on the site.

  Section blocks: a string is a paragraph; {figure:{...}} is an enlargeable
  figure; {list:[...]} is a bulleted list.
*/
window.PORTFOLIO = {
  categories: [
    { id: "process", label: "Chemical & Process Engineering" },
    { id: "software", label: "Software & AI" },
    { id: "biomedical", label: "Biomedical Engineering & Research" }
  ],

  projects: [
    /* ------------------------------------------------------------------ */
    {
      id: 1,
      slug: "glycerol-carbonate",
      page: "projects/glycerol-carbonate.html",
      title: "Glycerol Carbonate Process Development",
      organization: "CHEME 4320 · Cornell University",
      timeline: "Fall 2026",
      category: "process",
      featured: true,
      role: "Process design team member (team of four); led heat recovery and the DMC recycle",
      disciplines: ["Process design", "Techno-economic analysis", "Heat integration"],
      tools: ["CHEMCAD", "Equipment sizing & costing"],
      summary:
        "Turning a biodiesel plant's crude glycerol, a disposal cost, into 99.7 wt% glycerol carbonate through a 17-unit process.",
      thumbnail: "assets/projects/glycerol-carbonate/thumb.jpg",
      thumbnailAlt: "Ian beside the final process flow diagram for the glycerol carbonate plant",
      video: { id: "yuQQNYt-Uus", duration: "3:10", status: "draft on YouTube: set to Unlisted before launch" },
      overview:
        "A capstone process design for Cayuga Renewable Fuels, a biodiesel producer (a course client case). We scoped their crude glycerol co-product, chose a route to a higher-value product, and designed, modeled and costed the full plant.",
      sections: [
        {
          heading: "Background",
          blocks: [
            "Biodiesel production leaves behind a large stream of crude glycerol, about 10,000 tonnes a year in this case, and only around 80 wt% of it is glycerol. For Cayuga it was a disposal cost. Our job was to understand the battery limits of that stream and find a way to turn it into something worth selling.",
            "We compared five candidate routes in a weighted decision matrix and chose glycerol carbonate. It's a greener solvent with uses across specialty chemicals, pharmaceuticals and semiconductor production, and its North American market is still relatively untapped.",
            {
              figure: {
                src: "assets/projects/glycerol-carbonate/flowsheet-dd2.jpg",
                alt: "Early team flowsheet from design deliverable 2",
                caption: "An early flowsheet from our second design deliverable, before modeling and heat integration.",
                credit: "Team design deliverable 2"
              }
            }
          ]
        },
        {
          heading: "Technical approach",
          blocks: [
            "The process first purifies the crude glycerol to about 99 wt%, then reacts it with dimethyl carbonate (DMC) at a 1:3 molar ratio in a catalytic CSTR. In the final design the reactor runs at 95 °C and 1.01 bar with 91.8% conversion. Downstream columns separate methanol and excess DMC, and the DMC is recycled back to the reactor.",
            {
              figure: {
                src: "assets/projects/glycerol-carbonate/pfd.jpg",
                alt: "Final process flow diagram from crude glycerol and DMC to glycerol carbonate",
                caption: "Final process flow diagram: 17 unit operations from crude glycerol and DMC to glycerol carbonate. Stream numbers match the CHEMCAD model.",
                credit: "Team design poster",
                wide: true
              }
            },
            "We built the steady-state model in CHEMCAD, then sized and costed the reactors, separation systems, distillation columns and exchangers using standard engineering costing methods. Closing the DMC recycle was the hardest part to converge: one recycle stream ties the reactor and separation train together, so a change anywhere moves everything.",
            {
              figure: {
                src: "assets/projects/glycerol-carbonate/chemcad.jpg",
                alt: "CHEMCAD flowsheet of the converged model with the recycle loop highlighted",
                caption: "The converged CHEMCAD flowsheet. The DMC recycle loop is what made convergence difficult.",
                credit: "Team design deliverable 3",
                wide: true
              }
            }
          ]
        },
        {
          heading: "Results and contributions",
          blocks: [
            "The design produces 99.7 wt% glycerol carbonate at about 1,096 kg/h. Our techno-economic analysis projected a payback period of just under 11 months (0.88 years), a 113% return on investment and a net present value of $123 million, on about $16.3 million of capital.",
            {
              figure: {
                src: "assets/projects/glycerol-carbonate/cash-flow.jpg",
                alt: "Cumulative cash flow chart over the project lifetime",
                caption: "Cumulative cash flow from the techno-economic analysis.",
                credit: "Team design poster"
              }
            },
            {
              figure: {
                src: "assets/projects/glycerol-carbonate/capex.jpg",
                alt: "Breakdown of total capital expenditure by equipment category",
                caption: "Capital cost breakdown, about $16.3 million in total.",
                credit: "Team design poster"
              }
            },
            "My own contribution was the heat recovery system: a closed-loop utility system that recovers heat from hot process streams and redistributes it, reducing the plant's reliance on external heating and cooling. I also worked through the DMC recycle and its convergence.",
            "The biggest lesson was how interconnected a plant is. A design isn't finished when it works chemically; it has to be safe, economically viable and something a manufacturer could realistically build."
          ]
        }
      ],
      skills: ["Process synthesis", "Steady-state simulation", "Recycle convergence", "Heat integration", "Capital & operating cost estimation", "Economic analysis"],
      links: []
    },

    /* ------------------------------------------------------------------ */
    {
      id: 2,
      slug: "chp",
      page: "projects/chp.html",
      title: "Cornell Combined Heat and Power Plant",
      organization: "CHEME 3130 · Cornell University",
      timeline: "Fall 2025",
      category: "process",
      featured: false,
      role: "Student consulting team member (team of four)",
      disciplines: ["Thermodynamics", "Energy systems", "Process simulation"],
      tools: ["Aspen"],
      summary:
        "Modeling the gas turbine and steam cycles behind Cornell's campus energy in Aspen, and finding where the plant leaves usable heat behind.",
      thumbnail: "assets/projects/chp/thumb.jpg",
      thumbnailAlt: "Ian beside the Aspen flowsheet of the combined heat and power plant",
      video: { id: "NeV7NJZHQW4", duration: "1:16", status: "draft on YouTube: set to Unlisted before launch" },
      overview:
        "Cornell's Combined Heat and Power Plant supplies heating, cooling and electricity across the 2,300-acre Ithaca campus. Our team modeled its cycles in Aspen and looked for ways to improve efficiency without redesigning the plant.",
      sections: [
        {
          heading: "Background",
          blocks: [
            "The plant runs two Brayton cycles (gas turbines burning natural gas) whose hot exhaust feeds a Rankine steam cycle through a heat recovery steam generator. The question was where energy already in the system was being underused, and what it would take to recover it."
          ]
        },
        {
          heading: "Technical approach",
          blocks: [
            "We built the model in Aspen from incomplete plant data: compressor, combustor and turbine on the Brayton side, and a three-exchanger HRSG (superheater, evaporator, economizer) raising steam for the Rankine turbine. We treated natural gas as methane with complete combustion in excess air.",
            {
              figure: {
                src: "assets/chp-figure.jpg",
                alt: "Aspen flowsheet of the Brayton and Rankine cycles connected by the HRSG",
                caption: "Our Aspen flowsheet: the gas turbine cycle (left) feeds the heat recovery steam generator and steam cycle (right).",
                credit: "Team CHP memo",
                wide: true
              }
            },
            "We then used Aspen's optimizer to vary the air and fuel inlet conditions and compared each scenario against the plant's current operation on efficiency, fuel use, energy output and cost."
          ]
        },
        {
          heading: "Results and contributions",
          blocks: [
            "The clearest opportunity was the turbine exhaust: heat leaving the cycle that could preheat the incoming combustion air. In the optimized model scenario, warmer and higher-pressure inlet air raised modeled efficiency from 38.4% to 50.5%.",
            "That result came with real caveats, which we reported. Total energy output fell by about 39%, and the simplified model didn't account for the work needed to reach those inlet conditions, so the change suits low-demand months better than peak load.",
            "What I enjoyed most was the mindset: rather than redesigning existing infrastructure, find the energy already in the system and put it to better use."
          ]
        }
      ],
      skills: ["Thermodynamic cycle modeling", "Aspen optimization", "Working from incomplete data", "Engineering memos"],
      links: [{ label: "Read the team report", href: "assets/chp-report.pdf" }]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 3,
      slug: "dumond-heat-recovery",
      page: "projects/dumond-heat-recovery.html",
      title: "DuMond Farms Heat Recovery System",
      organization: "Senior design (CHEME 4620) · DuMond Farms",
      timeline: "2026 – 2027 · In progress",
      category: "process",
      featured: false,
      inProgress: true,
      role: "Senior design team member (team of four)",
      disciplines: ["Heat recovery", "Process design", "Energy efficiency"],
      tools: ["CHEMCAD"],
      summary:
        "Recovering heat from extruders and presses to supplement the dryer in an agricultural feed process, with a real manufacturer as the client.",
      thumbnail: null,
      thumbnailAlt: "",
      video: { id: null, duration: null, status: "not recorded yet" },
      overview:
        "A senior design project with DuMond Farms in Union Springs, New York. We're designing a heat recovery system for the line that produces ProMax, a soybean-meal livestock feed.",
      sections: [
        {
          heading: "Background",
          blocks: [
            "ProMax production is energy-intensive. Soybeans are dried, crushed, extruded and pressed, and the drying step needs a lot of heat, while the extruders and presses downstream release heat that is currently lost.",
            "Our goal is to capture that downstream heat and use it to supplement the dryer, closing the loop and improving the line's overall thermal efficiency."
          ]
        },
        {
          heading: "Technical approach",
          blocks: [
            "We're working directly with DuMond Farms to scope the current process and its operating conditions, then modeling it in CHEMCAD to quantify heat inputs, losses and how much heat is realistically recoverable.",
            "From there we'll evaluate recovery configurations against safety and product constraints. For example, particulate carried in recovered air could raise flammability risk in the dryer or contaminate the feed, so a direct recycle isn't automatically the right answer.",
            "Client materials for this project are confidential, so this page will grow with figures and results only as they're cleared."
          ]
        },
        {
          heading: "Status",
          blocks: [
            "In progress. The aim is a safe, technically sound design with a clear economic case that DuMond could implement within about a year."
          ]
        }
      ],
      skills: ["Process scoping with a client", "Energy balances", "Heat exchanger network design"],
      links: []
    },

    /* ------------------------------------------------------------------ */
    {
      id: 4,
      slug: "aptar",
      page: "projects/aptar.html",
      title: "Pharmaceutical Particle Engineering",
      organization: "Aptar Pharma · Boonton, NJ",
      timeline: "May – Aug 2025",
      category: "process",
      featured: true,
      role: "Particle Engineering Intern",
      disciplines: ["Spray drying", "Design of experiments", "Machine learning"],
      tools: ["Python", "scikit-learn", "PyTorch"],
      summary:
        "Using experimental data and machine learning to choose spray-drying conditions that hit a target particle size for nasal and pulmonary drug products.",
      thumbnail: "assets/projects/aptar/thumb.jpg",
      thumbnailAlt: "Ian beside a diagram of how a spray dryer makes particles",
      video: { id: "ZOHrVkYGXLY", duration: "3:46", status: "unlisted: 'Aptar Spray Drying Description' (same length as aptar v1; draft 6M2FxmwIyXU is the other copy)" },
      overview:
        "Aptar's Boonton site develops and manufactures orally and nasally delivered drug products for pharmaceutical partners. I worked on automating how the team finds a formulation and process that produce the right particles for dry powder delivery.",
      sections: [
        {
          heading: "Background",
          blocks: [
            "When a partner brings an active pharmaceutical ingredient, the site has to find an excipient matrix and a manufacturing process that deliver it reliably. For dry powders, particle size is one of the most important properties: larger particles deposit in the front of the nasal cavity, smaller ones can reach the lungs, and some therapies target specific regions for nose-to-brain delivery.",
            "So the question becomes how to engineer both the formulation and the process to land on a desired particle size distribution, without starting from scratch every time."
          ]
        },
        {
          heading: "Technical approach",
          blocks: [
            "Most of my work centered on the spray dryer. A liquid formulation is atomized into fine droplets, and simultaneous heat and mass transfer in the drying chamber evaporates the solvent and leaves dry particles. Formulation composition and concentration, atomization conditions, feed rate and drying temperature all shape the result.",
            {
              figure: {
                src: "assets/projects/aptar/spraytec.jpg",
                alt: "Spray plume passing through a laser diffraction measurement zone",
                caption: "Measuring droplet size: the spray plume passing through a laser-diffraction measurement zone.",
                credit: "Photo: Ian Vann, Aptar Pharma, 2025"
              }
            },
            "I designed and ran experiments across different compounds and formulation systems, and built a multivariate dataset connecting feed viscosity, atomization energy, particle size, powder yield, formulation composition and stability.",
            {
              figure: {
                src: "assets/projects/aptar/cyclone.jpg",
                alt: "Glass cyclone of a lab spray dryer with dried powder",
                caption: "The glass cyclone of a lab-scale spray dryer, where dried particles are separated from the gas stream.",
                credit: "Photo: Ian Vann, Aptar Pharma, 2025"
              }
            },
            "Established engineering correlations didn't transfer cleanly to this equipment; formulation properties and operating parameters interacted in ways a mechanistic model alone didn't capture. That's where I started using regression and machine learning (scikit-learn and PyTorch) to build equipment-specific predictive relationships."
          ]
        },
        {
          heading: "Results and contributions",
          blocks: [
            "Model predictions, combined with experimental design, identified process conditions for scale-up to 300 g/hr, a 16× throughput increase, while holding target particle size distributions. The work supported formulations for pulmonary and nose-to-brain delivery.",
            {
              figure: {
                src: "assets/projects/aptar/powder.jpg",
                alt: "Dried powder samples in weigh boats",
                caption: "Spray-dried powder samples.",
                credit: "Photo: Ian Vann, Aptar Pharma, 2025"
              }
            },
            "This was my first real experience using software and machine learning on a physical engineering problem, and it shaped what I've pursued since: start from the physics, supplement it with data, and build tools that make the next experiment a better one."
          ]
        }
      ],
      skills: ["Design of experiments", "Feature engineering", "Regression modeling", "Spray drying", "Particle size analysis"],
      links: []
    },

    /* ------------------------------------------------------------------ */
    {
      id: 5,
      slug: "presim",
      page: "projects/presim.html",
      title: "PreSim",
      organization: "Independent project",
      timeline: "Sep 2026 – present",
      category: "software",
      featured: true,
      inProgress: true,
      role: "Founder and developer",
      disciplines: ["Chemical engineering education", "Product design", "Software"],
      tools: ["React", "LLM integration", "Claude Code"],
      summary:
        "A learning platform that helps chemical engineering students turn a process idea into a well-specified flowsheet before they open Aspen or CHEMCAD.",
      thumbnail: "assets/presim-process.png",
      thumbnailAlt: "PreSim chemical process illustration showing connected vessels and flow paths",
      thumbnailFit: "contain",
      video: { id: "RKYp9JqL4Xo", duration: "4:01", status: "'PreSim Briefing': draft on YouTube, not edited in the video pipeline" },
      overview:
        "PreSim sits between a process idea and industrial simulation. It gives students a structured place to define a process, see its material flows and find what information is missing before they face a rigorous simulator.",
      sections: [
        {
          heading: "Background",
          blocks: [
            "Chemical engineers use Aspen, HYSYS and CHEMCAD to model and optimize processes. They're powerful, but daunting for students. Before you can simulate anything, you need to know which unit operations you're using, what information each one needs and what you're assuming. When a model fails to converge, it's hard to tell a numerical problem from an incomplete process definition.",
            "I've run into that gap myself in my coursework and senior design projects, which is where the idea came from."
          ]
        },
        {
          heading: "Technical approach",
          blocks: [
            "Version 001 is a block flow diagram workspace. Students add blocks by drag-and-drop, click-to-add or natural language, connect streams and inspect each block's properties. In diagram mode they can sketch a process freely; in calculation mode PreSim checks the available specifications and says what is still needed.",
            "The core is the engineering logic rather than the interface: what does a reactor or a distillation column actually need to be defined, what are the degrees of freedom, and is there enough information to close the material balances? Manual edits and natural-language edits go through the same validation, and incomplete blocks stay on the canvas with an explanation of what's missing.",
            "The AI is there to guide students through decisions, not to solve the problem for them. I build with Claude Code and other agents, which puts me in the role of both engineer and product manager: writing the specifications and boundaries, then working with the agents to build them."
          ]
        },
        {
          heading: "Status",
          blocks: [
            "In active development. The long-term path runs from block flow diagram to process flow diagram, with explicit equations, assumptions and references guiding the way toward a stream table that can move into an industrial simulator."
          ]
        }
      ],
      skills: ["Product specification", "Engineering-to-software translation", "Agent-assisted development"],
      links: [{ label: "GitHub", href: "https://github.com/iQuarter11/PreSim" }]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 6,
      slug: "ctgov-agent",
      page: "projects/ctgov-agent.html",
      title: "ClinicalTrials.gov AI Agent",
      organization: "Merck Research Laboratories IT · Rahway, NJ",
      timeline: "Jan – Aug 2026",
      category: "software",
      featured: true,
      role: "Software Engineering Intern",
      disciplines: ["AI agents", "Retrieval-augmented generation", "Cloud APIs"],
      tools: ["Copilot Studio", "MCP", "Azure Functions", "Node.js", "Power Automate"],
      summary:
        "An agent built directly on ClinicalTrials.gov, so researchers can search and compare thousands of trials in plain English and trust the answers.",
      thumbnail: "assets/projects/ctgov-agent/thumb.jpg",
      thumbnailAlt: "Ian introducing the ClinicalTrials.gov AI agent",
      video: { id: "B96rwzaXPsM", duration: "3:47", status: "draft on YouTube: video shows Fig. 1-2 of the Merck intern poster; confirm clearance before publishing" },
      overview:
        "At Merck Research Laboratories IT, I owned the development of a clinical-trial intelligence agent for research, clinical and commercial teams, grounded in the public ClinicalTrials.gov registry rather than a general-purpose model's memory.",
      sections: [
        {
          heading: "Background",
          blocks: [
            "Many of the people I worked with own a slice of the pharmaceutical landscape, for example a therapeutic area in a particular region. Part of that job is knowing what competitors are running, how trials are changing, and where Merck's portfolio fits. That meant a lot of manual searching through trial databases.",
            "When I sat down with them, the theme was consistent: this takes too long, and the AI tools they'd tried weren't reliable enough to trust. The problem wasn't a lack of information. It was the process between having information and being able to use it."
          ]
        },
        {
          heading: "Technical approach",
          blocks: [
            "I built the agent in Copilot Studio, where the teams already worked, and connected it to an MCP server hosted on Azure Functions. The server exposes tools and metadata the agent can call: multi-study search, comparing studies and versions of a study, surfacing patterns and trends, and flagging changes.",
            {
              figure: {
                src: "assets/projects/ctgov-agent/architecture.jpg",
                alt: "Diagram: analyst to Copilot agent to MCP server on Azure Functions to ClinicalTrials.gov, with Power Automate below",
                caption: "System architecture, redrawn with public technology names only. The agent routes each request to tools on the MCP server, which query the public ClinicalTrials.gov API.",
                credit: "Diagram: Ian Vann",
                wide: true
              }
            },
            "Much of the design work was deciding how the agent should approach a request: what is this person trying to do, who are they, what kind of analysis do they need, and which tools does that call for? I added role-aware prompt classification and tool routing, plus explicit, episodic and short-term memory, so the agent remembered users' preferences and could tell them when trials they cared about were posted or updated."
          ]
        },
        {
          heading: "Results and contributions",
          blocks: [
            "I worked with stakeholders iteratively throughout, turning their feedback into engineering deliverables. The same tools also fed a Power Automate workflow that generates clinical-study design presentations. That workflow replaced an outsourced process and eliminated about $800K in external labor costs.",
            "What I'll take from Merck is less about any single technology and more about the loop: understand what someone needs, break it into deliverables, build, get feedback and improve."
          ]
        }
      ],
      skills: ["Agent design", "Tool routing", "Memory design", "Stakeholder discovery", "Serverless APIs"],
      links: [],
      note: "Internal code, data and screenshots are Merck's and are not shown here."
    },

    /* ------------------------------------------------------------------ */
    {
      id: 7,
      slug: "debut-manager",
      page: "projects/debut-manager.html",
      title: "DEBUT Team Manager",
      organization: "Cornell DEBUT",
      timeline: "2026",
      category: "software",
      featured: false,
      role: "Product Manager; designed and built the tool",
      disciplines: ["Web application", "Team operations"],
      tools: ["Web app", "Vercel"],
      summary:
        "The web hub my 11-person engineering team runs on: shared tasks, sprints, deadlines and purchase requests, with equal permissions for everyone.",
      thumbnail: "assets/projects/debut-manager/thumb.jpg",
      thumbnailAlt: "Ian beside the DEBUT team hub overview page",
      video: { id: "tiLo1WX7L2I", duration: "2:05", status: "draft on YouTube: set to Unlisted before launch" },
      overview:
        "As product manager at Cornell DEBUT, I lead the team building IVIE. I built this website as the team's operating hub, so the way we work is built into the tool we use.",
      sections: [
        {
          heading: "Background",
          blocks: [
            "I started at DEBUT as computational integration lead, working across firmware, Raspberry Pi systems, physiological sensors and machine learning models, before moving into leading the IVIE build. Running an 11-person team raised a different engineering problem: how to structure the work so everyone can contribute and the team stays on schedule."
          ]
        },
        {
          heading: "Technical approach",
          blocks: [
            "The hub reflects a flat team structure. Everyone has the same permissions: anyone can add a task, create a deliverable, set a deadline or submit a purchase request. It combines elements of Scrum and Kanban, with a central task board, weekly sprints and stand-ups.",
            {
              figure: {
                src: "assets/debut-app.png",
                alt: "DEBUT Team Manager overview showing the current sprint, team priorities and upcoming due dates",
                caption: "The overview page: the current sprint, team priorities and upcoming due dates in one place.",
                credit: "DEBUT Team Manager",
                wide: true
              }
            },
            {
              figure: {
                src: "assets/debut-dashboard.png",
                alt: "DEBUT Team Manager sprint view in the browser",
                caption: "The sprint view, where the team plans and tracks each week's work.",
                credit: "DEBUT Team Manager",
                wide: true
              }
            }
          ]
        },
        {
          heading: "Results and contributions",
          blocks: [
            "The site is where the team organizes, coordinates and iterates on the IVIE build. Building it taught me that operating a team is a design problem too: understand people's strengths, give them the resources and freedom to succeed, and keep everyone pointed at the same goal."
          ]
        }
      ],
      skills: ["Product management", "Agile (Scrum and Kanban)", "Web development"],
      links: [
        { label: "Live demo", href: "https://debut-phase2a.vercel.app/" },
        { label: "GitHub", href: "https://github.com/iQuarter11/debut-phase2a" }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 8,
      slug: "meyeattention",
      page: "projects/meyeattention.html",
      title: "MeyeAttention",
      organization: "Cornell DEBUT",
      timeline: "2025",
      category: "biomedical",
      featured: true,
      role: "Product Manager",
      disciplines: ["Medical devices", "Pupillometry", "Machine learning"],
      tools: ["Raspberry Pi", "DeepLabCut", "Python", "Logistic regression"],
      summary:
        "A wearable pupillometry device that measures how the pupils respond to an attention task, toward faster, more equitable ADHD screening.",
      thumbnail: "assets/projects/meyeattention/thumb.jpg",
      thumbnailAlt: "Ian beside the oddball stimulus sequence used by MeyeAttention",
      video: { id: "NNuSYAyssWs", duration: "3:07", status: "draft on YouTube (new edit). The old site used VHh6c-7uNEg." },
      overview:
        "MeyeAttention is a pupillometry-based screening tool for ADHD. It won first place overall at the 2025 BMES Medtronic Student Design Competition.",
      sections: [
        {
          heading: "Background",
          blocks: [
            "Our research pointed to a large socioeconomic gap in ADHD diagnosis and treatment: people in lower-income areas weren't being screened or treated at rates that reflect how common ADHD is. We wanted to build a tool that makes screening more accessible and more objective.",
            "Academic work on pupillometry suggested a measurable signal. In the oddball paradigm, a person watches a sequence of the same stimulus with an occasional unexpected one, and the pupils respond to the surprise. Differences in that response may relate to attention."
          ]
        },
        {
          heading: "Technical approach",
          blocks: [
            {
              figure: {
                src: "assets/projects/meyeattention/stimulus.jpg",
                alt: "Sequence of red circles with occasional green circles shown one second apart",
                caption: "The oddball task: a sequence of expected stimuli (red) with an occasional unexpected one (green).",
                credit: "Team presentation"
              }
            },
            "The prototype pairs a lightweight 3D-printed headset carrying an infrared camera and emitter with a Raspberry Pi module that runs the task and records synchronized video.",
            {
              figure: {
                src: "assets/projects/meyeattention/hardware.jpg",
                alt: "Device hardware: Raspberry Pi, camera module, IR emitter, color sensor, button, screen and power bank",
                caption: "Device hardware: a Raspberry Pi drives the screen and camera, with an IR emitter for imaging the pupil.",
                credit: "Team NIBIB / VentureWell submission",
                wide: true
              }
            },
            "We trained DeepLabCut, an open-source neural network framework, to find four boundary points on each pupil in every frame. The pipeline then cleans the tracking data, removes artifacts such as blinks, and calculates pupil diameter over time.",
            {
              figure: {
                src: "assets/projects/meyeattention/pupil-tracking.jpg",
                alt: "Infrared frame with the pupil boundary detected",
                caption: "The pupil detected on an infrared frame.",
                credit: "Team mid-semester review"
              }
            },
            {
              figure: {
                src: "assets/projects/meyeattention/pupil-trace.jpg",
                alt: "Plot of pupil diameter over time",
                caption: "Pupil diameter over time, the raw material for feature engineering.",
                credit: "Team presentation"
              }
            },
            "From those traces we engineered features such as changes in diameter, dilation velocity and acceleration, vergence and asymmetry between the eyes, and used them in logistic regression (alongside CNN work) to classify attention-related response patterns."
          ]
        },
        {
          heading: "Results and contributions",
          blocks: [
            "Our 2025 competition submission reports a held-out pupil-tracking error (RMSE) of 2.62 pixels. That measures spatial tracking accuracy, not clinical diagnostic accuracy. The device is meant to support a brief, accessible screen that tells someone when to seek a full clinical evaluation.",
            "A real limitation is that we train against a diagnostic system that itself relies on clinical judgment and self-report. An objective, quantifiable signal is meant to support that process, not replace it.",
            {
              figure: {
                src: "assets/projects/meyeattention/device.jpg",
                alt: "MeyeAttention prototype headset",
                caption: "The MeyeAttention prototype.",
                credit: "Team presentation"
              }
            },
            "As product manager, I led the team through product definition, device development, computational integration, testing and validation, and built the pipeline from data acquisition to classification. MeyeAttention won first place overall at the 2025 BMES Medtronic Student Design Competition."
          ]
        }
      ],
      skills: ["Product leadership", "Computer vision", "Signal processing", "Feature engineering", "Classification models"],
      links: []
    },

    /* ------------------------------------------------------------------ */
    {
      id: 9,
      slug: "ivie",
      page: "projects/ivie.html",
      title: "IVIE",
      organization: "Cornell DEBUT",
      timeline: "In development",
      category: "biomedical",
      featured: true,
      inProgress: true,
      role: "Product Manager, leading an 11-person team",
      disciplines: ["Medical devices", "Biosensors", "Biomaterials"],
      tools: ["Bioimpedance", "Temperature & strain sensing", "Hydrogels"],
      summary:
        "A low-cost patch that watches the skin around an IV for the signs of infiltration, so nurses can catch it before tissue damage starts.",
      thumbnail: "assets/projects/ivie/thumb.jpg",
      thumbnailAlt: "Ian beside the IVIE device concept: monitoring patch and clip-on module",
      video: { id: "RIi1IEb6cY0", duration: "3:21", status: "draft on YouTube: set to Unlisted before launch" },
      overview:
        "IVIE (IV infiltration and extravasation detection) is a patch placed next to an IV site that continuously tracks temperature, tissue strain and bioimpedance to detect infiltration early.",
      sections: [
        {
          heading: "Background",
          blocks: [
            "Infiltration and extravasation, when infused fluid leaks into the surrounding tissue, are common complications of peripheral IVs. With some drugs, such as chemotherapy, they can cause blistering, tissue necrosis and permanent damage.",
            "Detection today is subjective: a nurse looks at and feels the IV site. By the time the changes are visible, damage may have begun, especially for older patients or anyone who has trouble communicating discomfort."
          ]
        },
        {
          heading: "Technical approach",
          blocks: [
            "When fluid enters the tissue, three things change: the tissue swells and strains the skin, the local temperature shifts, and because the fluid has different electrical properties, the tissue's impedance changes. IVIE measures all three at once, establishes a baseline and looks for the pattern of an infiltration event.",
            {
              figure: {
                src: "assets/projects/ivie/concept.jpg",
                alt: "Concept figure: adhesive monitoring patch near the IV site with a clip-on module for alerts",
                caption: "Device concept: an adhesive monitoring patch beside the IV site and a clip-on module that processes signals and raises alerts.",
                credit: "Team concept figure",
                wide: true
              }
            },
            {
              figure: {
                src: "assets/projects/ivie/signal-pipeline.jpg",
                alt: "Signal processing pipeline from raw sensor data to risk classification",
                caption: "From raw sensor signals to a risk classification.",
                credit: "Team poster",
                wide: true
              }
            },
            "Testing raised its own engineering problem: what material behaves like tissue during an infiltration? We're making a thermoresponsive hydrogel by polymerizing N-isopropylacrylamide (NIPAM) into PNIPAM. It has a lower critical solution temperature near 32 °C. Below it, the network turns hydrophilic, takes up water and swells, producing the temperature change, volume change and (depending on the fluid) conductivity change we need to detect."
          ]
        },
        {
          heading: "Status",
          blocks: [
            "In development. We're using the hydrogel alongside other biomaterials to build a controlled, reproducible model of infiltration for validating the patch. The project runs across polymer chemistry, biomaterials, electronics, signal processing and predictive modeling, all in service of a simple, low-cost device that helps nurses catch infiltration earlier."
          ]
        }
      ],
      skills: ["Team leadership", "Sensor design", "Polymer chemistry", "Test-method development"],
      links: []
    },

    /* ------------------------------------------------------------------ */
    {
      id: 10,
      slug: "neurophysiology",
      page: "projects/neurophysiology.html",
      title: "Imaging Neural Signals",
      organization: "BIONB 4910 · Cornell University",
      timeline: "Spring 2025",
      category: "biomedical",
      featured: false,
      role: "Course project",
      disciplines: ["Neuroscience", "Fluorescence microscopy", "Image analysis"],
      tools: ["ImageJ", "Pylon"],
      summary:
        "Using fluorescence microscopy and ImageJ to examine neural activity in Drosophila larvae.",
      thumbnail: "assets/neurophysiology-figure.jpg",
      thumbnailAlt: "Fluorescence micrograph of a Drosophila larval neural preparation",
      video: { id: null, duration: null, status: "no recording yet" },
      overview:
        "How can fluorescence microscopy reveal specific neural structures and changes in activity? This course paper examines ion transport and synaptic signaling in transgenic Drosophila larvae.",
      sections: [
        {
          heading: "Imaging and analysis",
          blocks: [
            "The work uses GFP-based labeling and calcium-sensitive fluorescence to examine neural preparations under baseline, stimulated and elevated-potassium conditions. Images captured with a CMOS camera and Pylon software were quantified in ImageJ.",
            {
              figure: {
                src: "assets/neurophysiology-figure.jpg",
                alt: "Fluorescence micrograph of a Drosophila larval neural preparation",
                caption: "Fluorescence imaging of a larval neural preparation.",
                credit: "Course paper"
              }
            }
          ]
        },
        {
          heading: "What I explored",
          blocks: [
            "The analysis connects fluorescence changes with neural excitability and signaling, then weighs optical imaging against electrophysiological recording, including photobleaching, temporal resolution and imaging depth.",
            "Transgenic preparations were provided by Dr. David Deitcher; dissections were performed by Dr. Bruce Johnson and the BIONB 4910 teaching staff."
          ]
        }
      ],
      skills: ["Fluorescence imaging", "Quantitative image analysis", "Scientific writing"],
      links: [{ label: "Read the course paper", href: "assets/neurophysiology-report.pdf" }]
    },

    /* ---------------- More coursework (listed below the grid) ---------- */
    {
      id: 11,
      slug: "thermal-battery",
      page: "projects/thermal-battery.html",
      title: "Olin Hall Thermal Battery",
      organization: "CHEME 3240 · Cornell University",
      timeline: "",
      category: "process",
      archive: true,
      role: "Team project",
      disciplines: ["Energy systems", "Thermal storage"],
      tools: [],
      summary: "Designing a phase change storage system to recover steam waste heat for building heating.",
      thumbnail: "assets/thermal-battery-figure.jpg",
      thumbnailAlt: "Thermal battery design figure",
      thumbnailFit: "contain",
      video: { id: null },
      overview: "Our team proposed a thermal battery to recover waste heat from Olin Hall's steam distribution exhaust and release it when heating is needed.",
      sections: [
        {
          heading: "The approach",
          blocks: [
            "Heat exchanger experiments informed a design using a phase change material and two concentric copper coils. The report evaluates heat transfer, storage capacity, cost and potential emissions reductions.",
            { figure: { src: "assets/thermal-battery-figure.jpg", alt: "Thermal battery design figure", caption: "Thermal battery design.", credit: "Team report" } },
            "A proposed engineering design supported by calculations and experimental analysis; the system has not been presented as an installed facility."
          ]
        }
      ],
      skills: [],
      links: [{ label: "Read the team report", href: "assets/thermal-battery-report.pdf" }]
    },
    {
      id: 12,
      slug: "photys",
      page: "projects/photys.html",
      title: "Biotechnology Strategy",
      organization: "CHEM 2880 · Cornell University",
      timeline: "",
      category: "biomedical",
      archive: true,
      role: "Team analysis",
      disciplines: ["Biotechnology", "Strategy & analysis"],
      tools: [],
      summary: "Evaluating an emerging therapeutic platform through its science, commercial potential and development risks.",
      thumbnail: "assets/photys-figure.jpg",
      thumbnailAlt: "Figure from the biotechnology strategy report",
      thumbnailFit: "contain",
      video: { id: null },
      overview: "Our student team evaluated an emerging biotechnology platform, examining how proximity-induced phosphorylation could translate from molecular research into therapeutic applications.",
      sections: [
        {
          heading: "The approach",
          blocks: [
            "The report examines the underlying science, differentiation, potential applications, competition, manufacturing considerations and risks to form an academic investment recommendation.",
            { figure: { src: "assets/photys-figure.jpg", alt: "Figure from the biotechnology strategy report", caption: "From the team report.", credit: "Team report" } },
            "A course project reflecting the research and assumptions at the time of writing."
          ]
        }
      ],
      skills: [],
      links: [{ label: "Read the team report", href: "assets/photys-report.pdf" }]
    }
  ]
};
