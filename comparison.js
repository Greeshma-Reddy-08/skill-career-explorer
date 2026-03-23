let careers = {

    /* ================= TECH ================= */

    "AI Engineer": {
        domain: "Tech",
        responsibilities: [
            "Build AI/ML models",
            "Train neural networks",
            "Deploy AI systems",
            "Optimize model performance"
        ],
        skills: "Python, TensorFlow, Deep Learning",
        salary: 800000,
        growth: 0.25,
        aiRisk: 20,
        aiGrowth: "Very Low Risk – AI expands this role"
    },

    "ML Engineer": {
        domain: "Tech",
        responsibilities: [
            "Develop ML pipelines",
            "Model tuning",
            "Data preprocessing",
            "Model deployment"
        ],
        skills: "Python, Scikit-Learn, MLOps",
        salary: 900000,
        growth: 0.24,
        aiRisk: 25,
        aiGrowth: "Low Risk – AI tools improve efficiency"
    },

    "Data Scientist": {
        domain: "Tech",
        responsibilities: [
            "Analyze complex datasets",
            "Build predictive models",
            "Business insights generation",
            "Experiment design"
        ],
        skills: "Python, Statistics, SQL",
        salary: 1000000,
        growth: 0.23,
        aiRisk: 30,
        aiGrowth: "Moderate – AI automates some analysis"
    },

    "Data Analyst": {
        domain: "Tech",
        responsibilities: [
            "Data visualization",
            "Dashboard creation",
            "Reporting",
            "Trend analysis"
        ],
        skills: "Excel, Power BI, SQL",
        salary: 600000,
        growth: 0.18,
        aiRisk: 55,
        aiGrowth: "Medium Risk – AI automates reporting tasks"
    },

    "Data Engineer": {
        domain: "Tech",
        responsibilities: [
            "Build data pipelines",
            "Database management",
            "ETL processes",
            "Data architecture"
        ],
        skills: "SQL, Spark, Hadoop",
        salary: 950000,
        growth: 0.22,
        aiRisk: 35,
        aiGrowth: "Low Risk – AI needs strong data systems"
    },

    "UX Designer": {
        domain: "Tech",
        responsibilities: [
            "User research",
            "Wireframing",
            "Usability testing",
            "Experience strategy"
        ],
        skills: "Figma, Research, Prototyping",
        salary: 700000,
        growth: 0.17,
        aiRisk: 40,
        aiGrowth: "Moderate – AI assists in research"
    },

    "UI Designer": {
        domain: "Tech",
        responsibilities: [
            "Visual design",
            "Interface design",
            "Brand consistency",
            "Design systems"
        ],
        skills: "Figma, Adobe XD, Creativity",
        salary: 650000,
        growth: 0.16,
        aiRisk: 45,
        aiGrowth: "Moderate – AI tools speed up design"
    },


    /* ================= BUSINESS ================= */

    "Digital Marketer": {
        domain: "Business",
        responsibilities: [
            "SEO & SEM campaigns",
            "Content marketing",
            "Analytics tracking",
            "Paid advertising"
        ],
        skills: "SEO, Google Ads, Analytics",
        salary: 550000,
        growth: 0.20,
        aiRisk: 50,
        aiGrowth: "Medium – AI improves campaign targeting"
    },

    "Social Media Manager": {
        domain: "Business",
        responsibilities: [
            "Content planning",
            "Engagement strategy",
            "Brand communication",
            "Trend monitoring"
        ],
        skills: "Creativity, Analytics, Branding",
        salary: 500000,
        growth: 0.18,
        aiRisk: 60,
        aiGrowth: "Moderate Risk – AI generates content"
    },

    "Product Marketer": {
        domain: "Business",
        responsibilities: [
            "Go-to-market strategy",
            "Product positioning",
            "Customer research",
            "Launch campaigns"
        ],
        skills: "Marketing Strategy, Research",
        salary: 850000,
        growth: 0.21,
        aiRisk: 35,
        aiGrowth: "Low Risk – AI assists in insights"
    },

    "Brand Manager": {
        domain: "Business",
        responsibilities: [
            "Brand strategy",
            "Campaign management",
            "Market positioning",
            "Brand communication"
        ],
        skills: "Branding, Strategy, Creativity",
        salary: 900000,
        growth: 0.22,
        aiRisk: 30,
        aiGrowth: "Low Risk – Creative thinking required"
    },

    "Strategy Consultant": {
        domain: "Business",
        responsibilities: [
            "Business problem solving",
            "Market analysis",
            "Client presentations",
            "Strategic planning"
        ],
        skills: "Analytics, Strategy, Communication",
        salary: 1200000,
        growth: 0.24,
        aiRisk: 25,
        aiGrowth: "Very Low Risk – High human judgment role"
    },

    "Management Consultant": {
        domain: "Business",
        responsibilities: [
            "Operational improvement",
            "Business restructuring",
            "Financial analysis",
            "Client advisory"
        ],
        skills: "Finance, Strategy, Leadership",
        salary: 1100000,
        growth: 0.23,
        aiRisk: 30,
        aiGrowth: "Low Risk – AI assists in research"
    },


    /* ================= ENTERTAINMENT ================= */

    "Animator": {
        domain: "Entertainment",
        responsibilities: [
            "Character animation",
            "Storyboarding",
            "Visual effects",
            "Motion graphics"
        ],
        skills: "Blender, Maya, Creativity",
        salary: 500000,
        growth: 0.19,
        aiRisk: 50,
        aiGrowth: "Medium – AI assists in rendering"
    },

    "Filmmaker": {
        domain: "Entertainment",
        responsibilities: [
            "Script development",
            "Directing",
            "Editing",
            "Production management"
        ],
        skills: "Storytelling, Editing, Creativity",
        salary: 700000,
        growth: 0.20,
        aiRisk: 35,
        aiGrowth: "Low Risk – AI assists in editing"
    },

    "Actor": {
        domain: "Entertainment",
        responsibilities: [
            "Performance",
            "Script interpretation",
            "Character portrayal",
            "Public engagement"
        ],
        skills: "Acting, Expression, Communication",
        salary: 600000,
        growth: 0.18,
        aiRisk: 20,
        aiGrowth: "Very Low Risk – Human emotion critical"
    },

    "Music Producer": {
        domain: "Entertainment",
        responsibilities: [
            "Music composition",
            "Sound mixing",
            "Production management",
            "Creative direction"
        ],
        skills: "Music Software, Creativity",
        salary: 650000,
        growth: 0.21,
        aiRisk: 40,
        aiGrowth: "Moderate – AI assists in music generation"
    },

    "Radio Jockey": {
        domain: "Entertainment",
        responsibilities: [
            "Live hosting",
            "Audience interaction",
            "Content scripting",
            "Voice presentation"
        ],
        skills: "Communication, Voice Modulation",
        salary: 400000,
        growth: 0.15,
        aiRisk: 55,
        aiGrowth: "Medium Risk – AI voice tech emerging"
    }
};

