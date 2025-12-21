
        function generateRoadmap() {
            const time = parseInt(document.getElementById('time-left').value);
            const role = document.getElementById('target-role').value;
            const company = document.getElementById('target-company').value;
            const level = document.getElementById('current-level').value;
            const hours = parseInt(document.getElementById('daily-hours').value);
            const resultDiv = document.getElementById('roadmap-result');

            // Detailed topic database with resources and time estimates
            const detailedTopics = {
                frontend: [
                    {
                        name: "HTML5 & CSS3 Fundamentals",
                        days: 5,
                        description: "Master semantic HTML, Flexbox, Grid, and responsive design",
                        resources: ["MDN Web Docs", "CSS Tricks", "Flexbox Froggy"],
                        projects: ["Build a responsive landing page"]
                    },
                    {
                        name: "JavaScript ES6+ Essentials",
                        days: 7,
                        description: "Arrow functions, destructuring, promises, async/await, modules",
                        resources: ["JavaScript.info", "Eloquent JavaScript"],
                        projects: ["Create interactive DOM projects"]
                    },
                    {
                        name: "React.js Fundamentals",
                        days: 7,
                        description: "Components, props, state, JSX, virtual DOM",
                        resources: ["Official React Docs", "React Tutorial"],
                        projects: ["Todo App with React"]
                    },
                    {
                        name: "React Hooks & Advanced Patterns",
                        days: 6,
                        description: "useState, useEffect, useContext, custom hooks, performance optimization",
                        resources: ["React Hooks Documentation"],
                        projects: ["Weather Dashboard"]
                    },
                    {
                        name: "State Management (Redux/Context)",
                        days: 5,
                        description: "Global state, actions, reducers, middleware",
                        resources: ["Redux Toolkit Docs"],
                        projects: ["E-commerce cart system"]
                    },
                    {
                        name: "Build Tools & Deployment",
                        days: 4,
                        description: "Vite, Webpack basics, Git, GitHub, Vercel/Netlify",
                        resources: ["Vite Guide", "Git Documentation"],
                        projects: ["Deploy portfolio to Vercel"]
                    },
                    {
                        name: "Capstone Project",
                        days: 10,
                        description: "Full-featured React application with routing, API integration, and deployment",
                        resources: ["Your creativity!"],
                        projects: ["Social Media Dashboard or E-commerce Frontend"]
                    }
                ],
                backend: [
                    {
                        name: "Node.js Fundamentals",
                        days: 6,
                        description: "Event loop, modules, npm, file system, streams",
                        resources: ["Node.js Docs", "Node.js Design Patterns"],
                        projects: ["CLI tool with Node"]
                    },
                    {
                        name: "Express.js & REST APIs",
                        days: 7,
                        description: "Routing, middleware, request/response, error handling",
                        resources: ["Express.js Guide"],
                        projects: ["Build a RESTful API"]
                    },
                    {
                        name: "Database Design (SQL & NoSQL)",
                        days: 8,
                        description: "PostgreSQL/MySQL basics, MongoDB, schema design, queries",
                        resources: ["PostgreSQL Tutorial", "MongoDB University"],
                        projects: ["Design database for blog platform"]
                    },
                    {
                        name: "Authentication & Security",
                        days: 6,
                        description: "JWT, bcrypt, OAuth 2.0, session management, HTTPS",
                        resources: ["Auth0 Docs", "OWASP Guidelines"],
                        projects: ["Implement user auth system"]
                    },
                    {
                        name: "Advanced Backend Concepts",
                        days: 7,
                        description: "Caching (Redis), message queues, microservices basics",
                        resources: ["Redis Documentation"],
                        projects: ["Add caching to API"]
                    },
                    {
                        name: "Testing & Documentation",
                        days: 4,
                        description: "Jest, Supertest, API documentation with Swagger",
                        resources: ["Jest Docs", "Swagger Guide"],
                        projects: ["Write tests for your API"]
                    },
                    {
                        name: "Capstone Project",
                        days: 10,
                        description: "Production-ready backend with database, auth, and deployment",
                        resources: ["Railway/Render for deployment"],
                        projects: ["Real-time Chat API or Task Management Backend"]
                    }
                ],
                fullstack: [
                    {
                        name: "Frontend Basics (HTML/CSS/JS)",
                        days: 8,
                        description: "Core web technologies and responsive design",
                        resources: ["FreeCodeCamp", "MDN"],
                        projects: ["Portfolio website"]
                    },
                    {
                        name: "React.js Essentials",
                        days: 8,
                        description: "Components, hooks, routing with React Router",
                        resources: ["React Docs"],
                        projects: ["Multi-page React app"]
                    },
                    {
                        name: "Node.js & Express Backend",
                        days: 8,
                        description: "Server-side JavaScript and API development",
                        resources: ["Node.js Guide"],
                        projects: ["REST API for your frontend"]
                    },
                    {
                        name: "Database Integration",
                        days: 7,
                        description: "Connect frontend to backend with database",
                        resources: ["Prisma ORM", "Mongoose"],
                        projects: ["Full CRUD application"]
                    },
                    {
                        name: "Authentication & State Management",
                        days: 7,
                        description: "User auth, protected routes, global state",
                        resources: ["JWT Guide", "Redux Toolkit"],
                        projects: ["Add login/signup to app"]
                    },
                    {
                        name: "Deployment & DevOps Basics",
                        days: 5,
                        description: "Deploy full stack app, environment variables, CI/CD intro",
                        resources: ["Vercel + Railway", "GitHub Actions"],
                        projects: ["Deploy complete application"]
                    },
                    {
                        name: "Capstone Full Stack Project",
                        days: 12,
                        description: "End-to-end application with all features",
                        resources: ["Your skills combined!"],
                        projects: ["Blog Platform, E-commerce Site, or Social Network"]
                    }
                ],
                datascience: [
                    {
                        name: "Python Programming Basics",
                        days: 6,
                        description: "Syntax, data structures, functions, OOP",
                        resources: ["Python.org Tutorial", "Automate the Boring Stuff"],
                        projects: ["Python automation scripts"]
                    },
                    {
                        name: "NumPy & Pandas",
                        days: 7,
                        description: "Array operations, data manipulation, cleaning",
                        resources: ["Pandas Documentation", "NumPy Quickstart"],
                        projects: ["Analyze CSV datasets"]
                    },
                    {
                        name: "Data Visualization",
                        days: 5,
                        description: "Matplotlib, Seaborn, Plotly for visual insights",
                        resources: ["Seaborn Gallery", "Plotly Docs"],
                        projects: ["Create interactive dashboards"]
                    },
                    {
                        name: "Statistics & Probability",
                        days: 7,
                        description: "Descriptive stats, hypothesis testing, distributions",
                        resources: ["Khan Academy Statistics"],
                        projects: ["Statistical analysis project"]
                    },
                    {
                        name: "Machine Learning Fundamentals",
                        days: 8,
                        description: "Scikit-learn, regression, classification, clustering",
                        resources: ["Scikit-learn Tutorials", "Coursera ML"],
                        projects: ["Build prediction models"]
                    },
                    {
                        name: "SQL for Data Analysis",
                        days: 5,
                        description: "Queries, joins, aggregations, window functions",
                        resources: ["Mode SQL Tutorial", "SQLBolt"],
                        projects: ["Database analysis project"]
                    },
                    {
                        name: "Capstone Data Project",
                        days: 10,
                        description: "End-to-end data analysis with insights and visualization",
                        resources: ["Kaggle Datasets"],
                        projects: ["Kaggle Competition or Real-world Dataset Analysis"]
                    }
                ]
            };

            const companySpecificContent = {
                product: [
                    {
                        name: "DSA: Arrays & Strings",
                        days: 5,
                        description: "Two pointers, sliding window, hash maps - solve 20+ problems",
                        resources: ["LeetCode", "NeetCode Roadmap"],
                        projects: ["Solve LeetCode Easy-Medium problems"]
                    },
                    {
                        name: "DSA: Trees & Graphs",
                        days: 6,
                        description: "DFS, BFS, binary trees, graph traversals - 15+ problems",
                        resources: ["LeetCode Explore", "AlgoExpert"],
                        projects: ["Master tree/graph patterns"]
                    },
                    {
                        name: "DSA: Dynamic Programming",
                        days: 6,
                        description: "1D/2D DP, memoization, tabulation - 10+ problems",
                        resources: ["LeetCode DP Patterns"],
                        projects: ["Solve classic DP problems"]
                    },
                    {
                        name: "System Design Basics",
                        days: 5,
                        description: "Scalability, load balancing, caching, databases at scale",
                        resources: ["System Design Primer", "Grokking System Design"],
                        projects: ["Design Twitter/Instagram"]
                    },
                    {
                        name: "Mock Interviews",
                        days: 3,
                        description: "Practice coding interviews, behavioral questions",
                        resources: ["Pramp", "Interviewing.io"],
                        projects: ["5+ mock interviews"]
                    }
                ],
                service: [
                    {
                        name: "Quantitative Aptitude",
                        days: 4,
                        description: "Time & work, profit & loss, percentages, ratios",
                        resources: ["IndiaBix", "PrepInsta"],
                        projects: ["Solve 100+ aptitude questions"]
                    },
                    {
                        name: "Logical Reasoning",
                        days: 4,
                        description: "Puzzles, blood relations, coding-decoding, series",
                        resources: ["IndiaBix Logical", "Freshersworld"],
                        projects: ["Practice reasoning tests"]
                    },
                    {
                        name: "Verbal Ability",
                        days: 3,
                        description: "Grammar, vocabulary, comprehension, sentence correction",
                        resources: ["Grammarly Blog", "Verbal Ability Tests"],
                        projects: ["Improve English skills"]
                    },
                    {
                        name: "Basic Coding (Arrays/Strings)",
                        days: 5,
                        description: "Simple programming problems for service-based tests",
                        resources: ["GeeksforGeeks", "HackerRank"],
                        projects: ["Solve 30+ basic problems"]
                    },
                    {
                        name: "Resume & HR Preparation",
                        days: 3,
                        description: "ATS-friendly resume, common HR questions, STAR method",
                        resources: ["Resume templates", "Glassdoor"],
                        projects: ["Perfect your resume"]
                    }
                ],
                startup: [
                    {
                        name: "Build Real-World Project",
                        days: 8,
                        description: "Create a production-ready application solving real problems",
                        resources: ["Product Hunt for ideas"],
                        projects: ["Launch-ready application"]
                    },
                    {
                        name: "Git & GitHub Mastery",
                        days: 3,
                        description: "Version control, branching, PRs, collaboration",
                        resources: ["Git Documentation", "GitHub Learning Lab"],
                        projects: ["Contribute to open source"]
                    },
                    {
                        name: "Cloud Deployment",
                        days: 4,
                        description: "Deploy on AWS/Vercel/Railway, environment variables, CI/CD",
                        resources: ["AWS Free Tier", "Vercel Docs"],
                        projects: ["Deploy your project live"]
                    },
                    {
                        name: "Portfolio & Personal Branding",
                        days: 4,
                        description: "Professional portfolio, LinkedIn optimization, GitHub profile",
                        resources: ["Portfolio examples"],
                        projects: ["Create stunning portfolio"]
                    },
                    {
                        name: "Startup Interview Prep",
                        days: 3,
                        description: "Product thinking, problem-solving, culture fit",
                        resources: ["Y Combinator resources"],
                        projects: ["Research target startups"]
                    }
                ]
            };

            let curriculum = [...detailedTopics[role]];
            let extras = [...companySpecificContent[company]];

            // Adjust curriculum based on skill level
            if (level === 'intermediate') {
                // Skip first topic for intermediate learners
                curriculum = curriculum.slice(1);
            }

            // Calculate total days needed
            let totalDaysNeeded = curriculum.reduce((sum, topic) => sum + topic.days, 0);
            let extraDaysNeeded = extras.reduce((sum, topic) => sum + topic.days, 0);

            // Realistic feasibility check
            let dailyHoursNeeded = (totalDaysNeeded + extraDaysNeeded) / time;
            let feasible = dailyHoursNeeded <= hours;

            let planHTML = `<div class="timeline">`;

            // Header with analysis
            planHTML += `
                <div style="background: #1e293b; padding: 1.5rem; border-radius: 0.75rem; margin-bottom: 2rem; border: 1px solid #334155;">
                    <h3 style="color: #60a5fa; margin-bottom: 1rem;">📋 Your Personalized ${time}-Day ${role.toUpperCase()} Roadmap</h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 1rem;">
                        <div>
                            <p style="color: #94a3b8; font-size: 0.85rem;">Total Topics</p>
                            <p style="color: #f1f5f9; font-size: 1.2rem; font-weight: 600;">${curriculum.length + extras.length}</p>
                        </div>
                        <div>
                            <p style="color: #94a3b8; font-size: 0.85rem;">Estimated Hours</p>
                            <p style="color: #f1f5f9; font-size: 1.2rem; font-weight: 600;">${Math.round((totalDaysNeeded + extraDaysNeeded) * 3)} hrs</p>
                        </div>
                        <div>
                            <p style="color: #94a3b8; font-size: 0.85rem;">Daily Commitment</p>
                            <p style="color: #f1f5f9; font-size: 1.2rem; font-weight: 600;">${hours} hours/day</p>
                        </div>
                        <div>
                            <p style="color: #94a3b8; font-size: 0.85rem;">Feasibility</p>
                            <p style="color: ${feasible ? '#86efac' : '#fca5a5'}; font-size: 1.2rem; font-weight: 600;">${feasible ? '✓ Achievable' : '⚠ Tight Schedule'}</p>
                        </div>
                    </div>
                    ${!feasible ? `<p style="color: #fca5a5; font-size: 0.9rem; margin-top: 0.5rem;">⚠️ Recommendation: Consider extending to ${Math.ceil((totalDaysNeeded + extraDaysNeeded) / hours)} days or increasing daily hours to ${Math.ceil(dailyHoursNeeded)} hours.</p>` : ''}
                </div>
            `;

            // Generate week-by-week breakdown
            let currentDay = 0;
            let weekNumber = 1;
            let allTopics = [...curriculum, ...extras];

            while (currentDay < time && allTopics.length > 0) {
                let weekTopics = [];
                let weekDays = 0;

                // Fill week with topics (max 7 days per week)
                while (weekDays < 7 && allTopics.length > 0) {
                    let topic = allTopics[0];
                    if (weekDays + topic.days <= 7) {
                        weekTopics.push(allTopics.shift());
                        weekDays += topic.days;
                    } else {
                        break;
                    }
                }

                if (weekTopics.length > 0) {
                    planHTML += `
                        <div class="timeline-item">
                            <div class="timeline-content">
                                <h4>Week ${weekNumber}: ${weekTopics.map(t => t.name.split(' ')[0]).join(', ')}</h4>
                                ${weekTopics.map(topic => `
                                    <div style="margin-bottom: 1.5rem; padding: 1rem; background: #0f172a; border-radius: 0.5rem; border-left: 3px solid #3b82f6;">
                                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                                            <h5 style="color: #e2e8f0; margin: 0;">${topic.name}</h5>
                                            <span style="background: #1e40af; color: #93c5fd; padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.75rem; white-space: nowrap;">${topic.days} days</span>
                                        </div>
                                        <p style="color: #94a3b8; font-size: 0.9rem; margin: 0.5rem 0;">${topic.description}</p>
                                        <div style="margin-top: 0.75rem;">
                                            <p style="color: #cbd5e1; font-size: 0.85rem; margin-bottom: 0.25rem;"><strong>📚 Resources:</strong> ${topic.resources.join(', ')}</p>
                                            <p style="color: #cbd5e1; font-size: 0.85rem; margin: 0;"><strong>🎯 Project:</strong> ${topic.projects[0]}</p>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `;

                    currentDay += weekDays;
                    weekNumber++;
                }
            }

            // Final tips
            planHTML += `
                <div style="background: linear-gradient(135deg, #1e3a8a 0%, #1e293b 100%); padding: 1.5rem; border-radius: 0.75rem; margin-top: 2rem; border: 1px solid #3b82f6;">
                    <h4 style="color: #60a5fa; margin-bottom: 1rem;">💡 Pro Tips for Success</h4>
                    <ul style="color: #cbd5e1; font-size: 0.9rem; line-height: 1.8;">
                        <li>🎯 Focus on understanding concepts, not just completing topics</li>
                        <li>📝 Build projects alongside learning - theory + practice = mastery</li>
                        <li>🔄 Review previous topics weekly to reinforce learning</li>
                        <li>👥 Join communities (Discord, Reddit) for doubt-solving</li>
                        <li>📊 Track your progress daily - consistency beats intensity</li>
                        <li>🚀 Deploy your projects publicly - build your portfolio</li>
                    </ul>
                </div>
            `;

            planHTML += `</div>`;
            resultDiv.innerHTML = planHTML;
            resultDiv.style.display = 'block';

            // Smooth scroll to result
            setTimeout(() => {
                resultDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
