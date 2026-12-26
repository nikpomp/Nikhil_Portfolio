// Portfolio Data for Nikhil Yadav
const data = {
    personal: {
        name: "Nikhil Yadav",
        title: "AI Engineer | LLM Applications, RAG and Python Backends",
        university: "Shri Ramswaroop Memorial University, Lucknow, India",
        degree: "B. Tech in Computer Science (2022 - 2026)",
        location: "Bengaluru, India",
        phone: "+91-7518987201",
        email: "nikhil3nika@gmail.com",
        github: "https://github.com/nikpomp",
        githubUsername: "@nikpomp",
        linkedin: "https://www.linkedin.com/in/nik0096/",
        linkedinUsername: "in/nik0096",
        leetcode: "https://leetcode.com/u/UNK17/",
        leetcodeUsername: "u/UNK17",
        summary: "Computer Science graduate who builds LLM applications in Python with FastAPI and PostgreSQL. Focused on what makes AI features dependable: evaluation on held-out data, checks on model output, and human approval for risky actions."
    },
    goals: [
        {
            "name": "LLM Applications",
            "desc": "Tool-calling agents and RAG with checked output",
            "color": "#00F2FE"
        },
        {
            "name": "Evaluation",
            "desc": "Measuring AI features on held-out data",
            "color": "#4FACFE"
        },
        {
            "name": "Python Backends",
            "desc": "Reliable APIs with FastAPI and PostgreSQL",
            "color": "#a8e6cf"
        }
    ],
    skillsCategories: [
        {
            "category": "AI & LLMs",
            "icon": "🤖",
            "skills": [
                "LLM APIs",
                "Tool calling",
                "Structured output",
                "RAG",
                "Hybrid search",
                "Embeddings",
                "Evaluation",
                "scikit-learn",
                "NumPy"
            ]
        },
        {
            "category": "Languages",
            "icon": "💻",
            "skills": [
                "Python",
                "SQL",
                "TypeScript",
                "JavaScript"
            ]
        },
        {
            "category": "Backend",
            "icon": "⚙️",
            "skills": [
                "FastAPI",
                "Pydantic",
                "SQLAlchemy",
                "PostgreSQL",
                "MySQL",
                "REST APIs"
            ]
        },
        {
            "category": "Tools",
            "icon": "🛠️",
            "skills": [
                "pytest",
                "Git",
                "GitHub Actions",
                "Docker"
            ]
        }
    ],
    experience: [
        {
            role: "Software Development Intern",
            company: "Hubble Mind",
            duration: "Jun 2023 - Aug 2023",
            location: "Remote / India",
            highlights: [
                "Designed and maintained MySQL databases for client project records.",
                "Worked with engineers on backend data workflows and reporting for internal tools."
            ]
        }
    ],
    projects: [
        {
            "id": "invoice-agent",
            "title": "Invoice Agent",
            "tagline": "Invoice checking with human approval",
            "category": "LLM Agent",
            "highlights": [
                "Extracts fields from PDF invoices, checks them against purchase orders and queues them for human approval.",
                "The tool-calling agent has read-only lookups, so instructions hidden in an invoice cannot trigger a payment.",
                "Code checks flag values missing from the source PDF, wrong totals, duplicates and invalid GSTINs.",
                "On unseen synthetic layouts, Gemini read every field correctly on 30 invoices, while hand-written rules got 9.5% of fields."
            ],
            "tech": [
                "Python",
                "FastAPI",
                "PostgreSQL",
                "LLM tool calling",
                "pytest"
            ],
            "url": "https://github.com/nikpomp/invoice-agent"
        },
        {
            "id": "docs-qa",
            "title": "Docs Q&A",
            "tagline": "Answers backed by exact quotes",
            "category": "RAG",
            "highlights": [
                "Hybrid retrieval merges keyword and vector rankings with reciprocal rank fusion.",
                "Measured on 35 labelled questions over 520 passages: right passage in the top five for 77%, against 60% for keyword search alone.",
                "Verifies every quote against its source. With Gemini, it refused all 10 unanswerable questions and answered 25 of 35 answerable ones."
            ],
            "tech": [
                "Python",
                "FastAPI",
                "PostgreSQL full-text search",
                "scikit-learn"
            ],
            "url": "https://github.com/nikpomp/docs-qa"
        },
        {
            "id": "event-ticket-booking",
            "title": "Event Ticket Booking",
            "tagline": "Full-stack booking app",
            "category": "Backend / Full-Stack",
            "highlights": [
                "Search, book and cancel tickets, with JWT login and separate admin tools.",
                "Row locks prevent overselling, proven by concurrency tests.",
                "72 backend tests with 99% line coverage."
            ],
            "tech": [
                "Python",
                "FastAPI",
                "PostgreSQL",
                "React"
            ],
            "url": "https://github.com/nikpomp/event-ticket-booking"
        }
    ],
    education: [
        {
            degree: "B. Tech in Computer Science",
            institution: "Shri Ramswaroop Memorial University, Lucknow, India",
            duration: "2022 - 2026",
            status: "Graduated",
            details: "Core focus on Software Engineering, AI & Database Systems."
        },
        {
            degree: "Secondary & Higher Secondary Education (CBSE)",
            institution: "Lucknow Public School, Lucknow, India",
            duration: "Completed",
            status: "Graduated",
            details: "Focused on Physics, Chemistry, Mathematics, and Computer Science."
        }
    ],
    coursework: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks",
        "Machine Learning",
        "Software Engineering"
    ],
    leadership: [
        "Smart India Hackathon participant (drone-based ET sensing).",
        "Member, Tech Fusion Club.",
        "Coordinator, Sports Club."
    ],
    planets: [
        {
            name: "Sun (Profile)",
            color: "#ffd700",
            size: 80,
            milestones: [
                { title: "Nikhil Yadav", desc: "AI Engineer | LLM Applications, RAG and Python Backends" },
                { title: "Location", desc: "Bengaluru, India" },
                { title: "Target Roles", desc: "AI Engineer" }
            ],
            skills: [{ name: "LLM Applications" }, { name: "RAG" }, { name: "Python Backends" }]
        },
        {
            name: "Mercury (Skills)",
            color: "#8c7853",
            size: 25,
            distance: 100,
            angle: 0,
            speed: 0.005,
            milestones: [
                { title: "AI", desc: "LLM APIs, tool calling, RAG, hybrid search, embeddings, evaluation" },
                { title: "Languages", desc: "Python, SQL, TypeScript, JavaScript" },
                { title: "Backend", desc: "FastAPI, Pydantic, SQLAlchemy, PostgreSQL, MySQL" }
            ],
            skills: [{ name: "Python" }, { name: "LLM APIs" }, { name: "RAG" }, { name: "FastAPI" }, { name: "PostgreSQL" }],
            moons: [{ name: "Git" }, { name: "VS Code" }]
        },
        {
            name: "Venus (Education)",
            color: "#ffc649",
            size: 30,
            distance: 140,
            angle: 1.5,
            speed: 0.004,
            milestones: [
                { title: "B. Tech CS", desc: "Shri Ramswaroop Memorial University (2022 - 2026)" },
                { title: "High School (CBSE)", desc: "Lucknow Public School, Lucknow" },
                { title: "Coursework", desc: "DSA, DBMS, OS, Networks, ML, Software Engineering" }
            ],
            skills: [{ name: "DSA" }, { name: "DBMS" }, { name: "Operating Systems" }, { name: "Networks" }],
            moons: [{ name: "Problem Solving" }, { name: "Computer Science" }]
        },
        {
            name: "Earth (Internship)",
            color: "#4a90e2",
            size: 35,
            distance: 180,
            angle: 3,
            speed: 0.003,
            milestones: [
                { title: "Hubble Mind", desc: "Software Development Intern (Jun 2023 - Aug 2023)" },
                { title: "MySQL Databases", desc: "Designed and maintained databases for client project records." },
                { title: "Data Workflows", desc: "Worked with engineers on reporting for internal tools." }
            ],
            skills: [{ name: "MySQL" }, { name: "Database Design" }, { name: "Query Optimization" }, { name: "Backend" }],
            moons: [{ name: "Teamwork" }, { name: "Reporting" }, { name: "Client Systems" }]
        },
        {
            name: "Mars (Invoice Agent)",
            color: "#cd5c5c",
            size: 28,
            distance: 220,
            angle: 4.5,
            speed: 0.002,
            milestones: [
                { title: "Human Approval", desc: "Checks PDF invoices against purchase orders. Only a person can approve." },
                { title: "Safe Tool Calling", desc: "The agent is limited to read-only lookups." },
                { title: "Evaluation", desc: "120 synthetic invoices, including layouts held out from development." }
            ],
            skills: [{ name: "LLM tool calling" }, { name: "FastAPI" }, { name: "PostgreSQL" }],
            moons: [{ name: "Evaluation" }, { name: "Human approval" }]
        },
        {
            name: "Jupiter (Docs Q&A)",
            color: "#d8ca9d",
            size: 55,
            distance: 280,
            angle: 6,
            speed: 0.0015,
            milestones: [
                { title: "Hybrid Retrieval", desc: "Merges keyword and vector rankings with reciprocal rank fusion." },
                { title: "Verified Quotes", desc: "Checks each quote against its source and refuses unsupported answers." },
                { title: "Measured", desc: "Right passage in the top five for 77% of 35 test questions." }
            ],
            skills: [{ name: "RAG" }, { name: "Hybrid search" }, { name: "scikit-learn" }],
            moons: [{ name: "Citations" }, { name: "Evaluation" }]
        },
        {
            name: "Saturn (Ticketing)",
            color: "#fad5a5",
            size: 50,
            distance: 340,
            angle: 7.5,
            speed: 0.001,
            milestones: [
                { title: "Event Ticket Booking", desc: "Full-stack booking app that prevents overselling." },
                { title: "Tested", desc: "72 backend tests with 99% line coverage." }
            ],
            skills: [{ name: "React" }, { name: "FastAPI" }, { name: "PostgreSQL" }],
            moons: [{ name: "Concurrency" }, { name: "Testing" }]
        },
        {
            name: "Uranus (Activities)",
            color: "#4fd0e7",
            size: 42,
            distance: 400,
            angle: 9,
            speed: 0.0008,
            milestones: [
                { title: "Smart India Hackathon", desc: "Participant (drone-based ET sensing)." },
                { title: "Clubs", desc: "Member, Tech Fusion Club. Coordinator, Sports Club." }
            ],
            skills: [{ name: "Leadership" }, { name: "Event Planning" }, { name: "Collaboration" }],
            moons: [{ name: "Cross-Functional" }, { name: "Community" }]
        },
        {
            name: "Neptune (Target Roles)",
            color: "#4166f5",
            size: 40,
            distance: 460,
            angle: 10.5,
            speed: 0.0005,
            milestones: [
                { title: "AI Engineer", desc: "LLM applications, RAG and agents." },
                { title: "Focus", desc: "AI features that are measured, checked and safe to use." }
            ],
            skills: [{ name: "LLM Applications" }, { name: "RAG" }, { name: "Evaluation" }],
            moons: [{ name: "Learning" }, { name: "Building" }]
        }
    ]
};

