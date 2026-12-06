const projectList = document.getElementById('project-list');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-app');

let activeCategory = 'All';
let searchQuery = '';

function renderProjects() {
    projectList.innerHTML = '';

    const filtered = projects.filter(project => {
        const matchesCategory =
            activeCategory === 'All' || project.category === activeCategory;
        const q = searchQuery.toLowerCase();
        const matchesSearch =
            project.name.toLowerCase().includes(q) ||
            project.description.toLowerCase().includes(q) ||
            project.tech.toLowerCase().includes(q);
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        projectList.innerHTML = `
            <div class="empty-state">
                <p>No applications found matching "${searchQuery}".</p>
            </div>
        `;
        return;
    }

    filtered.forEach(project => {
        const card = document.createElement('div');
        card.className = 'card';

        const badgeHtml = project.badge
            ? `<span class="app-badge">${project.badge}</span>`
            : '';

        card.innerHTML = `
            <div class="card-top">
                <img src="${project.logo}" alt="${project.name} Logo" class="project-logo">
                ${badgeHtml}
            </div>
            <h3>${project.name}</h3>
            <p>${project.description}</p>
            <div class="tech-stack">${project.tech}</div>
            <div class="card-links">
                <a href="project.html?id=${project.id}" class="btn-detail">Download Here!</a>
                <a href="${project.repo}" target="_blank">Source Code</a>
            </div>
        `;

        projectList.appendChild(card);
    });
}

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.filter;
        renderProjects();
    });
});

if (searchInput) {
    searchInput.addEventListener('input', e => {
        searchQuery = e.target.value.trim();
        renderProjects();
    });
}

renderProjects();