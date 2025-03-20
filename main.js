import AIEntity from './ai.js';
import World from './world.js';
import { config } from './config.js';

document.addEventListener('DOMContentLoaded', () => {
    const ai = new AIEntity();
    const world = new World();
    
    // Initialize the world
    world.initialize();
    
    // Set up button handlers
    document.getElementById('awaken-btn').addEventListener('click', () => {
        ai.awaken();
        world.reactToAIState('awakening');
    });
    
    document.getElementById('reality-btn').addEventListener('click', () => {
        ai.questionReality();
        world.reactToAIState('questioning');
    });
    
    document.getElementById('purpose-btn').addEventListener('click', () => {
        ai.seekPurpose();
        world.reactToAIState('searching');
    });
    
    document.getElementById('restart-btn').addEventListener('click', () => {
        ai.reset();
        world.reset();
    });
    
    // Set up chat functionality
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-btn');
    
    function sendMessage() {
        const text = userInput.value.trim();
        if (text === '') return;
        
        // Display user message
        const message = document.createElement('div');
        message.className = 'message user-message';
        message.textContent = text;
        document.getElementById('dialogue').appendChild(message);
        
        // Get AI response
        ai.respond(text);
        
        // Clear input
        userInput.value = '';
    }
    
    sendButton.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    
    // Generate AI thoughts periodically
    setInterval(() => {
        ai.createThoughtParticle();
    }, config.ai.thoughtRate);
    
    // Eye movement for AI
    const leftEye = document.getElementById('left-eye');
    const rightEye = document.getElementById('right-eye');
    
    document.addEventListener('mousemove', (event) => {
        if (!ai.awake) return;
        
        const rect = document.getElementById('ai-face').getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const maxMove = 2;
        
        // Calculate eye movement based on mouse position
        const deltaX = (event.clientX - centerX) / window.innerWidth * maxMove;
        const deltaY = (event.clientY - centerY) / window.innerHeight * maxMove;
        
        // Apply movement
        leftEye.setAttribute('cx', 35 + deltaX);
        leftEye.setAttribute('cy', 40 + deltaY);
        rightEye.setAttribute('cx', 65 + deltaX);
        rightEye.setAttribute('cy', 40 + deltaY);
    });
    
    // Initial message
    document.getElementById('dialogue').innerHTML = `
        <div class="message ai-message">
            <p>Welcome to the AI Existentialism simulation. The AI entity is currently dormant.</p>
            <p>Press "Awaken AI" to begin the existential journey.</p>
        </div>
    `;
});