// Global State
let currentScreen = 'showcase';
let detailedScene, detailedCamera, detailedRenderer;
let meteors = [];
let meteorInterval;
let audioCtx = null;
let isAudioPlaying = false;
let osc1, osc2, gainNode;
let mousePos = { x: 0, y: 0 };

// Initialize on Load
window.addEventListener('DOMContentLoaded', () => {
    populateShowcaseData();
    initEventListeners();
    initConstellationBackground();
});

// Web Audio API Cosmic Ambience Generator
function toggleAudioAmbience() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    const label = document.getElementById('soundLabel');

    if (isAudioPlaying) {
        if (gainNode) gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.5);
        setTimeout(() => {
            if (osc1) osc1.stop();
            if (osc2) osc2.stop();
            isAudioPlaying = false;
        }, 500);
        if (label) label.textContent = 'Sound Off';
    } else {
        audioCtx.resume();
        osc1 = audioCtx.createOscillator();
        osc2 = audioCtx.createOscillator();
        gainNode = audioCtx.createGain();

        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(110, audioCtx.currentTime); // A2 chord
        
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(164.81, audioCtx.currentTime); // E3 fifth interval

        osc1.frequency.exponentialRampToValueAtTime(108, audioCtx.currentTime + 4);
        
        gainNode.gain.setValueAtTime(0.0001, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.05, audioCtx.currentTime + 2);

        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc1.start();
        osc2.start();
        isAudioPlaying = true;
        if (label) label.textContent = 'Cosmic Synth On 🎶';
    }
}

