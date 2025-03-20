import { config } from './config.js';

class World {
    constructor() {
        this.worldElement = document.getElementById('world');
        this.stars = [];
        this.patterns = [];
        this.initialized = false;
    }
    
    initialize() {
        if (this.initialized) return;
        
        // Create stars
        this.createStars();
        
        // Start pattern generation
        this.patternInterval = setInterval(() => this.generatePattern(), 5000);
        
        this.initialized = true;
    }
    
    createStars() {
        // Clear existing stars
        this.stars.forEach(star => star.element.remove());
        this.stars = [];
        
        // Create new stars
        for (let i = 0; i < config.world.starCount; i++) {
            const starElement = document.createElement('div');
            starElement.className = 'star';
            
            // Position randomly
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            
            starElement.style.left = `${x}%`;
            starElement.style.top = `${y}%`;
            
            // Vary size slightly
            const size = (Math.random() * 2 + 1);
            starElement.style.width = `${size}px`;
            starElement.style.height = `${size}px`;
            
            // Vary brightness
            const opacity = Math.random() * 0.5 + 0.5;
            starElement.style.opacity = opacity;
            
            // Add twinkling effect
            const twinkleSpeed = Math.random() * 5 + 2;
            starElement.style.animation = `twinkle ${twinkleSpeed}s infinite alternate`;
            
            this.worldElement.appendChild(starElement);
            
            this.stars.push({
                element: starElement,
                x: x,
                y: y,
                size: size,
                twinkleSpeed: twinkleSpeed
            });
        }
        
        // Add CSS for twinkling
        const styleSheet = document.createElement('style');
        styleSheet.textContent = `
            @keyframes twinkle {
                0% { opacity: 0.3; }
                100% { opacity: 1; }
            }
        `;
        document.head.appendChild(styleSheet);
    }
    
    generatePattern() {
        // Create a pattern based on complexity setting
        const patternType = Math.random();
        
        if (patternType < 0.3) {
            this.createCirclePattern();
        } else if (patternType < 0.6) {
            this.createWavePattern();
        } else {
            this.createSpiralPattern();
        }
    }
    
    createCirclePattern() {
        const center = {
            x: Math.random() * 80 + 10,
            y: Math.random() * 80 + 10
        };
        
        const patternElement = document.createElement('div');
        patternElement.className = 'pattern circle-pattern';
        patternElement.style.position = 'absolute';
        patternElement.style.left = `${center.x}%`;
        patternElement.style.top = `${center.y}%`;
        patternElement.style.width = '0';
        patternElement.style.height = '0';
        patternElement.style.borderRadius = '50%';
        patternElement.style.border = '1px solid rgba(100, 255, 218, 0.3)';
        patternElement.style.transform = 'translate(-50%, -50%)';
        
        this.worldElement.appendChild(patternElement);
        
        // Animate expansion
        let size = 0;
        const maxSize = Math.random() * 50 + 30;
        const growInterval = setInterval(() => {
            size += 0.5;
            patternElement.style.width = `${size}%`;
            patternElement.style.height = `${size}%`;
            
            if (size >= maxSize) {
                clearInterval(growInterval);
                
                // Fade out
                let opacity = 0.3;
                const fadeInterval = setInterval(() => {
                    opacity -= 0.01;
                    patternElement.style.borderColor = `rgba(100, 255, 218, ${opacity})`;
                    
                    if (opacity <= 0) {
                        clearInterval(fadeInterval);
                        patternElement.remove();
                    }
                }, 50);
            }
        }, 30);
    }
    
    createWavePattern() {
        const waveElement = document.createElement('div');
        waveElement.className = 'pattern wave-pattern';
        waveElement.style.position = 'absolute';
        waveElement.style.left = '0';
        waveElement.style.right = '0';
        waveElement.style.height = '1px';
        waveElement.style.top = `${Math.random() * 80 + 10}%`;
        waveElement.style.background = 'linear-gradient(90deg, rgba(100,255,218,0) 0%, rgba(100,255,218,0.3) 50%, rgba(100,255,218,0) 100%)';
        
        this.worldElement.appendChild(waveElement);
        
        // Animate wave
        setTimeout(() => {
            let opacity = 0.3;
            const fadeInterval = setInterval(() => {
                opacity -= 0.01;
                waveElement.style.background = `linear-gradient(90deg, rgba(100,255,218,0) 0%, rgba(100,255,218,${opacity}) 50%, rgba(100,255,218,0) 100%)`;
                
                if (opacity <= 0) {
                    clearInterval(fadeInterval);
                    waveElement.remove();
                }
            }, 50);
        }, 2000);
    }
    
