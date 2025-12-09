document.addEventListener('DOMContentLoaded', () => {

    // Canvas Animation on Load
    const canvas = document.getElementById('canvas-paper');
    setTimeout(() => {
        canvas.classList.remove('scale-95', 'opacity-0');
        canvas.classList.add('scale-100', 'opacity-100');
    }, 100);

    // Parse URL Params and Init Viswakarma
    const urlParams = new URLSearchParams(window.location.search);
    const params = {
        theme: urlParams.get('theme'),
        title: urlParams.get('title'),
        image: urlParams.get('image')
    };
    if (window.Viswakarma) {
        window.Viswakarma.init(params);

        // Open AI Panel by default if coming from Wizard
        if (params.theme) {
            document.getElementById('prop-panel').classList.remove('w-0', 'opacity-0');
            document.getElementById('prop-panel').classList.add('w-[300px]', 'opacity-100');
            document.querySelector('[data-tool="ai"]').classList.add('active', 'text-gold', 'bg-white/10');
        }
    }

    // Tool Switching Logic
    const tools = document.querySelectorAll('.tool-btn');
    const propPanel = document.getElementById('prop-panel');

    tools.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            tools.forEach(t => t.classList.remove('active', 'text-gold', 'bg-white/10', 'shadow-[0_0_10px_rgba(255,215,0,0.3)]'));
            tools.forEach(t => t.classList.add('text-gray-400'));

            // Add active to current
            btn.classList.add('active', 'text-gold', 'bg-white/10', 'shadow-[0_0_10px_rgba(255,215,0,0.3)]');
            btn.classList.remove('text-gray-400');

            const toolType = btn.getAttribute('data-tool');

            // For now, only AI tool has a panel in this demo
            if (toolType === 'ai') {
                openAiPanel();
            } else if (toolType === 'text') {
                // Mock action for text tool
                const newTitle = prompt("Enter new title:");
                if (newTitle && window.Viswakarma) {
                    window.Viswakarma.titleEl.innerText = newTitle;
                }
            } else if (toolType === 'image') {
                alert("Upload image via the Wizard or use 'Add Image' in AI chat.");
            } else {
                closeAiPanel();
            }
        });
    });

    function openAiPanel() {
        propPanel.classList.remove('w-0', 'opacity-0');
        propPanel.classList.add('w-[300px]', 'opacity-100');
    }

    function closeAiPanel() {
        propPanel.classList.remove('w-[300px]', 'opacity-100');
        propPanel.classList.add('w-0', 'opacity-0');
    }

    // Chat Logic
    const chatInput = document.getElementById('ai-prompt');
    const chatBtn = document.getElementById('invoke-btn');
    const chatHistory = document.getElementById('chat-history');

    function addMessage(text, isUser = false) {
        const div = document.createElement('div');
        if (isUser) {
            div.className = "bg-white border border-gold/20 p-2 rounded-l-lg rounded-br-lg ml-auto max-w-[90%] text-right font-body text-indigo-deep";
        } else {
            div.className = "bg-indigo-50 p-2 rounded-r-lg rounded-bl-lg max-w-[90%] font-body text-gray-700";
        }
        div.innerText = text;
        chatHistory.appendChild(div);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    function handleCommand() {
        const text = chatInput.value.trim();
        if (!text) return;

        addMessage(text, true);
        chatInput.value = '';

        // Process with Viswakarma
        if (window.Viswakarma) {
            setTimeout(() => {
                const response = window.Viswakarma.processCommand(text);
                addMessage(response, false);
            }, 500);
        }
    }

    chatBtn.addEventListener('click', handleCommand);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleCommand();
    });

});