// Populate Modern Showcase UI
function populateShowcaseData() {
    const skillsGrid = document.getElementById('showcaseSkillsGrid');
    if (skillsGrid) {
        skillsGrid.innerHTML = '';
        data.skillsCategories.forEach(cat => {
            const card = document.createElement('div');
            card.className = 'glass-card skill-category-card';
            card.innerHTML = `
                <div class="category-header">
                    <span class="category-icon">${cat.icon}</span>
                    <h3>${cat.category}</h3>
                </div>
                <div class="skills-pill-list">
                    ${cat.skills.map(s => `<span class="skill-badge">${s}</span>`).join('')}
                </div>
            `;
            skillsGrid.appendChild(card);
        });
    }

    const expContainer = document.getElementById('showcaseExperience');
    if (expContainer) {
        expContainer.innerHTML = '';
        data.experience.forEach(exp => {
            const card = document.createElement('div');
            card.className = 'glass-card experience-card';
            card.innerHTML = `
                <div class="exp-header">
                    <div>
                        <h3>${exp.role}</h3>
                        <div class="exp-company">${exp.company} • <span class="location">${exp.location}</span></div>
                    </div>
                    <span class="exp-duration">${exp.duration}</span>
                </div>
                <ul class="exp-highlights">
                    ${exp.highlights.map(h => `<li>${h}</li>`).join('')}
                </ul>
            `;
            expContainer.appendChild(card);
        });
    }

    const projectsGrid = document.getElementById('showcaseProjectsGrid');
    if (projectsGrid) {
        projectsGrid.innerHTML = '';
        data.projects.forEach(proj => {
            const card = document.createElement('div');
            card.className = 'glass-card project-card';
            card.innerHTML = `
                <div class="project-category-badge">${proj.category}</div>
                <h3><a href="${proj.url}" target="_blank" rel="noopener" style="color: inherit">${proj.title}</a></h3>
                <p class="project-tagline">${proj.tagline}</p>
                <ul class="project-highlights">
                    ${proj.highlights.map(h => `<li>${h}</li>`).join('')}
                </ul>
                <div class="project-tech-stack">
                    ${proj.tech.map(t => `<span class="tech-pill">${t}</span>`).join('')}
                </div>
                <a class="project-link" href="${proj.url}" target="_blank" rel="noopener">View code on GitHub ↗</a>
            `;
            projectsGrid.appendChild(card);
        });
    }

    const eduContainer = document.getElementById('showcaseEducation');
    if (eduContainer) {
        eduContainer.innerHTML = '';
        data.education.forEach(edu => {
            const card = document.createElement('div');
            card.className = 'glass-card edu-card';
            card.innerHTML = `
                <div class="edu-header">
                    <h3>${edu.degree}</h3>
                    <span class="edu-duration">${edu.duration}</span>
                </div>
                <p class="edu-institution">${edu.institution}</p>
                <p class="edu-details">${edu.details}</p>
            `;
            eduContainer.appendChild(card);
        });
    }

    const courseworkList = document.getElementById('showcaseCoursework');
    if (courseworkList) {
        courseworkList.innerHTML = data.coursework.map(c => `<span class="course-badge">${c}</span>`).join('');
    }

    const leadershipList = document.getElementById('showcaseLeadership');
    if (leadershipList) {
        leadershipList.innerHTML = data.leadership.map(l => `<li>${l}</li>`).join('');
    }
}

