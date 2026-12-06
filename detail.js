const urlParams = new URLSearchParams(window.location.search);
let currentAppId = urlParams.get('id') || (projects[0] ? projects[0].id : null);

const detailContent = document.getElementById('app-detail-content');
const appSwitcher = document.getElementById('app-switcher');

function populateAppSwitcher(selectedId) {
    if (!appSwitcher) return;
    appSwitcher.innerHTML = projects
        .map(
            p =>
                `<option value="${p.id}" ${p.id === selectedId ? 'selected' : ''}>${p.name}</option>`
        )
        .join('');
}

function renderAppDetail(appId) {
    const appData = projects.find(p => p.id === appId);

    if (appData) {
        document.title = `${appData.name} - Ciptacode`;
        const newUrl = `${window.location.pathname}?id=${appData.id}`;
        window.history.replaceState({}, '', newUrl);

        detailContent.innerHTML = `
            <div class="detail-header">
                <img src="${appData.logo}" alt="${appData.name} Logo" class="detail-logo">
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
                    &lt; /&gt; View Source Code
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
}

if (appSwitcher) {
    populateAppSwitcher(currentAppId);
    appSwitcher.addEventListener('change', e => {
        currentAppId = e.target.value;
        renderAppDetail(currentAppId);
    });
}

renderAppDetail(currentAppId);