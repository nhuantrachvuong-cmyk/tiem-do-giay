/* ================================
   紙魂館 • Dynamic Content Loader
   Renders Markdown from CMS
   ================================ */

// ===== MARKDOWN PARSER =====
// Using marked.js library for markdown parsing
const loadMarkdownParser = () => {
    return new Promise((resolve) => {
        if (window.marked) {
            resolve();
            return;
        }
        
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/marked/marked.min.js';
        script.onload = resolve;
        document.head.appendChild(script);
    });
};

// ===== YAML FRONT MATTER PARSER =====
const parseFrontMatter = (content) => {
    const frontMatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
    const match = content.match(frontMatterRegex);
    
    if (!match) {
        return { data: {}, content: content };
    }
    
    const frontMatter = match[1];
    const markdownContent = match[2];
    
    // Simple YAML parser for our use case
    const data = {};
    const lines = frontMatter.split('\n');
    let currentKey = null;
    let currentList = null;
    
    lines.forEach(line => {
        if (line.trim().startsWith('-') && currentList) {
            currentList.push(line.trim().substring(1).trim());
        } else if (line.includes(':')) {
            const [key, ...valueParts] = line.split(':');
            const value = valueParts.join(':').trim();
            currentKey = key.trim();
            
            if (value === '') {
                currentList = [];
                data[currentKey] = currentList;
            } else if (value.startsWith('"') && value.endsWith('"')) {
                data[currentKey] = value.slice(1, -1);
            } else {
                data[currentKey] = value;
            }
        }
    });
    
    return { data, content: markdownContent };
};

// ===== LOAD BLOG POSTS =====
const loadBlogPosts = async () => {
    const blogGrid = document.querySelector('.blog-grid');
    if (!blogGrid) return;
    
    await loadMarkdownParser();
    
    try {
        // In production, this would fetch from your actual posts
        // For now, we'll use the sample post
        const response = await fetch('/_posts/2026-02-05-loi-nguyen-giay-do.md');
        if (!response.ok) throw new Error('Could not load blog posts');
        
        const content = await response.text();
        const { data, content: markdown } = parseFrontMatter(content);
        
        // Clear loading state
        blogGrid.innerHTML = '';
        
        // Create blog post card
        const article = createBlogCard(data, markdown);
        blogGrid.appendChild(article);
        
    } catch (error) {
        console.log('Blog posts not loaded yet - using static content');
        // Keep static content if markdown files don't exist yet
    }
};

// ===== CREATE BLOG CARD =====
const createBlogCard = (data, markdown) => {
    const article = document.createElement('article');
    article.className = 'blog-post';
    
    const excerpt = data.excerpt || marked.parse(markdown).substring(0, 200) + '...';
    const tags = Array.isArray(data.tags) ? data.tags : (data.tags ? data.tags.split(',').map(t => t.trim()) : []);
    
    article.innerHTML = `
        <div class="post-image">
            <div class="image-overlay"></div>
            <img src="${data.image || 'https://placehold.co/600x400/1a0000/8b0000?text=Blog+Post'}" alt="${data.title}">
            <div class="post-label">${data.category || 'Blog'}</div>
        </div>
        <div class="post-content">
            <div class="post-meta">
                <span class="post-date">${formatDate(data.date)}</span>
                <span class="post-category">${data.category || 'Uncategorized'}</span>
            </div>
            <h2 class="post-title">${data.title}</h2>
            <p class="post-excerpt">${excerpt}</p>
            <div class="post-tags">
                ${tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <a href="#" class="post-link" onclick="showFullPost(event, '${data.title}', \`${markdown.replace(/`/g, '\\`')}\`)">
                <span>Đọc Tiếp</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
            </a>
        </div>
    `;
    
    return article;
};

// ===== LOAD CHARACTERS =====
const loadCharacters = async () => {
    const characterGallery = document.querySelector('.characters-gallery');
    if (!characterGallery) return;
    
    await loadMarkdownParser();
    
    try {
        const response = await fetch('/_characters/hong-diep.md');
        if (!response.ok) throw new Error('Could not load characters');
        
        const content = await response.text();
        const { data, content: markdown } = parseFrontMatter(content);
        
        // Clear loading state and add character
        // Keep existing if we're just adding to static content
        const characterCard = createCharacterCard(data, markdown);
        
        // Find if character already exists in static content
        const existingCard = characterGallery.querySelector(`[data-character="${slugify(data.name_vietnamese)}"]`);
        if (existingCard) {
            existingCard.replaceWith(characterCard);
        }
        
    } catch (error) {
        console.log('Characters not loaded yet - using static content');
    }
};

