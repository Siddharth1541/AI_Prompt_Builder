
const stepsConfig = [
    {
        id: 1,
        title: "Choose your path!",
        key: "website_type",
        subtitle: "What vision are we bringing to life?",
        categories: [
            {
                name: "Growth & Business",
                desc: "Built for scaling ideas and professional success",
                options: [
                    { label: "Business", desc: "Corporate, agency, consulting", icon: "🏢" },
                    { label: "Law / Legal", desc: "Attorney, law firm, legal", icon: "⚖" },
                    { label: "Real Estate", desc: "Property, listings, agency", icon: "🏠" },
                    { label: "SaaS / Startup", desc: "Product, startup, app landing", icon: "🚀" },
                    { label: "E-Commerce", desc: "Online store, product catalog", icon: "🛒" }
                ]
            },
            {
                name: "Creative & Personal",
                desc: "Showcase your work, talents, and ideas",
                options: [
                    { label: "Portfolio", desc: "Designer, developer, photographer showcase", icon: "🎨" },
                    { label: "Blog / Magazine", desc: "Articles, stories, publications", icon: "📰" },
                    { label: "Photography", desc: "Photo galleries, portfolios, bookings", icon: "📷" },
                    { label: "Restaurant / Cafe", desc: "Menu, booking, cafe services", icon: "🍳" },
                    { label: "Resume / CV", desc: "Professional biography, credentials", icon: "📄" }
                ]
            },
            {
                name: "Interactive & Community",
                desc: "Community, education, events, and bookings",
                options: [
                    { label: "Education", desc: "Online classes, tutorials, courses", icon: "🎓" },
                    { label: "Event / Wedding", desc: "Schedules, invitations, RSVPs", icon: "📅" },
                    { label: "Non-Profit / Charity", desc: "Donations, campaigns, community", icon: "🤝" },
                    { label: "Health / Wellness", desc: "Gym, clinic, wellness studio booking", icon: "🌱" },
                    { label: "Booking / Service", desc: "Appointments, ticket sales, bookings", icon: "🎟" }
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Pick a design style",
        key: "design_style",
        subtitle: "Select the overall aesthetic direction for your website.",
        categories: [
            {
                name: "CLEAN & STRUCTURED",
                options: [
                    { label: "Minimalist", desc: "Clean, whitespace, elegant", icon: "⬜" },
                    { label: "Corporate", desc: "Trust, structure, professional", icon: "👔" },
                    { label: "Swiss", desc: "Grid-heavy, Helvetica, typographic", icon: "CH" },
                    { label: "Flat / Material", desc: "Clean surfaces, subtle elevation", icon: "◼" },
                    { label: "Nordic", desc: "Muted tones, functional, airy", icon: "❄" },
                    { label: "Bento Grid", desc: "Apple-style mixed card sizes", icon: "🍱" },
                    { label: "Japanese / Zen", desc: "Wabi-sabi, muted, asymmetric", icon: "⛩" },
                    { label: "Neomorphism", desc: "Soft UI, embossed, subtle depth", icon: "⚪" },
                    { label: "Luxury", desc: "Premium, serif fonts, gold accents", icon: "✨" }
                ]
            },
            {
                name: "BOLD & DYNAMIC",
                options: [
                    { label: "Dark Modern", desc: "Dark theme, sleek, tech-forward", icon: "🌑" },
                    { label: "Cyberpunk", desc: "Neon glow, futuristic, high contrast", icon: "🌌" },
                    { label: "Brutalist", desc: "Raw, bold, anti-design", icon: "🧱" },
                    { label: "Maximalist", desc: "Bold patterns, layered, vibrant", icon: "🎆" },
                    { label: "Gradient", desc: "Colorful gradients, abstract art", icon: "🎨" },
                    { label: "Playful", desc: "Fun, vibrant, rounded shapes", icon: "🌈" },
                    { label: "Editorial", desc: "Bold headlines, magazine layout", icon: "📰" },
                    { label: "Parallax", desc: "Scroll-driven, layered, immersive", icon: "🌍" },
                    { label: "Terminal", desc: "Monospace, code aesthetic, hacker", icon: "💻" }
                ]
            },
            {
                name: "TEXTURED & THEMED",
                options: [
                    { label: "Glassmorphism", desc: "Frosted glass, blur, translucent", icon: "💎" },
                    { label: "Glasspunk", desc: "Vivid glass layers, colorful depth", icon: "🔮" },
                    { label: "Skeuomorphic", desc: "Realistic textures, physical look", icon: "📓" },
                    { label: "Art Deco", desc: "Geometric, gold lines, 1920s elegance", icon: "💠" },
                    { label: "Bohemian", desc: "Handwritten fonts, warm, eclectic", icon: "🌻" },
                    { label: "Industrial", desc: "Brick, steel, concrete feel", icon: "🏭" },
                    { label: "Vintage Rustic", desc: "Chalkboard, hand-drawn, artisan", icon: "✍" },
                    { label: "Organic", desc: "Earthy, warm, nature-inspired", icon: "🌿" },
                    { label: "Retro", desc: "Vintage, nostalgic, classic vibes", icon: "📼" }
                ]
            }
        ]
    },
    {
        id: 3,
        title: "Choose a color scheme",
        key: "color_scheme",
        type: "color-picker",
        subtitle: "Pick a curated palette or enter your own brand colors below.",
        categories: [
            {
                name: "LIGHT & CLEAN",
                options: [
                    { label: "Classic Blue", colors: ["#ffffff", "#3b82f6", "#1e3a8a", "#eff6ff"] },
                    { label: "Forest Green", colors: ["#ffffff", "#10b981", "#064e3b", "#f8fafc"] },
                    { label: "Ocean Blue", colors: ["#ffffff", "#06b6d4", "#1d4ed8", "#e0f2fe"] },
                    { label: "Modern Teal", colors: ["#ffffff", "#14b8a6", "#0f766e", "#ccfbf1"] },
                    { label: "Monochrome", colors: ["#ffffff", "#1e293b", "#64748b", "#f1f5f9"] },
                    { label: "Soft Blush", colors: ["#ffffff", "#f472b6", "#9d174d", "#fce7f3"] },
                    { label: "Lavender", colors: ["#ffffff", "#a78bfa", "#6d28d9", "#f5f3ff"] },
                    { label: "Nordic Slate", colors: ["#ffffff", "#94a3b8", "#334155", "#f1f5f9"] },
                    { label: "Silver Lining", colors: ["#cbd5e1", "#94a3b8", "#e2e8f0", "#ffffff"] }
                ]
            },
            {
                name: "WARM & EARTHY",
                options: [
                    { label: "Sunset Rose", colors: ["#ffffff", "#f43f5e", "#f97316", "#fbbf24"] },
                    { label: "Charcoal & Gold", colors: ["#262626", "#525252", "#d97706", "#ffffff"] },
                    { label: "Warm Neutral", colors: ["#fdfbf7", "#d7ccc8", "#efebe9", "#ffcdd2"] },
                    { label: "Greenery Moss", colors: ["#ffffff", "#a3e635", "#365314", "#475569"] },
                    { label: "Pastel Dream", colors: ["#bae6fd", "#ddd6fe", "#fbcfe8", "#ffe4e6"] },
                    { label: "Ice Cream", colors: ["#fef08a", "#fbcfe8", "#e9d5ff", "#fffbeb"] },
                    { label: "Honey Orange", colors: ["#ffffff", "#fb923c", "#f59e0b", "#78350f"] },
                    { label: "Summer Fields", colors: ["#d9f99d", "#fef08a", "#fffbeb", "#d97706"] },
                    { label: "Mauve Serenity", colors: ["#4b5563", "#c084fc", "#e5e7eb", "#ffffff"] }
                ]
            },
            {
                name: "DARK & BOLD",
                options: [
                    { label: "Warm Amber", colors: ["#1e1b4b", "#f59e0b", "#7c2d12", "#fef3c7"] },
                    { label: "Electric Orange", colors: ["#18181b", "#ea580c", "#c2410c", "#ffffff"] },
                    { label: "Urban Dusk", colors: ["#1f2937", "#374151", "#9ca3af", "#e5e7eb"] },
                    { label: "Midnight", colors: ["#090d16", "#1e293b", "#334155", "#f1f5f9"] },
                    { label: "Graphite & Copper", colors: ["#1e293b", "#4b5563", "#b45309", "#fffbeb"] },
                    { label: "Terminal Green", colors: ["#000000", "#052e16", "#14532d", "#00ff87"] },
                    { label: "Deep Ocean", colors: ["#020617", "#0f172a", "#115e59", "#94a3b8"] },
                    { label: "Ink & Paper", colors: ["#0f172a", "#334155", "#475569", "#ffffff"] },
                    { label: "Neon Night", colors: ["#030712", "#1e1b4b", "#00f2fe", "#ff007f"] }
                ]
            }
        ]
    },
    {
        id: 4,
        title: "Layout preferences",
        key: "layout",
        subtitle: "Choose how key sections of your website should be structured.",
        categories: [
            {
                name: "Header / Navigation Style",
                options: [
                    { label: "Top Navbar", desc: "Classic fixed header" },
                    { label: "Sidebar", desc: "Vertical left-side nav" },
                    { label: "Centered", desc: "Logo center, links below" },
                    { label: "Hamburger", desc: "Hidden full-screen menu" }
                ]
            },
            {
                name: "Hero Section Style",
                options: [
                    { label: "Full Image", desc: "Background image, centered text" },
                    { label: "Split Layout", desc: "Text left, image right" },
                    { label: "Gradient", desc: "Animated gradient background" },
                    { label: "Video BG", desc: "Looping video background" },
                    { label: "Text Only", desc: "Bold typography, minimal" },
                    { label: "Image Slider", desc: "Rotating slides carousel" },
                    { label: "Particle / 3D", desc: "Interactive animated canvas" }
                ]
            },
            {
                name: "Content Layout",
                options: [
                    { label: "Card Grid", desc: "Grid of cards for content" },
                    { label: "Alternating", desc: "Zigzag left-right sections" },
                    { label: "Masonry", desc: "Pinterest-style staggered grid" },
                    { label: "Timeline", desc: "Scrolling story or history" }
                ]
            },
            {
                name: "Footer Style",
                options: [
                    { label: "Minimal", desc: "One-line copyright & links" },
                    { label: "Multi-Column", desc: "Links, about, contact columns" },
                    { label: "Fat Footer", desc: "Newsletter, map, rich content" },
                    { label: "Sticky Bar", desc: "Fixed bottom bar with CTA" }
                ]
            },
            {
                name: "Section Spacing",
                options: [
                    { label: "Compact", desc: "Dense, tight, more content visible" },
                    { label: "Normal", desc: "Balanced, standard padding" },
                    { label: "Spacious", desc: "Generous whitespace, airy" }
                ]
            },
            {
                name: "Scroll Animation Style",
                options: [
                    { label: "Fade In", desc: "Elements fade in on scroll" },
                    { label: "Slide Up", desc: "Staggered slide-up reveals" },
                    { label: "Parallax Layers", desc: "Depth-based scroll effects" },
                    { label: "None", desc: "Static, no animation" }
                ]
            }
        ]
    },
    {
        id: 5,
        title: "Content details",
        key: "content_details",
        type: "form-input",
        subtitle: "Tell us about your website's content and tone. All fields are optional.",
        fields: [
            { label: "Website / Business Name", key: "website_name", placeholder: "e.g. Siddarth's Cafe", type: "text" },
            { label: "Tagline / Headline", key: "tagline", placeholder: "e.g. Awaken your senses.", type: "text" },
            { label: "Brief Description (what is the site about?)", key: "description", placeholder: "e.g. A modern cafe in downtown Portland serving specialty coffee and homemade pastries.", type: "textarea" },
            {
                label: "Tone / Voice",
                key: "tone",
                type: "chips",
                options: [
                    { label: "Professional", desc: "Trustworthy, confident" },
                    { label: "Casual & Friendly", desc: "Approachable, relaxed" },
                    { label: "Bold & Energetic", desc: "Dynamic, high-energy" },
                    { label: "Elegant", desc: "Sophisticated, refined" },
                    { label: "Playful & Fun", desc: "Lighthearted, cheerful" },
                    { label: "Minimal & Direct", desc: "Clean, to the point" },
                    { label: "Warm & Welcoming", desc: "Cozy, inviting" },
                    { label: "Tech & Innovative", desc: "Forward-thinking, modern" }
                ]
            },
            {
                label: "Number of Pages",
                key: "pages",
                type: "chips",
                options: [
                    { label: "Lannding Page", desc: "One-page scrolling site" },
                    { label: "Standard (3-5 pages)", desc: "Small site, a few pages" },
                    { label: "Professional (5-10 pages)", desc: "A comprehensive site with 5–10+ pages." }
                ]
            },
            { label: "Specific Sections to Include (optional)", key: "sections", placeholder: "e.g. Team, Testimonials, Portfolio, Menu, Booking Form", type: "text" }
        ]
    },
    {
        id: 6,
        title: "Features & tech stack",
        key: "features_tech",
        subtitle: "Choose the standard functions and coding stacks you want.",
        options: [
            { label: "Mobile Menu", desc: "Responsive hamburger menu" },
            { label: "Dark/Light Toggle", desc: "Theme switching function" },
            { label: "Smooth Scroll", desc: "Fluid section navigation" },
            { label: "Contact Form", desc: "Interactive email contact form" },
            { label: "Pricing Table", desc: "Tiers and products list" },
            { label: "FAQ Accordion", desc: "Expandable questions block" },
            { label: "Newsletter Signup", desc: "Email capture form" },
            { label: "HTML/CSS/JS", desc: "Vanilla web technologies" },
            { label: "Tailwind CSS", desc: "Utility-first visual framework" },
            { label: "Bootstrap 5", desc: "Component-based grid library" },
            { label: "React", desc: "Modern frontend JS framework" }
        ]
    },
    {
        id: 7,
        title: "Final Prompt",
        key: "final_output",
        type: "display",
        subtitle: "Your prompt is ready! Now go build your website!"
    }
];