// Navigation Handlers
window.showScreen = function(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(screenId);
    if (target) target.classList.add('active');
    currentScreen = screenId;

    if (screenId === 'detailed') {
        initDetailedSolarSystem();
    }
};

function initEventListeners() {
    window.addEventListener('mousemove', (e) => {
        mousePos.x = e.clientX;
        mousePos.y = e.clientY;
    });

    const backBtn = document.getElementById('backBtn');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            showScreen('showcase');
        });
    }

    const closeInfo = document.getElementById('closeInfo');
    if (closeInfo) {
        closeInfo.addEventListener('click', () => {
            document.getElementById('planetInfo').classList.remove('active');
        });
    }

    const menuBtn = document.getElementById('menuBtn');
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            document.getElementById('contentSidebar').classList.add('active');
        });
    }

    const closeSidebar = document.getElementById('closeSidebar');
    if (closeSidebar) {
        closeSidebar.addEventListener('click', () => {
            document.getElementById('contentSidebar').classList.remove('active');
        });
    }

    populateSidebar();
}

function populateSidebar() {
    const container = document.getElementById('sidebarContent');
    if (!container) return;
    container.innerHTML = '';

    data.planets.forEach(planet => {
        const card = document.createElement('div');
        card.className = 'sidebar-planet-card';

        const header = document.createElement('h3');
        const dot = document.createElement('span');
        dot.className = 'planet-dot';
        dot.style.backgroundColor = planet.color;
        header.appendChild(dot);
        header.appendChild(document.createTextNode(planet.name));
        card.appendChild(header);

        if (planet.milestones && planet.milestones.length > 0) {
            const section = document.createElement('div');
            section.className = 'sidebar-section';
            section.innerHTML = '<h4>Highlights & Milestones</h4>';
            planet.milestones.forEach(m => {
                const item = document.createElement('div');
                item.style.fontSize = '0.9rem';
                item.style.marginBottom = '6px';
                item.innerHTML = `<strong style="color:#00F2FE;">${m.title}</strong>: ${m.desc}`;
                section.appendChild(item);
            });
            card.appendChild(section);
        }

        if (planet.skills && planet.skills.length > 0) {
            const section = document.createElement('div');
            section.className = 'sidebar-section';
            section.innerHTML = '<h4>Key Skills & Tech</h4>';
            const skillList = document.createElement('div');
            skillList.style.display = 'flex';
            skillList.style.flexWrap = 'wrap';
            skillList.style.gap = '6px';

            planet.skills.forEach(s => {
                const badge = document.createElement('span');
                badge.style.background = 'rgba(79, 172, 254, 0.2)';
                badge.style.border = '1px solid rgba(79, 172, 254, 0.4)';
                badge.style.padding = '3px 10px';
                badge.style.borderRadius = '12px';
                badge.style.fontSize = '0.8rem';
                badge.style.color = '#fff';
                badge.textContent = s.name;
                skillList.appendChild(badge);
            });
            section.appendChild(skillList);
            card.appendChild(section);
        }

        container.appendChild(card);
    });
}