// ===== CREATE CHARACTER CARD =====
const createCharacterCard = (data, markdown) => {
    const card = document.createElement('div');
    card.className = 'character-card';
    card.setAttribute('data-character', slugify(data.name_vietnamese));
    
    const traits = Array.isArray(data.traits) ? data.traits : [];
    const abilities = Array.isArray(data.abilities) ? data.abilities : [];
    
    card.innerHTML = `
        <div class="character-frame">
            <div class="frame-corner tl"></div>
            <div class="frame-corner tr"></div>
            <div class="frame-corner bl"></div>
            <div class="frame-corner br"></div>
            
            <div class="character-image">
                <div class="image-overlay"></div>
                <img src="${data.image}" alt="${data.name_vietnamese}">
                <div class="character-seal">${data.seal_character}</div>
            </div>
            
            <div class="character-info">
                <h2 class="character-name">
                    <span class="name-chinese">${data.name_chinese}</span>
                    <span class="name-vietnamese">${data.name_vietnamese}</span>
                </h2>
                <div class="character-title">${data.title}</div>
                
                <div class="character-stats">
                    <div class="stat">
                        <span class="stat-label">Vai Trò</span>
                        <span class="stat-value">${data.role}</span>
                    </div>
                    <div class="stat">
                        <span class="stat-label">Thuộc Tính</span>
                        <span class="stat-value">${data.attributes}</span>
                    </div>
                </div>
                
                <div class="character-traits">
                    ${traits.map(trait => `<span class="trait">${trait}</span>`).join('')}
                </div>
                
                <button class="expand-button">
                    <span>Xem Chi Tiết</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M19 9l-7 7-7-7"/>
                    </svg>
                </button>
            </div>
        </div>
        
        <div class="character-details">
            <div class="details-section">
                <h3 class="details-title">Tính Cách</h3>
                <p>${data.personality}</p>
            </div>
            
            <div class="details-section">
                <h3 class="details-title">Tiểu Sử</h3>
                <p>${data.biography}</p>
            </div>
            
            <div class="details-section">
                <h3 class="details-title">Năng Lực</h3>
                <ul class="abilities-list">
                    ${abilities.map(ability => `
                        <li><strong>${ability.name || ability}:</strong> ${ability.description || ''}</li>
                    `).join('')}
                </ul>
            </div>
            
            <div class="details-section">
                <h3 class="details-title">Chi Tiết Thêm</h3>
                <div class="markdown-content">${marked.parse(markdown)}</div>
            </div>
        </div>
    `;
    
    return card;
};

// ===== SHOW FULL POST MODAL =====
window.showFullPost = async (event, title, markdown) => {
    event.preventDefault();
    
    await loadMarkdownParser();
    
    const modal = document.createElement('div');
    modal.className = 'post-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        z-index: 10000;
        overflow-y: auto;
        padding: 2rem;
        animation: fadeIn 0.3s ease;
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        max-width: 900px;
        margin: 0 auto;
        background: rgba(26, 0, 0, 0.95);
        border: 2px solid #dc143c;
        border-radius: 20px;
        padding: 3rem;
        position: relative;
    `;
    
    content.innerHTML = `
        <button onclick="this.closest('.post-modal').remove()" style="
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: #8b0000;
            border: 2px solid #dc143c;
            color: #f5e6d3;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.5rem;
            display: flex;
            align-items: center;
            justify-content: center;
        ">×</button>
        <h1 style="font-family: 'Noto Serif SC', serif; color: #dc143c; margin-bottom: 2rem;">${title}</h1>
        <div class="markdown-content" style="color: #f5e6d3; line-height: 1.8;">
            ${marked.parse(markdown)}
        </div>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
};

// ===== UTILITY FUNCTIONS =====
const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
};

const slugify = (text) => {
    return text.toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-');
};

// ===== LOAD ALL CONTENT ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    // Load dynamic content if available
    loadBlogPosts();
    loadCharacters();
    
    console.log('%c✓ Dynamic Content Loader Initialized', 'color: #dc143c; font-weight: bold;');
});

// ===== EXPORT FOR USE IN OTHER SCRIPTS =====
window.cmsLoader = {
    loadBlogPosts,
    loadCharacters,
    parseFrontMatter,
    formatDate,
    slugify
};
