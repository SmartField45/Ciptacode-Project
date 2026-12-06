const projectList = document.getElementById('project-list');

projects.forEach(project => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
        <img src="${project.logo}" alt="${project.name} Logo" class="project-logo" ${project.noInvert ? 'style="filter: none;"' : ''}>
        <h3>${project.name}</h3>
        <p>${project.description}</p>
        <div class="tech-stack">${project.tech}</div>
        <div class="card-links">
            <a href="project.html?id=${project.id}" target="_blank" class="btn-detail">Download Here!</a>
            <a href="${project.repo}" target="_blank">Source Code</a>
        </div>
    `;

    projectList.appendChild(card);
});