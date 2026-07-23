// BioLaunch Application Logic

// Icons catalog for Link Picker
const PLATFORM_ICONS = [
    { name: 'link', label: 'Default Link' },
    { name: 'instagram', label: 'Instagram' },
    { name: 'youtube', label: 'YouTube' },
    { name: 'twitter', label: 'X / Twitter' },
    { name: 'facebook', label: 'Facebook' },
    { name: 'github', label: 'GitHub' },
    { name: 'linkedin', label: 'LinkedIn' },
    { name: 'twitch', label: 'Twitch' },
    { name: 'message-circle', label: 'WhatsApp' },
    { name: 'mail', label: 'Email' },
    { name: 'phone', label: 'Phone' },
    { name: 'shopping-bag', label: 'Store' },
    { name: 'music-4', label: 'Spotify' },
    { name: 'file-text', label: 'Portfolio' }
];

// Presets Design Themes catalog
const THEMES = [
    {
        id: 'glassmorphism',
        name: 'Frosted Glassmorphism',
        bgStart: '#0f172a',
        bgEnd: '#1e1b4b',
        accent: '#6366f1',
        text: '#ffffff',
        radius: '16px',
        blur: '12px',
        cardBg: 'rgba(255, 255, 255, 0.08)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        previewBg: 'linear-gradient(135deg, #0f172a, #1e1b4b)'
    },
    {
        id: 'cyberpunk',
        name: 'Cyberpunk Neon',
        bgStart: '#0b0f19',
        bgEnd: '#020617',
        accent: '#10b981',
        text: '#00ffcc',
        radius: '0px',
        blur: 'none',
        cardBg: 'rgba(11, 15, 25, 0.9)',
        border: '1px solid #10b981',
        previewBg: 'linear-gradient(135deg, #0b0f19, #020617)'
    },
    {
        id: 'aurora',
        name: 'Aurora Borealis',
        bgStart: '#022c22',
        bgEnd: '#0f172a',
        accent: '#34d399',
        text: '#f0fdf4',
        radius: '20px',
        blur: '24px',
        cardBg: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(52, 211, 153, 0.15)',
        previewBg: 'linear-gradient(135deg, #022c22, #0f172a)'
    },
    {
        id: 'royal',
        name: 'Royal Velvet',
        bgStart: '#1e1b4b',
        bgEnd: '#311042',
        accent: '#f59e0b',
        text: '#fef3c7',
        radius: '12px',
        blur: '8px',
        cardBg: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(245, 158, 11, 0.2)',
        previewBg: 'linear-gradient(135deg, #1e1b4b, #311042)'
    },
    {
        id: 'minimalist-light',
        name: 'Minimalist Light',
        bgStart: '#ffffff',
        bgEnd: '#f8fafc',
        accent: '#0f172a',
        text: '#0f172a',
        radius: '8px',
        blur: 'none',
        cardBg: '#ffffff',
        border: '1px solid #e2e8f0',
        previewBg: 'linear-gradient(135deg, #ffffff, #f8fafc)'
    }
];

// App State
let state = {
    profile: {
        name: 'Jane Doe',
        bio: 'Digital Creator & Product Builder. Here are links to my latest work, socials, and channels.',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    },
    links: [
        { title: 'Read My Latest Blog Post', url: 'https://medium.com', icon: 'file-text', active: true },
        { title: 'Shop My Notion Templates', url: 'https://gumroad.com', icon: 'shopping-bag', active: true },
        { title: 'Subscribe to my YouTube Channel', url: 'https://youtube.com', icon: 'youtube', active: true },
        { title: 'Chat on WhatsApp', url: 'https://wa.me/1234567890', icon: 'message-circle', active: true }
    ],
    seo: {
        title: 'Jane Doe | Creative Director & Product Designer',
        description: 'Check out Jane Doe\'s social channels, portfolio items, and shop collections all in one page.',
        keywords: 'creative, designer, portfolio, links, social channels',
        ogImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
    },
    theme: 'glassmorphism',
    customAesthetics: {
        bgStart: '#0f172a',
        bgEnd: '#1e1b4b',
        accent: '#6366f1',
        text: '#ffffff',
        radius: '16px',
        blur: '12px'
    }
};

// LocalStorage Management
function loadState() {
    const saved = localStorage.getItem('biolaunch_state');
    if (saved) {
        try {
            state = JSON.parse(saved);
        } catch (e) {
            console.error('Error parsing state', e);
        }
    }
}

function saveState() {
    localStorage.setItem('biolaunch_state', JSON.stringify(state));
}

// Tab navigation controller
function initTabs() {
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');
    const tabTitle = document.getElementById('current-tab-title');
    const tabDesc = document.getElementById('current-tab-desc');

    const tabMeta = {
        editor: { title: 'Page Editor', desc: 'Customize your profile layout, information, and links.' },
        themes: { title: 'Themes & Styling', desc: 'Choose a beautiful interface style or customize variables.' },
        seo: { title: 'SEO & Metadata', desc: 'Configure metadata tags so your page is highly searchable on Google.' }
    };

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const tabId = item.getAttribute('data-tab');
            
            navItems.forEach(nav => nav.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            item.classList.add('active');
            document.getElementById(`tab-${tabId}`).classList.add('active');

            tabTitle.textContent = tabMeta[tabId].title;
            tabDesc.textContent = tabMeta[tabId].desc;
        });
    });
}

