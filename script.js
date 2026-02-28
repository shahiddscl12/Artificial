// Tool Data
const tools = [
    { id: 1, name: "ChatGPT", category: "AI Writing", link: "https://chat.openai.com", description: "Advanced conversational AI by OpenAI.", pricing: "Freemium", popularity: 100, dateAdded: "2023-01-01", featured: true },
    { id: 2, name: "Midjourney", category: "Image Generation", link: "https://www.midjourney.com", description: "Generate spectacular images from text prompts.", pricing: "Paid", popularity: 98, dateAdded: "2023-02-15", featured: true },
    { id: 3, name: "DALL-E 3", category: "Image Generation", link: "https://openai.com/dall-e-3", description: "OpenAI's image generation model built into ChatGPT.", pricing: "Paid", popularity: 95, dateAdded: "2023-09-01", featured: false },
    { id: 4, name: "Synthesia", category: "Video Generation", link: "https://www.synthesia.io", description: "Create professional AI videos from text in minutes.", pricing: "Paid", popularity: 90, dateAdded: "2022-11-20", featured: true },
    { id: 5, name: "Jasper AI", category: "AI Writing", link: "https://www.jasper.ai", description: "AI copywriter for marketing and blogs.", pricing: "Paid", popularity: 92, dateAdded: "2021-08-10", featured: false },
    { id: 6, name: "Copy.ai", category: "AI Writing", link: "https://www.copy.ai", description: "Generate high-quality copy for your business.", pricing: "Freemium", popularity: 88, dateAdded: "2021-10-05", featured: false },
    { id: 7, name: "Grammarly", category: "AI Writing", link: "https://www.grammarly.com", description: "AI writing assistant for grammar and tone.", pricing: "Freemium", popularity: 99, dateAdded: "2015-01-01", featured: false },
    { id: 8, name: "Notion AI", category: "Productivity", link: "https://www.notion.so/ai", description: "AI integrated directly into your Notion workspace.", pricing: "Paid", popularity: 94, dateAdded: "2023-03-10", featured: true },
    { id: 9, name: "Fireflies.ai", category: "Productivity", link: "https://fireflies.ai", description: "Automate your meeting notes and transcriptions.", pricing: "Freemium", popularity: 85, dateAdded: "2022-05-12", featured: false },
    { id: 10, name: "Descript", category: "Video Editing", link: "https://www.descript.com", description: "All-in-one audio and video editing as easy as a doc.", pricing: "Freemium", popularity: 91, dateAdded: "2020-07-22", featured: false },
    { id: 11, name: "RunwayML", category: "Video Editing", link: "https://runwayml.com", description: "Advance video editing with AI magic tools.", pricing: "Freemium", popularity: 93, dateAdded: "2022-09-18", featured: true },
    { id: 12, name: "Murf AI", category: "Voice Generation", link: "https://murf.ai", description: "Versatile AI voice generator for diverse applications.", pricing: "Paid", popularity: 82, dateAdded: "2021-11-30", featured: false },
    { id: 13, name: "ElevenLabs", category: "Voice Generation", link: "https://elevenlabs.io", description: "Most realistic AI speech software and voice cloning.", pricing: "Freemium", popularity: 96, dateAdded: "2023-01-20", featured: false },
    { id: 14, name: "Canva Magic Design", category: "Design", link: "https://www.canva.com/magic-design", description: "AI design generation within Canva.", pricing: "Freemium", popularity: 97, dateAdded: "2023-04-05", featured: false },
    { id: 15, name: "Adobe Firefly", category: "Image Generation", link: "https://www.adobe.com/sensei/generative-ai/firefly.html", description: "Creative generative AI engine by Adobe.", pricing: "Freemium", popularity: 95, dateAdded: "2023-05-12", featured: false },
    { id: 16, name: "GitHub Copilot", category: "Code Assistant", link: "https://github.com/features/copilot", description: "AI pair programmer that suggests code in your editor.", pricing: "Paid", popularity: 98, dateAdded: "2022-06-21", featured: true },
    { id: 17, name: "Replit Ghostwriter", category: "Code Assistant", link: "https://replit.com/ghostwriter", description: "AI pair programmer integrated into Replit.", pricing: "Paid", popularity: 86, dateAdded: "2022-10-31", featured: false },
    { id: 18, name: "Zapier", category: "Productivity", link: "https://zapier.com", description: "Automate workflows between apps with AI.", pricing: "Freemium", popularity: 93, dateAdded: "2018-01-01", featured: false },
    { id: 19, name: "Make", category: "Productivity", link: "https://www.make.com", description: "Visual platform to design, build, and automate tasks.", pricing: "Freemium", popularity: 89, dateAdded: "2019-02-14", featured: false },
    { id: 20, name: "Beautiful.ai", category: "Design", link: "https://www.beautiful.ai", description: "Presentation maker that designs for you.", pricing: "Paid", popularity: 84, dateAdded: "2021-03-25", featured: false },
    { id: 21, name: "Tome", category: "Design", link: "https://tome.app", description: "Generative storytelling format for presentations.", pricing: "Freemium", popularity: 87, dateAdded: "2022-12-10", featured: false },
    { id: 22, name: "Perplexity AI", category: "Research", link: "https://www.perplexity.ai", description: "AI search engine that provides cited answers.", pricing: "Freemium", popularity: 94, dateAdded: "2023-02-05", featured: false },
    { id: 23, name: "Elicit", category: "Research", link: "https://elicit.org", description: "AI research assistant using language models.", pricing: "Free", popularity: 81, dateAdded: "2022-08-14", featured: false },
    { id: 24, name: "Otter.ai", category: "Productivity", link: "https://otter.ai", description: "Transcribe meetings and generate summaries.", pricing: "Freemium", popularity: 90, dateAdded: "2020-04-12", featured: false },
    { id: 25, name: "AssemblyAI", category: "Voice Generation", link: "https://www.assemblyai.com", description: "Speech-to-text APIs for developers.", pricing: "Paid", popularity: 83, dateAdded: "2021-06-08", featured: false },
    { id: 26, name: "Looka", category: "Design", link: "https://looka.com", description: "AI-powered logo maker and brand identity tool.", pricing: "Paid", popularity: 79, dateAdded: "2019-11-20", featured: false },
    { id: 27, name: "Designs.ai", category: "Design", link: "https://designs.ai", description: "Agency-as-a-service platform for digital design.", pricing: "Paid", popularity: 78, dateAdded: "2020-09-15", featured: false },
    { id: 28, name: "Writesonic", category: "AI Writing", link: "https://writesonic.com", description: "AI writer for SEO blogs and ads.", pricing: "Freemium", popularity: 85, dateAdded: "2021-04-18", featured: false },
    { id: 29, name: "Rytr", category: "AI Writing", link: "https://rytr.me", description: "AI writing assistant that helps you create content fast.", pricing: "Freemium", popularity: 84, dateAdded: "2021-05-22", featured: false },
    { id: 30, name: "Pictory", category: "Video Editing", link: "https://pictory.ai", description: "Automatically create short video snippets from long forms.", pricing: "Paid", popularity: 86, dateAdded: "2021-07-30", featured: false },
    { id: 31, name: "InVideo", category: "Video Editing", link: "https://invideo.io", description: "Create professional videos with AI easily.", pricing: "Freemium", popularity: 88, dateAdded: "2020-10-10", featured: false },
    { id: 32, name: "Lensa AI", category: "Image Generation", link: "https://lensa-ai.com", description: "Photo editing app with AI magic avatars.", pricing: "Paid", popularity: 91, dateAdded: "2022-11-05", featured: false },
    { id: 33, name: "Remini", category: "Image Generation", link: "https://remini.ai", description: "AI photo enhancer to restore old photos.", pricing: "Freemium", popularity: 89, dateAdded: "2019-12-01", featured: false },
    { id: 34, name: "Taskade", category: "Productivity", link: "https://www.taskade.com", description: "AI-powered workspace for remote teams.", pricing: "Freemium", popularity: 82, dateAdded: "2022-01-15", featured: false },
    { id: 35, name: "ClickUp", category: "Productivity", link: "https://clickup.com", description: "Project management with integrated AI assistant.", pricing: "Freemium", popularity: 92, dateAdded: "2023-04-20", featured: false },
    { id: 36, name: "QuillBot", category: "AI Writing", link: "https://quillbot.com", description: "AI-powered paraphrasing tool and grammar checker.", pricing: "Freemium", popularity: 95, dateAdded: "2018-08-08", featured: false },
    { id: 37, name: "DeepL", category: "Productivity", link: "https://www.deepl.com", description: "The world's most accurate AI translator.", pricing: "Freemium", popularity: 96, dateAdded: "2017-08-29", featured: false },
    { id: 38, name: "Gemini", category: "Conversational AI", link: "https://gemini.google.com", description: "Google's direct conversational AI model.", pricing: "Freemium", popularity: 97, dateAdded: "2023-02-06", featured: false },
    { id: 39, name: "Claude", category: "Conversational AI", link: "https://claude.ai", description: "Next-generation AI assistant by Anthropic.", pricing: "Freemium", popularity: 95, dateAdded: "2023-03-14", featured: false },
    { id: 40, name: "Poe", category: "Conversational AI", link: "https://poe.com", description: "Fast, helpful AI chat with multiple models.", pricing: "Freemium", popularity: 88, dateAdded: "2023-02-12", featured: false }
];