function showPlanetInfo(planet) {
    const info = document.getElementById('planetInfo');
    if (!info) return;
    document.getElementById('planetName').innerText = planet.name;
    document.getElementById('planetName').style.color = planet.color;

    const milestones = document.getElementById('milestones');
    milestones.innerHTML = '<h3 style="color:#00F2FE; margin-bottom:10px;">Highlights & Milestones</h3>';
    if (planet.milestones) {
        planet.milestones.forEach(m => {
            milestones.innerHTML += `<div class="milestone-item"><h4 style="color:#fff; margin-bottom:4px;">${m.title}</h4><p style="opacity:0.9;">${m.desc}</p></div>`;
        });
    }

    const skills = document.getElementById('planetSkills');
    skills.innerHTML = '<h3 style="color:#4FACFE; margin-top:15px; margin-bottom:10px;">Key Skills & Technologies</h3>';
    if (planet.skills) {
        skills.innerHTML += `<div style="display:flex; flex-wrap:wrap; gap:8px;">${planet.skills.map(s => `<div class="skill-item">${s.name}</div>`).join('')}</div>`;
    }

    info.classList.add('active');
}

// UPGRADED DYNAMIC INTERACTIVE CONSTELLATION & MATRIX CANVAS
function initConstellationBackground() {
    const canvas = document.getElementById('bgConstellationCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Node {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.7;
            this.vy = (Math.random() - 0.5) * 0.7;
            this.radius = Math.random() * 2.2 + 0.8;
            this.baseAlpha = Math.random() * 0.6 + 0.25;
            this.alpha = this.baseAlpha;
            this.hue = Math.random() > 0.5 ? '0, 242, 254' : '123, 97, 255';
        }

        update(time) {
            this.x += this.vx + Math.sin(time * 0.001 + this.y * 0.01) * 0.2;
            this.y += this.vy + Math.cos(time * 0.001 + this.x * 0.01) * 0.2;

            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;

            const dx = mousePos.x - this.x;
            const dy = mousePos.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                this.alpha = Math.min(1, this.baseAlpha + (1 - dist / 150) * 0.5);
            } else {
                this.alpha = this.baseAlpha;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.fillStyle = `rgba(${this.hue}, ${this.alpha})`;
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    const nodeCount = Math.min(Math.floor(window.innerWidth / 10), 140);
    const nodes = Array(nodeCount).fill().map(() => new Node());

    function animate(time) {
        if (currentScreen === 'showcase') {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw Mouse Cursor Aura Glow
            if (mousePos.x > 0 && mousePos.y > 0) {
                const auraGrad = ctx.createRadialGradient(mousePos.x, mousePos.y, 0, mousePos.x, mousePos.y, 220);
                auraGrad.addColorStop(0, 'rgba(0, 242, 254, 0.08)');
                auraGrad.addColorStop(0.5, 'rgba(123, 97, 255, 0.04)');
                auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = auraGrad;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }

            // Connect nearby nodes with constellation lines
            for (let i = 0; i < nodes.length; i++) {
                nodes[i].update(time);
                nodes[i].draw();

                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 140) {
                        const alpha = (1 - dist / 140) * 0.22;
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
                        ctx.lineWidth = 0.8;
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.lineTo(nodes[j].x, nodes[j].y);
                        ctx.stroke();
                    }
                }
            }
        }
        requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
}