// Icon Grid picker renderer
function initIconSelector() {
    const grid = document.getElementById('icon-selector-grid');
    grid.innerHTML = '';
    
    PLATFORM_ICONS.forEach(icon => {
        const item = document.createElement('div');
        item.className = 'icon-choice';
        item.setAttribute('data-icon', icon.name);
        item.title = icon.label;
        item.innerHTML = `<i data-lucide="${icon.name}"></i>`;
        
        item.addEventListener('click', () => {
            document.querySelectorAll('.icon-choice').forEach(c => c.classList.remove('active'));
            item.classList.add('active');
        });
        grid.appendChild(item);
    });
}

// Render dynamic themes in the dashboard grid
function renderThemesGrid() {
    const grid = document.getElementById('themes-grid');
    grid.innerHTML = '';

    THEMES.forEach(t => {
        const card = document.createElement('div');
        card.className = `theme-card ${state.theme === t.id ? 'active' : ''}`;
        card.setAttribute('data-theme-id', t.id);
        
        // Dynamic preview styles matching the theme spec
        let cardStyle = `background: ${t.previewBg}; color: ${t.text};`;
        let btnStyle = `background: ${t.cardBg}; border: ${t.border}; color: ${t.text};`;
        if (t.id === 'minimalist-light') {
            btnStyle = `background: #0f172a; color: #ffffff;`;
        }

        card.innerHTML = `
            <div class="theme-preview-box" style="${cardStyle}">
                <div class="theme-btn-preview" style="${btnStyle}"></div>
                <div class="theme-btn-preview" style="${btnStyle}"></div>
            </div>
            <div class="theme-name">${t.name}</div>
        `;

        card.addEventListener('click', () => {
            document.querySelectorAll('.theme-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            state.theme = t.id;
            
            // Sync custom aesthetics with theme variables
            state.customAesthetics.bgStart = t.bgStart;
            state.customAesthetics.bgEnd = t.bgEnd;
            state.customAesthetics.accent = t.accent;
            state.customAesthetics.text = t.text;
            state.customAesthetics.radius = t.radius;
            state.customAesthetics.blur = t.blur;

            updateCustomAestheticsInputs();
            saveState();
            updateMobilePreview();
        });

        grid.appendChild(card);
    });
}

// Update value of inputs in custom overrides box
function updateCustomAestheticsInputs() {
    document.getElementById('custom-bg-color').value = state.customAesthetics.bgStart;
    document.getElementById('custom-bg-text').value = state.customAesthetics.bgStart;
    
    document.getElementById('custom-bg-end').value = state.customAesthetics.bgEnd;
    document.getElementById('custom-bg-end-text').value = state.customAesthetics.bgEnd;
    
    document.getElementById('custom-accent-color').value = state.customAesthetics.accent;
    document.getElementById('custom-accent-text').value = state.customAesthetics.accent;
    
    document.getElementById('custom-text-color').value = state.customAesthetics.text;
    document.getElementById('custom-text-text').value = state.customAesthetics.text;

    document.getElementById('custom-btn-style').value = state.customAesthetics.radius;
    document.getElementById('custom-glassmorphism').value = state.customAesthetics.blur;
}

// Watch inputs in custom aesthetics box
function initCustomAestheticsWatchers() {
    const syncInputs = [
        { pickerId: 'custom-bg-color', textId: 'custom-bg-text', key: 'bgStart' },
        { pickerId: 'custom-bg-end', textId: 'custom-bg-end-text', key: 'bgEnd' },
        { pickerId: 'custom-accent-color', textId: 'custom-accent-text', key: 'accent' },
        { pickerId: 'custom-text-color', textId: 'custom-text-text', key: 'text' }
    ];

    syncInputs.forEach(({ pickerId, textId, key }) => {
        const picker = document.getElementById(pickerId);
        const text = document.getElementById(textId);

        picker.addEventListener('input', () => {
            text.value = picker.value;
            state.customAesthetics[key] = picker.value;
            state.theme = 'custom';
            document.querySelectorAll('.theme-card').forEach(c => c.classList.remove('active'));
            saveState();
            updateMobilePreview();
        });

        text.addEventListener('input', () => {
            picker.value = text.value;
            state.customAesthetics[key] = text.value;
            state.theme = 'custom';
            document.querySelectorAll('.theme-card').forEach(c => c.classList.remove('active'));
            saveState();
            updateMobilePreview();
        });
    });

    document.getElementById('custom-btn-style').addEventListener('change', (e) => {
        state.customAesthetics.radius = e.target.value;
        state.theme = 'custom';
        document.querySelectorAll('.theme-card').forEach(c => c.classList.remove('active'));
        saveState();
        updateMobilePreview();
    });

    document.getElementById('custom-glassmorphism').addEventListener('change', (e) => {
        state.customAesthetics.blur = e.target.value;
        state.theme = 'custom';
        document.querySelectorAll('.theme-card').forEach(c => c.classList.remove('active'));
        saveState();
        updateMobilePreview();
    });
}

// Render the links list in the builder panel
function renderLinksList() {
    const container = document.getElementById('links-container');
    container.innerHTML = '';

    if (state.links.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 30px; color: var(--text-muted);">
                <i data-lucide="help-circle" style="width: 32px; height: 32px; margin-bottom: 8px;"></i>
                <p>No links created yet. Click "Add Link" above.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    state.links.forEach((link, index) => {
        const item = document.createElement('div');
        item.className = `link-item ${link.active ? '' : 'inactive'}`;
        item.innerHTML = `
            <div class="link-drag-handle">
                <i data-lucide="grip-vertical"></i>
            </div>
            <div class="link-icon-circle">
                <i data-lucide="${link.icon || 'link'}"></i>
            </div>
            <div class="link-details">
                <div class="link-title">${link.title}</div>
                <div class="link-url">${link.url}</div>
            </div>
            <div class="link-actions">
                <button class="btn-icon btn-move-up" title="Move Up" ${index === 0 ? 'disabled style="opacity: 0.3;"' : ''}>
                    <i data-lucide="arrow-up"></i>
                </button>
                <button class="btn-icon btn-move-down" title="Move Down" ${index === state.links.length - 1 ? 'disabled style="opacity: 0.3;"' : ''}>
                    <i data-lucide="arrow-down"></i>
                </button>
                <label class="switch-toggle" title="Toggle Active">
                    <input type="checkbox" class="toggle-link-status" ${link.active ? 'checked' : ''}>
                    <span class="slider"></span>
                </label>
                <button class="btn-icon btn-edit-link" title="Edit Link">
                    <i data-lucide="edit"></i>
                </button>
                <button class="btn-icon btn-icon-danger btn-delete-link" title="Delete Link">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        `;

        // Event listener bindings
        item.querySelector('.btn-move-up').addEventListener('click', () => moveLink(index, -1));
        item.querySelector('.btn-move-down').addEventListener('click', () => moveLink(index, 1));
        
        item.querySelector('.toggle-link-status').addEventListener('change', (e) => {
            state.links[index].active = e.target.checked;
            saveState();
            updateMobilePreview();
            renderLinksList();
        });

        item.querySelector('.btn-edit-link').addEventListener('click', () => openLinkModal(index));
        
        item.querySelector('.btn-delete-link').addEventListener('click', () => {
            if (confirm(`Are you sure you want to delete "${link.title}"?`)) {
                state.links.splice(index, 1);
                saveState();
                updateMobilePreview();
                renderLinksList();
            }
        });

        container.appendChild(item);
    });

    lucide.createIcons();
}

// Reordering algorithm
function moveLink(index, direction) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= state.links.length) return;
    
    const temp = state.links[index];
    state.links[index] = state.links[targetIndex];
    state.links[targetIndex] = temp;
    
    saveState();
    updateMobilePreview();
    renderLinksList();
}

