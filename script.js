// EduBot Chat Application
class EduBot {
    constructor() {
        this.messages = [];
        this.isTyping = false;
        this.initializeElements();
        this.bindEvents();
        this.loadMessages();
    }

    initializeElements() {
        // Core elements
        this.messageInput = document.getElementById('messageInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.chatMessages = document.getElementById('chatMessages');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.welcomeSection = document.getElementById('welcomeSection');
        
        // Buttons
        this.clearChatBtn = document.getElementById('clearChat');
        this.helpBtn = document.getElementById('helpBtn');
        this.closeHelpModal = document.getElementById('closeHelpModal');
        this.voiceBtn = document.getElementById('voiceBtn');
        this.attachBtn = document.getElementById('attachBtn');
        
        // Modal
        this.helpModal = document.getElementById('helpModal');
        
        // Quick action buttons
        this.quickActionBtns = document.querySelectorAll('.quick-action-btn');
    }

    bindEvents() {
        // Message input events
        this.messageInput.addEventListener('input', () => this.handleInputChange());
        this.messageInput.addEventListener('keydown', (e) => this.handleKeyDown(e));
        
        // Button events
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.clearChatBtn.addEventListener('click', () => this.clearChat());
        this.helpBtn.addEventListener('click', () => this.showHelp());
        this.closeHelpModal.addEventListener('click', () => this.hideHelp());
        
        // Quick action buttons
        this.quickActionBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleQuickAction(e));
        });
        
        // Modal events
        this.helpModal.addEventListener('click', (e) => {
            if (e.target === this.helpModal) {
                this.hideHelp();
            }
        });
        
        // Voice and attach buttons (placeholder functionality)
        this.voiceBtn.addEventListener('click', () => this.handleVoiceInput());
        this.attachBtn.addEventListener('click', () => this.handleFileAttachment());
        
        // Auto-resize textarea
        this.messageInput.addEventListener('input', () => this.autoResizeTextarea());
    }

    handleInputChange() {
        const hasText = this.messageInput.value.trim().length > 0;
        this.sendBtn.disabled = !hasText;
    }

    handleKeyDown(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (!this.sendBtn.disabled) {
                this.sendMessage();
            }
        }
    }

    autoResizeTextarea() {
        this.messageInput.style.height = 'auto';
        this.messageInput.style.height = Math.min(this.messageInput.scrollHeight, 120) + 'px';
    }

    async sendMessage() {
        const message = this.messageInput.value.trim();
        if (!message || this.isTyping) return;

        // Add user message
        this.addMessage(message, 'user');
        this.messageInput.value = '';
        this.autoResizeTextarea();
        this.handleInputChange();

        // Hide welcome section after first message
        if (this.welcomeSection.style.display !== 'none') {
            this.welcomeSection.style.display = 'none';
        }

        // Show typing indicator
        this.showTypingIndicator();

        // Send to backend and display response
        try {
            const reply = await this.sendToBackend(message);
            this.hideTypingIndicator();
            this.addMessage(reply, 'bot');
        } catch (error) {
            this.hideTypingIndicator();
            this.addMessage('Sorry, I could not reach the server. Showing a mock response instead.\n' + this.generateResponse(message), 'bot');
        }
    }

    async sendToBackend(userMessage) {
        const response = await fetch('http://localhost:5001/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: userMessage })
        });
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data.reply || '[No reply from backend]';
    }

    addMessage(text, sender) {
        const message = {
            id: Date.now(),
            text,
            sender,
            timestamp: new Date()
        };

        this.messages.push(message);
        this.renderMessage(message);
        this.scrollToBottom();
        this.saveMessages();
    }

    renderMessage(message) {
        const messageElement = document.createElement('div');
        messageElement.className = `message ${message.sender}`;
        messageElement.dataset.messageId = message.id;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = message.sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';

        const content = document.createElement('div');
        content.className = 'message-content';

        const text = document.createElement('div');
        text.className = 'message-text';
        text.textContent = message.text;

        const time = document.createElement('div');
        time.className = 'message-time';
        time.textContent = this.formatTime(message.timestamp);

        content.appendChild(text);
        content.appendChild(time);
        messageElement.appendChild(avatar);
        messageElement.appendChild(content);

        this.chatMessages.appendChild(messageElement);
    }

    formatTime(date) {
        return new Intl.DateTimeFormat('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        }).format(date);
    }

    showTypingIndicator() {
        this.isTyping = true;
        this.typingIndicator.style.display = 'flex';
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        this.isTyping = false;
        this.typingIndicator.style.display = 'none';
    }

    async simulateBotResponse(userMessage) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

        this.hideTypingIndicator();

        // Generate response based on user message
        const response = this.generateResponse(userMessage);
        this.addMessage(response, 'bot');
    }

    generateResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Educational topic responses
        if (message.includes('student') || message.includes('resources')) {
            return `Great question! As a student, you have access to many valuable resources:

📚 **Academic Resources:**
• Khan Academy - Free online courses
• Coursera - University-level courses
• edX - Courses from top universities
• YouTube Education - Visual learning

🎯 **Study Tools:**
• Quizlet - Flashcards and study sets
• Notion - Note-taking and organization
• Forest - Focus timer app
• Grammarly - Writing assistance

Would you like me to elaborate on any of these or help you find resources for a specific subject?`;
        }
        
        if (message.includes('career') || message.includes('guidance')) {
            return `I'm here to help with your career journey! Here are some key areas we can explore:

🎯 **Career Assessment:**
• What are your interests and strengths?
• What subjects do you enjoy most?
• What are your long-term goals?

💼 **Career Paths:**
• STEM fields (Science, Technology, Engineering, Math)
• Arts and Humanities
• Business and Finance
• Healthcare and Medicine
• Creative and Design

📋 **Next Steps:**
• Research different career paths
• Connect with professionals in your field of interest
• Consider internships or volunteer opportunities
• Build relevant skills through courses or projects

What career area interests you most? I can provide more specific guidance!`;
        }
        
        if (message.includes('scholarship') || message.includes('financial')) {
            return `Excellent! There are many scholarship opportunities available. Here's what you should know:

💰 **Types of Scholarships:**
• Merit-based scholarships
• Need-based financial aid
• Athletic scholarships
• Academic excellence awards
• Community service scholarships

🔍 **Where to Find Scholarships:**
• Fastweb.com
• Scholarships.com
• College Board Scholarship Search
• Your school's financial aid office
• Local community organizations

📝 **Application Tips:**
• Start early - many deadlines are months in advance
• Keep track of all requirements and deadlines
• Write compelling essays
• Get strong letters of recommendation
• Apply to multiple scholarships

What type of scholarship are you looking for? I can help you find specific opportunities!`;
        }
        
        if (message.includes('platform') || message.includes('online') || message.includes('learn')) {
            return `There are fantastic online learning platforms available! Here are some top recommendations:

🌐 **Free Platforms:**
• Khan Academy - K-12 and college prep
• Coursera - University courses (audit for free)
• edX - Courses from top universities
• YouTube Education - Visual learning
• Duolingo - Language learning

💻 **Interactive Learning:**
• Codecademy - Programming and coding
• Udemy - Wide variety of courses
• Skillshare - Creative skills
• LinkedIn Learning - Professional development

📱 **Mobile Learning:**
• Memrise - Language and memory training
• Brilliant - Math and science
• Photomath - Math problem solving
• Quizlet - Study tools

What subject or skill would you like to learn? I can recommend the best platform for your needs!`;
        }
        
        if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
            return `Hello! 👋 I'm EduBot, your AI educational assistant. I'm here to help you with:

📚 Educational resources and opportunities
🎯 Career guidance and planning  
💰 Scholarships and financial aid
💻 Learning platforms and tools
🏛️ Government educational policies

What would you like to learn about today? You can also use the quick action buttons above to get started!`;
        }
        
        if (message.includes('help') || message.includes('what can you do')) {
            return `I'm EduBot, your AI educational companion! Here's how I can help you:

🎓 **Educational Guidance:**
• Find learning resources and study materials
• Explore different career paths
• Discover scholarship opportunities
• Recommend online learning platforms

📋 **Personalized Support:**
• Answer questions about education policies
• Provide study tips and strategies
• Help with academic planning
• Guide you through educational opportunities

💡 **Quick Actions Available:**
• Student Resources - Find study materials and tools
• Career Guidance - Explore different career paths
• Scholarships - Discover financial aid opportunities
• Learning Platforms - Find online courses and resources

Just ask me anything about education, and I'll do my best to help! What would you like to know?`;
        }
        
        // Default response
        return `Thank you for your question! I'm here to help with educational topics like:

📚 Study resources and learning materials
🎯 Career guidance and planning
💰 Scholarships and financial aid
💻 Online learning platforms
🏛️ Educational policies and opportunities

Could you please rephrase your question or let me know what specific educational topic you'd like to explore? I'm here to help you succeed in your educational journey!`;
    }

    handleQuickAction(event) {
        const topic = event.currentTarget.dataset.topic;
        let message = '';
        
        switch(topic) {
            case 'student-resources':
                message = 'I need help finding student resources and study materials.';
                break;
            case 'career-guidance':
                message = 'I would like career guidance and advice.';
                break;
            case 'scholarships':
                message = 'I want to learn about scholarships and financial aid opportunities.';
                break;
            case 'learning-platforms':
                message = 'I need recommendations for online learning platforms.';
                break;
        }
        
        if (message) {
            this.messageInput.value = message;
            this.handleInputChange();
            this.sendMessage();
        }
    }

    clearChat() {
        if (confirm('Are you sure you want to clear the entire conversation?')) {
            this.messages = [];
            this.chatMessages.innerHTML = '';
            this.welcomeSection.style.display = 'block';
            this.saveMessages();
        }
    }

    showHelp() {
        this.helpModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    hideHelp() {
        this.helpModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    handleVoiceInput() {
        // Placeholder for voice input functionality
        alert('Voice input feature coming soon! For now, please type your message.');
    }

    handleFileAttachment() {
        // Placeholder for file attachment functionality
        alert('File attachment feature coming soon! For now, please type your message.');
    }

    scrollToBottom() {
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 100);
    }

    saveMessages() {
        try {
            localStorage.setItem('edubot-messages', JSON.stringify(this.messages));
        } catch (error) {
            console.warn('Could not save messages to localStorage:', error);
        }
    }

    loadMessages() {
        try {
            const saved = localStorage.getItem('edubot-messages');
            if (saved) {
                this.messages = JSON.parse(saved);
                this.messages.forEach(message => {
                    this.renderMessage(message);
                });
                
                if (this.messages.length > 0) {
                    this.welcomeSection.style.display = 'none';
                    this.scrollToBottom();
                }
            }
        } catch (error) {
            console.warn('Could not load messages from localStorage:', error);
        }
    }

    // Utility method for future API integration
    async callGeminiAPI(message) {
        // This will be implemented when we add the backend
        // For now, return a mock response
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(this.generateResponse(message));
            }, 1000);
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.edubot = new EduBot();
    
    // Add some helpful console messages
    console.log('🎓 EduBot initialized!');
    console.log('💡 Try asking about: student resources, career guidance, scholarships, or learning platforms');
    
    // Focus on input for better UX
    setTimeout(() => {
        document.getElementById('messageInput').focus();
    }, 500);
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus input
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('messageInput').focus();
    }
    
    // Escape to close modal
    if (e.key === 'Escape') {
        const modal = document.getElementById('helpModal');
        if (modal.style.display === 'block') {
            window.edubot.hideHelp();
        }
    }
});

// Add service worker registration for PWA capabilities (future enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker registration can be added here for offline functionality
        console.log('Service Worker support detected');
    });
} 