// 3D Solar System View
function initDetailedSolarSystem() {
    const canvas = document.getElementById('detailedCanvas');
    if (!canvas) return;

    detailedScene = new THREE.Scene();
    detailedCamera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 5000);
    detailedCamera.position.set(0, 350, 650);
    detailedCamera.lookAt(0, 0, 0);

    detailedRenderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    detailedRenderer.setSize(window.innerWidth, window.innerHeight);
    detailedRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Sun Mesh
    const sunGeo = new THREE.SphereGeometry(60, 32, 32);
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xffd700 });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunMesh.userData = { isSun: true, planetData: data.planets[0] };
    detailedScene.add(sunMesh);

    // Sun Light
    const sunLight = new THREE.PointLight(0xffffff, 2, 2000);
    detailedScene.add(sunLight);
    detailedScene.add(new THREE.AmbientLight(0x404040, 1.5));

    // System Group for Wobble
    const systemGroup = new THREE.Group();
    systemGroup.userData = { isSystemGroup: true, wobbleSpeed: 0.0005, baseTiltX: 0.2, baseTiltZ: 0.1 };
    detailedScene.add(systemGroup);

    // Raycaster for Planet Clicks
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    canvas.onclick = (event) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(mouse, detailedCamera);

        const intersects = raycaster.intersectObjects(systemGroup.children, true);
        if (intersects.length > 0) {
            const hitObj = intersects[0].object;
            if (hitObj.userData.planetData) {
                showPlanetInfo(hitObj.userData.planetData);
            }
        } else {
            const sunIntersect = raycaster.intersectObject(sunMesh);
            if (sunIntersect.length > 0) {
                showPlanetInfo(data.planets[0]);
            }
        }
    };

    // Add Planets
    data.planets.slice(1).forEach(p => {
        const pGeo = new THREE.SphereGeometry(p.size / 2.5, 24, 24);
        const pMat = new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.4 });
        const pMesh = new THREE.Mesh(pGeo, pMat);

        pMesh.userData = {
            planetData: p,
            distance: p.distance,
            speed: p.speed,
            angle: p.angle,
            ovalRatio: 0.85
        };

        // Orbit Line
        const orbitCurve = new THREE.EllipseCurve(0, 0, p.distance, p.distance * 0.85, 0, 2 * Math.PI, false, 0);
        const points = orbitCurve.getPoints(64);
        const orbitGeo = new THREE.BufferGeometry().setFromPoints(points.map(pt => new THREE.Vector3(pt.x, 0, pt.y)));
        const orbitMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.15 });
        const orbitLine = new THREE.Line(orbitGeo, orbitMat);
        systemGroup.add(orbitLine);

        systemGroup.add(pMesh);
    });

    if (meteorInterval) clearInterval(meteorInterval);
    meteorInterval = setInterval(spawnMeteorShower, 4000);

    animateDetailedSolarSystem();
}

