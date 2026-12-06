const urlParams = new URLSearchParams(window.location.search);
const appId = urlParams.get('id');

const detailContent = document.getElementById('app-detail-content');

const appData = projects.find(p => p.id === appId);

if (appData) {
    document.title = `${appData.name} - Ciptacode`;

    detailContent.innerHTML = `
        <div class="detail-header">
            <img src="${appData.logo}" alt="${appData.name} Logo" class="detail-logo" ${appData.noInvert ? 'style="filter: none;"' : ''}>
            <div class="detail-title-area">
                <h1>${appData.name}</h1>
                <div class="tech-stack-large">${appData.tech}</div>
            </div>
        </div>
        
        <div class="detail-body">
            <h3>About This App</h3>
            <p>${appData.longDescription}</p>
        </div>

        <div class="detail-actions">
            <a href="${appData.downloadLink}" class="btn btn-windows" download>
                Download App (Windows Only)
            </a>
            
            <a href="${appData.repo}" target="_blank" class="btn btn-outline">
                < /> View Source Code
            </a>
        </div>
    `;
} else {
    detailContent.innerHTML = `
        <h1>App Not Found</h1>
        <p>Sorry, the application you are looking for does not exist.</p>
        <a href="index.html" class="btn btn-primary">Back to Home</a>
    `;
}