// Watch profile details input values
function initProfileWatchers() {
    const nameInput = document.getElementById('profile-name');
    const bioInput = document.getElementById('profile-bio');
    const avatarInput = document.getElementById('profile-avatar-url');
    const avatarPreviewImg = document.getElementById('profile-avatar-preview');
    const avatarFileInput = document.getElementById('profile-avatar-file');

    nameInput.addEventListener('input', (e) => {
        state.profile.name = e.target.value;
        saveState();
        updateMobilePreview();
    });

    bioInput.addEventListener('input', (e) => {
        state.profile.bio = e.target.value;
        saveState();
        updateMobilePreview();
    });

    avatarInput.addEventListener('input', (e) => {
        state.profile.avatarUrl = e.target.value;
        avatarPreviewImg.src = e.target.value;
        saveState();
        updateMobilePreview();
    });

    avatarFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                state.profile.avatarUrl = event.target.result;
                avatarPreviewImg.src = event.target.result;
                avatarInput.value = event.target.result; // Fill the url box with base64 content
                saveState();
                updateMobilePreview();
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Sync SEO inputs
    const seoTitle = document.getElementById('seo-title');
    const seoDesc = document.getElementById('seo-description');
    const seoKeywords = document.getElementById('seo-keywords');
    const ogImage = document.getElementById('og-image-url');

    seoTitle.addEventListener('input', (e) => {
        state.seo.title = e.target.value;
        saveState();
        updateMobilePreview();
    });

    seoDesc.addEventListener('input', (e) => {
        state.seo.description = e.target.value;
        saveState();
        updateMobilePreview();
    });

    seoKeywords.addEventListener('input', (e) => {
        state.seo.keywords = e.target.value;
        saveState();
        updateMobilePreview();
    });

    ogImage.addEventListener('input', (e) => {
        state.seo.ogImage = e.target.value;
        saveState();
        updateMobilePreview();
    });
}