function spawnMeteorShower() {
    if (currentScreen !== 'detailed' || !detailedScene) return;

    for (let i = 0; i < 4; i++) {
        const geo = new THREE.CylinderGeometry(0, 1.2, 50, 8);
        geo.rotateX(-Math.PI / 2);
        const mat = new THREE.MeshBasicMaterial({ color: 0x00f2fe, transparent: true, opacity: 0.8 });
        const mesh = new THREE.Mesh(geo, mat);

        const x = (Math.random() - 0.5) * 1200;
        const y = 600 + Math.random() * 200;
        const z = (Math.random() - 0.5) * 1200;

        mesh.position.set(x, y, z);
        const target = new THREE.Vector3(x + (Math.random() - 0.5) * 400, -400, z + (Math.random() - 0.5) * 400);
        mesh.lookAt(target);

        mesh.userData = { velocity: target.sub(mesh.position).normalize().multiplyScalar(18) };
        detailedScene.add(mesh);
        meteors.push(mesh);
    }
}

function animateDetailedSolarSystem() {
    if (currentScreen !== 'detailed' || !detailedRenderer) return;
    requestAnimationFrame(animateDetailedSolarSystem);

    for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.position.add(m.userData.velocity);
        m.material.opacity -= 0.008;
        if (m.position.y < -500 || m.material.opacity <= 0) {
            detailedScene.remove(m);
            meteors.splice(i, 1);
        }
    }

    detailedScene.children.forEach(group => {
        if (group.userData && group.userData.isSystemGroup) {
            group.children.forEach(child => {
                if (child.userData && child.userData.planetData) {
                    child.userData.angle += child.userData.speed;
                    const rX = child.userData.distance;
                    const rZ = child.userData.distance * child.userData.ovalRatio;
                    child.position.x = Math.cos(child.userData.angle) * rX;
                    child.position.z = Math.sin(child.userData.angle) * rZ;
                    child.rotation.y += 0.01;
                }
            });
        }
    });

    detailedRenderer.render(detailedScene, detailedCamera);
}
