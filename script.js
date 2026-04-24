const jobs = [
    { id: 1, title: "Frontend Dasturchi", company: "Tech Solutions", salary: "$1500-2500", location: "Toshkent", type: "To'liq", emoji: "💻" },
    { id: 2, title: "Marketing Menejer", company: "Brand Group", salary: "$800-1500", location: "Toshkent", type: "To'liq", emoji: "📈" },
    { id: 3, title: "Buxgalter", company: "Finance Corp", salary: "$700-1200", location: "Toshkent", type: "To'liq", emoji: "💰" },
    { id: 4, title: "SMM Mutaxassis", company: "Media Agency", salary: "$600-1000", location: "Toshkent", type: "Qisman", emoji: "📱" },
    { id: 5, title: "Grafik Dizayner", company: "Creative Studio", salary: "$500-800", location: "Toshkent", type: "Qisman", emoji: "🎨" },
    { id: 6, title: "Sotuv Menejeri", company: "Trade Company", salary: "$700-1500", location: "Toshkent", type: "To'liq", emoji: "🤝" }
];

const companies = [
    { id: 1, name: "Tech Solutions", jobs: 25, emoji: "💻" },
    { id: 2, name: "Brand Group", jobs: 18, emoji: "📈" },
    { id: 3, name: "Finance Corp", jobs: 15, emoji: "💰" },
    { id: 4, name: "Media Agency", jobs: 12, emoji: "📱" }
];

function renderJobs() {
    document.getElementById('jobList').innerHTML = jobs.map(j => `
        <div class="job-card">
            <div class="icon">${j.emoji}</div>
            <div class="info">
                <h3>${j.title}</h3>
                <p class="company">${j.company}</p>
                <div class="details">
                    <span><i class="fas fa-map-marker-alt"></i> ${j.location}</span>
                    <span><i class="fas fa-clock"></i> ${j.type}</span>
                </div>
            </div>
            <div class="salary">${j.salary}</div>
            <button class="btn-apply" onclick="apply('${j.title}')">Ariza</button>
        </div>
    `).join('');
}

function renderCompanies() {
    document.getElementById('companyGrid').innerHTML = companies.map(c => `
        <div class="company-card">
            <div class="logo">${c.emoji}</div>
            <h3>${c.name}</h3>
            <p>${c.jobs} ta ish</p>
        </div>
    `).join('');
}

function apply(jobTitle) {
    alert(`${jobTitle} uchun ariza yuborish uchun ro'yxatdan o'ting yoki kirish qiling!`);
}

renderJobs();
renderCompanies();