// Helper to get domain for clearbit logo
function getDomain(url) {
    try {
        const urlObj = new URL(url);
        return urlObj.hostname.replace('www.', '');
    } catch (e) {
        return '';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    renderFeaturedTools();
    renderAllTools(tools);
    populateCategoryFilter();
    setupEventListeners();
    animateCounters();
}

function renderFeaturedTools() {
    const featuredContainer = document.getElementById('featured-grid');
    if (!featuredContainer) return;
    
    const featuredTools = tools.filter(t => t.featured).slice(0, 6);
    featuredContainer.innerHTML = featuredTools.map(t => createToolCard(t)).join('');
}

function renderAllTools(toolsToRender) {
    const toolsContainer = document.getElementById('tools-grid');
    if (!toolsContainer) return;

    if (toolsToRender.length === 0) {
        toolsContainer.innerHTML = `<div class="no-results">
            <i class="fas fa-search"></i>
            <h3>No tools found</h3>
            <p>Try adjusting your search or filters.</p>
        </div>`;
        return;
    }

    toolsContainer.innerHTML = toolsToRender.map(t => createToolCard(t)).join('');
}

function createToolCard(tool) {
    const domain = getDomain(tool.link);
    const logoUrl = `https://logo.clearbit.com/${domain}?size=80`;
    
    // Fallback initials if logo fails loading
    const initials = tool.name.substring(0, 2).toUpperCase();

    return `
        <div class="tool-card">
            <div class="card-header">
                <div class="tool-logo">
                    <img src="${logoUrl}" alt="${tool.name} Logo" onerror="this.onerror=null; this.src=''; this.parentElement.innerHTML='<div class=\\'logo-fallback\\'>${initials}</div>'">
                </div>
                <div class="tool-badges">
                    <span class="badge category-badge">${tool.category}</span>
                    <span class="badge pricing-badge ${tool.pricing.toLowerCase()}">${tool.pricing}</span>
                </div>
            </div>
            <div class="card-body">
                <h3 class="tool-name">${tool.name}</h3>
                <p class="tool-description">${tool.description}</p>
            </div>
            <div class="card-footer">
                <a href="${tool.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-full">
                    Visit Tool <i class="fas fa-external-link-alt"></i>
                </a>
            </div>
        </div>
    `;
}

function populateCategoryFilter() {
    const categorySelect = document.getElementById('category-filter');
    if (!categorySelect) return;

    const categories = [...new Set(tools.map(t => t.category))].sort();
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        categorySelect.appendChild(option);
    });
}

