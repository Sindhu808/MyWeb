// Dummy Data for Companies
const companies = [
    {
        id: 1,
        name: "Google",
        role: "Software Engineer",
        package: "12 LPA",
        minCgpa: 8.5,
        backlogsAllowed: 0,
        logo: "G",
        type: "Product"
    },
    {
        id: 2,
        name: "Microsoft",
        role: "Associate Consultant",
        package: "11 LPA",
        minCgpa: 8.0,
        backlogsAllowed: 0,
        logo: "M",
        type: "Product"
    },
    {
        id: 3,
        name: "TCS Digital",
        role: "System Engineer",
        package: "7.5 LPA",
        minCgpa: 7.0,
        backlogsAllowed: 1,
        logo: "T",
        type: "Service"
    },
    {
        id: 4,
        name: "Infosys Power",
        role: "Specialist Programmer",
        package: "8 LPA",
        minCgpa: 6.5,
        backlogsAllowed: 0,
        logo: "I",
        type: "Service"
    },
    {
        id: 5,
        name: "Accenture",
        role: "App Development Assoc",
        package: "4.5 LPA",
        minCgpa: 6.0,
        backlogsAllowed: 1,
        logo: "A",
        type: "Service"
    },
    {
        id: 6,
        name: "Amazon",
        role: "SDE I",
        package: "14 LPA",
        minCgpa: 8.0,
        backlogsAllowed: 0,
        logo: "Am",
        type: "Product"
    }
];

// App State
const state = {
    companies: companies,
    user: null
};

// DOM Elements
const companiesGrid = document.getElementById('companiesGrid');
const registrationForm = document.getElementById('registrationForm');
const skillInput = document.getElementById('skillInput');
const skillsTags = document.getElementById('skillsTags');
const checkBtn = document.getElementById('checkBtn');
const checkCgpaInput = document.getElementById('checkCgpa');
const eligibilityResults = document.getElementById('eligibilityResults');

// Skill Tags Management
let skills = [];

function init() {
    renderCompanies(state.companies);
    setupEventListeners();
    setupAnimations();
}

function setupEventListeners() {
    // Navigation Smooth Scroll (handled by CSS, but added for robust fallback if needed)
    
    // Skill Input
    skillInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const val = this.value.trim();
            if (val && !skills.includes(val)) {
                skills.push(val);
                renderSkills();
                this.value = '';
            }
        }
    });

    // Registration Form
    registrationForm.addEventListener('submit', handleRegistration);

    // Eligibility Check
    checkBtn.addEventListener('click', checkEligibility);
}

function renderSkills() {
    skillsTags.innerHTML = skills.map(skill => `
        <span class="tag">
            ${skill} <i class="fa-solid fa-times" onclick="removeSkill('${skill}')"></i>
        </span>
    `).join('');
}

window.removeSkill = (skill) => {
    skills = skills.filter(s => s !== skill);
    renderSkills();
};

function renderCompanies(list) {
    if (!companiesGrid) return;
    
    const html = list.map(company => `
        <div class="company-card animate-up">
            <div class="company-header">
                <div class="company-logo">${company.logo}</div>
                <span class="company-badge">${company.type}</span>
            </div>
            <h3 class="company-role">${company.role}</h3>
            <div class="company-name">${company.name}</div>
            
            <div class="company-details">
                <div class="detail-item">
                    <span>Package</span>
                    <strong>${company.package}</strong>
                </div>
                <div class="detail-item">
                    <span>Min CGPA</span>
                    <strong>${company.minCgpa}</strong>
                </div>
                <div class="detail-item">
                    <span>Backlogs Details</span>
                    <strong>${company.backlogsAllowed === 0 ? 'None' : 'Max ' + company.backlogsAllowed}</strong>
                </div>
            </div>

            <div class="company-actions">
                <span style="font-size: 0.8rem; color: #64748B;">Full-time</span>
                <a href="#" class="apply-link">Apply Now <i class="fa-solid fa-arrow-right"></i></a>
            </div>
        </div>
    `).join('');

    companiesGrid.innerHTML = html;
}

function handleRegistration(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('fullName').value,
        rollNo: document.getElementById('rollNo').value,
        cgpa: parseFloat(document.getElementById('cgpa').value),
        skills: skills
    };

    // Simulate API call
    const btn = registrationForm.querySelector('button[type="submit"]');
    const originalText = btn.innerText;
    btn.innerText = 'Registering...';
    btn.disabled = true;

    setTimeout(() => {
        btn.innerText = 'Success!';
        btn.style.backgroundColor = '#10B981';
        
        alert(`Registration Successful for ${formData.name}!\nYou can now apply to relevant companies.`);
        
        // Reset form
        registrationForm.reset();
        skills = [];
        renderSkills();
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.disabled = false;
            btn.style.backgroundColor = '';
        }, 2000);
    }, 1500);
}

function checkEligibility() {
    const cgpa = parseFloat(checkCgpaInput.value);
    
    if (isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
        alert("Please enter a valid CGPA between 0 and 10");
        return;
    }

    const eligibleCompanies = companies.filter(c => c.minCgpa <= cgpa);
    
    if (eligibleCompanies.length === 0) {
        eligibilityResults.innerHTML = `
            <div style="text-align: center; color: #64748B;">
                <p>No companies found matching your criteria strictly based on CGPA.</p>
                <p>Keep improving! 💪</p>
            </div>
        `;
    } else {
        eligibilityResults.innerHTML = `
            <h3 style="margin-bottom: 1rem;">You are eligible for ${eligibleCompanies.length} companies:</h3>
            ${eligibleCompanies.map(c => `
                <div class="eligible-company-item">
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <div class="company-logo" style="width: 40px; height: 40px; font-size: 1rem;">${c.logo}</div>
                        <div>
                            <strong>${c.name}</strong>
                            <div style="font-size: 0.8rem; color: #64748B;">${c.role}</div>
                        </div>
                    </div>
                    <span class="status-check"><i class="fa-solid fa-check"></i> Eligible</span>
                </div>
            `).join('')}
        `;
    }
}

function setupAnimations() {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', init);