// Link Modal operations
function openLinkModal(index = null) {
    const modal = document.getElementById('link-modal');
    const modalTitle = document.getElementById('link-modal-title');
    const editIndexInput = document.getElementById('edit-link-index');
    const titleInput = document.getElementById('modal-link-title');
    const urlInput = document.getElementById('modal-link-url');
    
    initIconSelector(); // Refresh icon choice bindings
    
    if (index !== null) {
        modalTitle.textContent = "Edit Link Details";
        editIndexInput.value = index;
        titleInput.value = state.links[index].title;
        urlInput.value = state.links[index].url;
        
        // Set active icon in picker
        const activeIcon = state.links[index].icon || 'link';
        const choice = document.querySelector(`.icon-choice[data-icon="${activeIcon}"]`);
        if (choice) choice.classList.add('active');
    } else {
        modalTitle.textContent = "Create New Link";
        editIndexInput.value = "";
        titleInput.value = "";
        urlInput.value = "";
        const defaultChoice = document.querySelector('.icon-choice[data-icon="link"]');
        if (defaultChoice) defaultChoice.classList.add('active');
    }

    modal.classList.add('active');
    lucide.createIcons();
}

function closeLinkModal() {
    const modal = document.getElementById('link-modal');
    modal.classList.remove('active');
}

