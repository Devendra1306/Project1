class ViswakarmaEngine {
    constructor() {
        this.canvas = document.getElementById('canvas-paper');
        this.titleEl = this.canvas.querySelector('h1');
        this.subtitleEl = this.canvas.querySelector('p');
        this.aiLayer = document.getElementById('ai-layer');

        // Theme configs
        this.themes = {
            pandava: {
                bg: "bg-white",
                titleColor: "text-saffron",
                accent: "border-gold",
                font: "font-heading",
                decoration: "radial-gradient(circle at center, rgba(255, 215, 0, 0.1) 0%, transparent 70%)"
            },
            kaurava: {
                bg: "bg-gray-900",
                titleColor: "text-red-600",
                accent: "border-red-800",
                font: "font-heading",
                decoration: "linear-gradient(45deg, #1a1a1a 25%, #2a0a0a 25%, #2a0a0a 50%, #1a1a1a 50%, #1a1a1a 75%, #2a0a0a 75%, #2a0a0a 100%)"
            },
            krishna: {
                bg: "bg-indigo-900",
                titleColor: "text-cyan-400",
                accent: "border-blue-500",
                font: "font-script",
                decoration: "radial-gradient(circle at top right, rgba(0, 255, 255, 0.2), transparent)"
            },
            warfield: {
                bg: "bg-orange-950",
                titleColor: "text-orange-500",
                accent: "border-orange-900",
                font: "font-heading",
                decoration: "url('https://www.transparenttextures.com/patterns/black-scales.png')"
            }
        };
    }

    init(params) {
        if (params.title) {
            this.titleEl.innerText = decodeURIComponent(params.title);
        }
        if (params.theme && this.themes[params.theme]) {
            this.applyTheme(params.theme);
        }
        if (params.image) {
            this.renderImage(decodeURIComponent(params.image));
        }
    }

    renderImage(url) {
        // Remove existing image if any
        const existingImg = this.canvas.querySelector('.uploaded-img');
        if (existingImg) existingImg.remove();

        const img = document.createElement('img');
        img.src = url;
        img.className = "uploaded-img absolute inset-0 w-full h-full object-cover z-0 opacity-50";
        // Insert before text content but after background
        this.aiLayer.appendChild(img);
        console.log("Rendered image:", url);
    }

    applyTheme(themeName) {
        const theme = this.themes[themeName];

        // Reset base classes
        this.canvas.className = `w-[500px] h-[700px] shadow-2xl relative overflow-hidden group transition-all duration-500 transform scale-100 opacity-100 border-4 ${theme.accent} ${theme.bg}`;

        // Apply Typography & Colors
        this.titleEl.className = `font-heading text-5xl drop-shadow-md z-20 relative ${theme.titleColor} ${theme.font}`;

        // Apply Background Decoration
        this.aiLayer.style.background = theme.decoration;
        this.aiLayer.style.backgroundSize = "20px 20px"; // For patterns if any

        console.log(`Applied theme: ${themeName}`);
    }

    processCommand(command) {
        const cmd = command.toLowerCase();

        // Themes
        if (cmd.includes("dark") || cmd.includes("kaurava")) {
            this.applyTheme('kaurava');
            return "Theme switched to The Kaurava (Dark & Bold).";
        }
        if (cmd.includes("light") || cmd.includes("pandava") || cmd.includes("gold")) {
            this.applyTheme('pandava');
            return "Theme switched to The Pandava (Royal & Bright).";
        }
        if (cmd.includes("blue") || cmd.includes("krishna")) {
            this.applyTheme('krishna');
            return "Theme switched to The Divine (Mystical Blue).";
        }
        if (cmd.includes("war") || cmd.includes("fire")) {
            this.applyTheme('warfield');
            return "Theme switched to Kurukshetra (Warfield).";
        }

        // Manipulations
        if (cmd.includes("bigger title")) {
            this.titleEl.classList.replace('text-5xl', 'text-7xl');
            return "Title enlarged.";
        }
        if (cmd.includes("smaller title")) {
            this.titleEl.classList.replace('text-7xl', 'text-5xl'); // Reset if large
            this.titleEl.classList.replace('text-5xl', 'text-4xl');
            return "Title reduced.";
        }
        if (cmd.includes("change title to")) {
            const newTitle = command.match(/change title to\s+(.*)/i);
            if (newTitle && newTitle[1]) {
                this.titleEl.innerText = newTitle[1];
                return `Title changed to "${newTitle[1]}".`;
            }
        }
        if (cmd.includes("add image")) {
            // Mock generic image add if no URL provided
            this.renderImage("https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&q=80&w=500&h=700");
            return "I have conjured a vision from the ether (Mock Image Added).";
        }

        return "Command received, but the spirits are unsure. Try asking to change the theme, title size, or add an image.";
    }
}

window.Viswakarma = new ViswakarmaEngine();