function setupEventListeners() {
    // Search bars
    const mainSearch = document.getElementById('hero-search');
    const mainSearchBtn = document.getElementById('hero-search-btn');
    const navSearch = document.getElementById('nav-search');

    if (mainSearch) {
        mainSearch.addEventListener('input', handleFilter);
        mainSearchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            handleFilter();
            document.getElementById('all-tools').scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (navSearch) {
        navSearch.addEventListener('input', (e) => {
            if (mainSearch) mainSearch.value = e.target.value;
            handleFilter();
        });
    }

    // Category Buttons on Home
    const featureCategories = document.querySelectorAll('.cat-card');
    featureCategories.forEach(card => {
        card.addEventListener('click', (e) => {
            const cat = e.currentTarget.getAttribute('data-category');
            document.getElementById('category-filter').value = cat;
            handleFilter();
            document.getElementById('all-tools').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Filters and Sort
    const categoryFilter = document.getElementById('category-filter');
    const pricingFilter = document.getElementById('pricing-filter');
    const sortFilter = document.getElementById('sort-filter');

    if (categoryFilter) categoryFilter.addEventListener('change', handleFilter);
    if (pricingFilter) pricingFilter.addEventListener('change', handleFilter);
    if (sortFilter) sortFilter.addEventListener('change', handleFilter);

    // Mobile Menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if(mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

function handleFilter() {
    let filtered = [...tools];
    const searchTerm = (document.getElementById('hero-search')?.value || '').toLowerCase();
    const category = document.getElementById('category-filter')?.value || 'all';
    const pricing = document.getElementById('pricing-filter')?.value || 'all';
    const sort = document.getElementById('sort-filter')?.value || 'popular';

    // Apply Search
    if (searchTerm) {
        filtered = filtered.filter(t => 
            t.name.toLowerCase().includes(searchTerm) || 
            t.description.toLowerCase().includes(searchTerm) ||
            t.category.toLowerCase().includes(searchTerm)
        );
    }

    // Apply Category
    if (category !== 'all') {
        filtered = filtered.filter(t => t.category === category);
    }

    // Apply Pricing
    if (pricing !== 'all') {
        filtered = filtered.filter(t => t.pricing === pricing);
    }

    // Apply Sorting
    switch (sort) {
        case 'popular':
            filtered.sort((a, b) => b.popularity - a.popularity);
            break;
        case 'newest':
            filtered.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
            break;
        case 'alphabetical':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }

    renderAllTools(filtered);
    
    // Update Results count
    const resultsCount = document.getElementById('results-count');
    if (resultsCount) {
        resultsCount.textContent = `Showing ${filtered.length} tools`;
    }
}

// Animate numbers for stats section
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // lower is slower

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText.replace(/,/g, '');
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc).toLocaleString();
                        setTimeout(updateCount, 10);
                    } else {
                        counter.innerText = target.toLocaleString() + (counter.getAttribute('data-suffix') || '');
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        observer.observe(counter);
    });
}