function saveLinkModal() {
    const editIndex = document.getElementById('edit-link-index').value;
    const title = document.getElementById('modal-link-title').value.trim();
    const url = document.getElementById('modal-link-url').value.trim();
    
    const activeIconEl = document.querySelector('.icon-choice.active');
    const icon = activeIconEl ? activeIconEl.getAttribute('data-icon') : 'link';

    if (!title || !url) {
        alert("Please provide both a Title and a URL address.");
        return;
    }

    // Basic URL validation
    let validUrl = url;
    if (!/^https?:\/\//i.test(url) && !/^mailto:/i.test(url) && !/^tel:/i.test(url)) {
        validUrl = 'https://' + url;
    }

    if (editIndex !== "") {
        // Edit existing
        const idx = parseInt(editIndex);
        state.links[idx].title = title;
        state.links[idx].url = validUrl;
        state.links[idx].icon = icon;
    } else {
        // Create new
        state.links.push({
            title: title,
            url: validUrl,
            icon: icon,
            active: true
        });
    }

    saveState();
    updateMobilePreview();
    renderLinksList();
    closeLinkModal();
}

// Generate the fully compiled output HTML code
function generateExportHtml() {
    const t = state.customAesthetics;
    
    // Select card bg styling based on blur/glassmorphism overrides
    let cardBgStyle = `background: ${THEMES.find(tm => tm.id === state.theme)?.cardBg || 'rgba(255, 255, 255, 0.08)'};`;
    let borderStyle = `border: ${THEMES.find(tm => tm.id === state.theme)?.border || '1px solid rgba(255, 255, 255, 0.15)'};`;
    
    if (state.theme === 'custom') {
        if (t.blur === 'none') {
            cardBgStyle = `background: rgba(255,255,255,0.05);`;
            borderStyle = `border: 1px solid rgba(255,255,255,0.08);`;
        } else {
            cardBgStyle = `background: rgba(255, 255, 255, 0.08); backdrop-filter: blur(${t.blur}); -webkit-backdrop-filter: blur(${t.blur});`;
            borderStyle = `border: 1px solid rgba(255, 255, 255, 0.15);`;
        }
    }

    // Build the links element markup
    const activeLinks = state.links.filter(l => l.active);
    let linksHtml = '';
    
    activeLinks.forEach(link => {
        linksHtml += `
        <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="link-card">
            <div class="link-icon-container">
                <i data-lucide="${link.icon || 'link'}"></i>
            </div>
            <span class="link-label">${link.title}</span>
            <div class="link-arrow">
                <i data-lucide="arrow-right"></i>
            </div>
        </a>`;
    });

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${state.seo.title || state.profile.name}</title>
    
    <!-- SEO Optimization -->
    <meta name="description" content="${state.seo.description}">
    <meta name="keywords" content="${state.seo.keywords}">
    
    <!-- Open Graph Social Cards -->
    <meta property="og:title" content="${state.seo.title || state.profile.name}">
    <meta property="og:description" content="${state.seo.description}">
    <meta property="og:image" content="${state.seo.ogImage}">
    <meta property="og:type" content="website">
    
    <!-- X/Twitter Cards -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${state.seo.title || state.profile.name}">
    <meta name="twitter:description" content="${state.seo.description}">
    <meta name="twitter:image" content="${state.seo.ogImage}">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    
    <!-- Lucide Icons Library -->
    <script src="https://unpkg.com/lucide@latest"></script>

    <!-- Paste direct Meta Pixel / Google Analytics Tag here -->
    <!-- [MOCK: Tracking pixel registered automatically on direct domain] -->

    <style>
        :root {
            --bg-start: ${t.bgStart};
            --bg-end: ${t.bgEnd};
            --accent: ${t.accent};
            --text-color: ${t.text};
            --btn-radius: ${t.radius};
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            background: linear-gradient(135deg, var(--bg-start), var(--bg-end));
            color: var(--text-color);
            font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            padding: 40px 20px;
        }

        .page-wrapper {
            width: 100%;
            max-width: 480px;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
        }

        .avatar-container {
            width: 96px;
            height: 96px;
            border-radius: 50%;
            border: 3px solid var(--accent);
            padding: 4px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.2);
            margin-bottom: 20px;
            overflow: hidden;
        }

        .avatar-container img {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            object-fit: cover;
        }

        .profile-name {
            font-size: 1.5rem;
            font-weight: 800;
            letter-spacing: -0.5px;
            margin-bottom: 8px;
        }

        .profile-bio {
            font-size: 0.95rem;
            opacity: 0.85;
            line-height: 1.6;
            margin-bottom: 32px;
            font-weight: 500;
        }

        .links-container {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 16px;
        }

        .link-card {
            width: 100%;
            display: flex;
            align-items: center;
            padding: 16px 20px;
            text-decoration: none;
            color: var(--text-color);
            ${cardBgStyle}
            ${borderStyle}
            border-radius: var(--btn-radius);
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
        }

        .link-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(to right, transparent, rgba(255, 255, 255, 0.05), transparent);
            transform: translateX(-100%);
            transition: 0.6s;
        }

        .link-card:hover {
            transform: translateY(-3px);
            border-color: var(--accent);
            box-shadow: 0 10px 24px -4px rgba(0, 0, 0, 0.3), 0 0 10px rgba(255, 255, 255, 0.05);
        }

        .link-card:hover::before {
            transform: translateX(100%);
        }

        .link-icon-container {
            width: 38px;
            height: 38px;
            background-color: rgba(255,255,255,0.08);
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--accent);
            margin-right: 16px;
            transition: transform 0.3s ease;
        }

        .link-card:hover .link-icon-container {
            transform: scale(1.1);
            background-color: var(--accent);
            color: white;
        }

        .link-icon-container i {
            width: 18px;
            height: 18px;
        }

        .link-label {
            font-size: 1rem;
            font-weight: 600;
            flex-grow: 1;
            text-align: left;
        }

        .link-arrow {
            opacity: 0.5;
            transition: transform 0.3s ease, opacity 0.3s ease;
        }

        .link-card:hover .link-arrow {
            opacity: 1;
            transform: translateX(4px);
            color: var(--accent);
        }

        .link-arrow i {
            width: 18px;
            height: 18px;
        }

        .footer {
            margin-top: 60px;
            font-size: 0.75rem;
            opacity: 0.4;
            font-weight: 600;
            letter-spacing: 0.5px;
            text-transform: uppercase;
        }
        
        .footer a {
            color: inherit;
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="page-wrapper">
        <div class="avatar-container">
            <img src="${state.profile.avatarUrl}" alt="Avatar">
        </div>
        <h1 class="profile-name">${state.profile.name}</h1>
        <p class="profile-bio">${state.profile.bio}</p>
        
        <div class="links-container">
            ${linksHtml}
        </div>

        <div class="footer">
            Powered by <a href="#" target="_blank">BioLaunch</a>
        </div>
    </div>

    <script>
        // Init Lucide icons
        lucide.createIcons();
    </script>
</body>
</html>`;
}

// Update the source content of the mobile preview iframe dynamically
function updateMobilePreview() {
    const iframe = document.getElementById('mobile-preview-iframe');
    if (!iframe) return;
    
    const previewHtml = generateExportHtml();
    iframe.srcdoc = previewHtml;
}

// Show the Export configuration modal
function openExportModal() {
    const modal = document.getElementById('export-modal');
    const previewArea = document.getElementById('code-snippet-preview');
    const sizeBadge = document.getElementById('export-file-size');

    const htmlContent = generateExportHtml();
    previewArea.textContent = htmlContent;

    // Calculate file size
    const bytes = new Blob([htmlContent]).size;
    const kb = (bytes / 1024).toFixed(1);
    sizeBadge.textContent = `${kb} KB`;

    modal.classList.add('active');
}

function closeExportModal() {
    const modal = document.getElementById('export-modal');
    modal.classList.remove('active');
}

// Download Compiled file to user system local directory
function downloadExportFile() {
    const htmlContent = generateExportHtml();
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'index.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Reset builder values to original defaults
function resetDraft() {
    if (confirm("Are you sure you want to reset all modifications to original defaults?")) {
        localStorage.removeItem('biolaunch_state');
        window.location.reload();
    }
}

// --- Welcome Modal Logic ---
function initWelcomeTabs() {
    const tabs = document.querySelectorAll('.welcome-tab');
    const contents = document.querySelectorAll('.welcome-tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-welcome-tab');

            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            const targetContent = document.getElementById(`welcome-tab-${target}`);
            if (targetContent) {
                targetContent.classList.add('active');
            }

            // Re-run lucide icons inside modal tabs
            lucide.createIcons();
        });
    });
}

function openWelcomeModal() {
    document.getElementById('welcome-modal').classList.add('active');
    lucide.createIcons();
}

function closeWelcomeModal() {
    const modal = document.getElementById('welcome-modal');
    const chk = document.getElementById('chk-dont-show-again');

    if (chk && chk.checked) {
        localStorage.setItem('biolaunch_hide_welcome', 'true');
    }
    modal.classList.remove('active');
}

// Page initialization
window.addEventListener('DOMContentLoaded', () => {
    // 1. Load data
    loadState();

    // 2. Sync page form elements with state
    document.getElementById('profile-name').value = state.profile.name;
    document.getElementById('profile-bio').value = state.profile.bio;
    document.getElementById('profile-avatar-url').value = state.profile.avatarUrl;
    document.getElementById('profile-avatar-preview').src = state.profile.avatarUrl;

    document.getElementById('seo-title').value = state.seo.title;
    document.getElementById('seo-description').value = state.seo.description;
    document.getElementById('seo-keywords').value = state.seo.keywords;
    document.getElementById('og-image-url').value = state.seo.ogImage;

    updateCustomAestheticsInputs();

    // 3. Initialize components
    initTabs();
    renderThemesGrid();
    renderLinksList();
    initProfileWatchers();
    initCustomAestheticsWatchers();
    updateMobilePreview();
    initWelcomeTabs();

    // 4. Bind action buttons
    document.getElementById('btn-add-link').addEventListener('click', () => openLinkModal());
    document.getElementById('btn-save-link').addEventListener('click', saveLinkModal);
    document.getElementById('btn-export').addEventListener('click', openExportModal);
    document.getElementById('btn-export-top').addEventListener('click', openExportModal);
    document.getElementById('btn-download-file').addEventListener('click', downloadExportFile);
    document.getElementById('btn-reset').addEventListener('click', resetDraft);

    document.querySelectorAll('.btn-close-modal').forEach(btn => {
        btn.addEventListener('click', closeExportModal);
    });

    document.querySelectorAll('.btn-close-link-modal').forEach(btn => {
        btn.addEventListener('click', closeLinkModal);
    });

    // Welcome modal auto-open on first visit
    const hideWelcome = localStorage.getItem('biolaunch_hide_welcome');
    if (!hideWelcome) {
        openWelcomeModal();
    }

    // Sidebar info / tutorial buttons both open the welcome modal
    document.getElementById('btn-welcome-trigger').addEventListener('click', () => {
        openWelcomeModal();
    });
    document.getElementById('btn-tour').addEventListener('click', () => {
        openWelcomeModal();
        // Auto-switch to "How to Use" tab when clicking Tutorial Tour
        document.querySelectorAll('.welcome-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.welcome-tab-content').forEach(c => c.classList.remove('active'));
        document.querySelector('[data-welcome-tab="howto"]').classList.add('active');
        document.getElementById('welcome-tab-howto').classList.add('active');
        lucide.createIcons();
    });

    document.querySelectorAll('.btn-close-welcome').forEach(btn => {
        btn.addEventListener('click', closeWelcomeModal);
    });

    // Initialize Lucide Dashboard Icons
    lucide.createIcons();
});