function loadCareers() {
    let domain = document.getElementById("domain").value;

    let career1 = document.getElementById("career1");
    let career2 = document.getElementById("career2");

    career1.innerHTML = "";
    career2.innerHTML = "";

    for (let career in careers) {
        if (careers[career].domain === domain) {
            let option1 = new Option(career, career);
            let option2 = new Option(career, career);
            career1.add(option1);
            career2.add(option2);
        }
    }

    document.getElementById("careerSelection").classList.remove("hidden");
}

let chart;

function compareCareers() {
    let c1 = document.getElementById("career1").value;
    let c2 = document.getElementById("career2").value;

    let careerA = careers[c1];
    let careerB = careers[c2];

    document.getElementById("comparisonSection").classList.remove("hidden");

    document.getElementById("card1").innerHTML = generateCard(c1, careerA);
    document.getElementById("card2").innerHTML = generateCard(c2, careerB);

    generateChart(c1, careerA, c2, careerB);
}

function generateCard(title, data) {
    return `
        <h2>${title}</h2>

        <div class="ai-box">
            <p><strong>AI Risk Level:</strong> ${data.aiRisk}%</p>
            <p><strong>AI Impact:</strong> ${data.aiGrowth}</p>
            <p><strong>Using AI in this role:</strong> Helps automate tasks, improve efficiency, and increase career growth.</p>
        </div>

        <p><strong>Skills Required:</strong> ${data.skills}</p>

        <p><strong>Key Responsibilities:</strong></p>
        <ul>${data.responsibilities.map(r => `<li>${r}</li>`).join("")}</ul>
    `;
}

function generateChart(name1, data1, name2, data2) {
    let ctx = document.getElementById('salaryChart').getContext('2d');

    if (chart) chart.destroy();

    let years = ["Year 1","Year 2","Year 3","Year 4","Year 5"];

    let salary1 = [];
    let salary2 = [];

    for (let i=0; i<5; i++) {
        salary1.push(Math.round(data1.salary * Math.pow(1 + data1.growth, i)));
        salary2.push(Math.round(data2.salary * Math.pow(1 + data2.growth, i)));
    }

    chart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: years,
        datasets: [
            {
                label: name1,
                data: salary1,
                borderColor: '#1f78ff',
                backgroundColor: 'rgba(31,120,255,0.1)',
                tension: 0.4,
                fill: true
            },
            {
                label: name2,
                data: salary2,
                borderColor: '#ff7a18',
                backgroundColor: 'rgba(255,122,24,0.1)',
                tension: 0.4,
                fill: true
            }
        ]
    },
    options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'top',
            align: 'center',
            labels: {
                boxWidth: 40,
                boxHeight: 15,
                padding: 20,
                font: {
                    size: 14,
                    weight: 'bold'
                }
            }
        }
    },
    scales: {
        y: {
            beginAtZero: false
        }
    }
}
});
}