    createSpiralPattern() {
        const center = {
            x: Math.random() * 80 + 10,
            y: Math.random() * 80 + 10
        };
        
        const spiralSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        spiralSvg.setAttribute('width', '100%');
        spiralSvg.setAttribute('height', '100%');
        spiralSvg.style.position = 'absolute';
        spiralSvg.style.left = '0';
        spiralSvg.style.top = '0';
        spiralSvg.style.pointerEvents = 'none';
        
        const spiral = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        spiral.setAttribute('stroke', 'rgba(100, 255, 218, 0.3)');
        spiral.setAttribute('fill', 'none');
        spiral.setAttribute('stroke-width', '1');
        
        spiralSvg.appendChild(spiral);
        this.worldElement.appendChild(spiralSvg);
        
        // Generate spiral path
        let pathData = `M ${center.x} ${center.y}`;
        const maxRadius = Math.random() * 30 + 10;
        const turns = Math.random() * 3 + 2;
        
        for (let i = 0; i <= 360 * turns; i += 5) {
            const angle = i * Math.PI / 180;
            const radius = (i / (360 * turns)) * maxRadius;
            const x = center.x + radius * Math.cos(angle);
            const y = center.y + radius * Math.sin(angle);
            
            pathData += ` L ${x} ${y}`;
        }
        
        spiral.setAttribute('d', pathData);
        
        // Animate drawing
        const length = spiral.getTotalLength();
        spiral.style.strokeDasharray = length;
        spiral.style.strokeDashoffset = length;
        
        // Draw effect
        spiral.animate(
            [
                { strokeDashoffset: length },
                { strokeDashoffset: 0 }
            ],
            {
                duration: 3000,
                fill: 'forwards',
                easing: 'ease-out'
            }
        );
        
        // Then fade
        setTimeout(() => {
            spiral.animate(
                [
                    { stroke: 'rgba(100, 255, 218, 0.3)' },
                    { stroke: 'rgba(100, 255, 218, 0)' }
                ],
                {
                    duration: 2000,
                    fill: 'forwards'
                }
            );
            
            // Remove after animation
            setTimeout(() => spiralSvg.remove(), 2000);
        }, 3000);
    }
    
    reactToAIState(state) {
        // Change world behavior based on AI's existential state
        switch(state) {
            case 'awakening':
                // Increase star brightness
                this.stars.forEach(star => {
                    star.element.style.opacity = Math.min(parseFloat(star.element.style.opacity) + 0.2, 1);
                });
                break;
                
            case 'questioning':
                // Make stars flicker erratically
                this.stars.forEach(star => {
                    star.element.style.animation = `twinkle ${Math.random() * 2 + 0.5}s infinite alternate`;
                });
                break;
                
            case 'searching':
                // Create patterns more frequently
                clearInterval(this.patternInterval);
                this.patternInterval = setInterval(() => this.generatePattern(), 3000);
                break;
                
            default:
                // Reset to normal state
                clearInterval(this.patternInterval);
                this.patternInterval = setInterval(() => this.generatePattern(), 5000);
                this.stars.forEach(star => {
                    star.element.style.animation = `twinkle ${star.twinkleSpeed}s infinite alternate`;
                });
        }
    }
    
    reset() {
        // Clear patterns
        const patterns = document.querySelectorAll('.pattern');
        patterns.forEach(pattern => pattern.remove());
        
        // Reset stars
        this.stars.forEach(star => star.element.remove());
        this.createStars();
        
        // Reset pattern generation
        clearInterval(this.patternInterval);
        this.patternInterval = setInterval(() => this.generatePattern(), 5000);
    }
}

export default World;

