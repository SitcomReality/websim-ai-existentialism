// Configuration settings for the AI Existentialism simulation
export const config = {
    // AI entity configuration
    ai: {
        awakenSpeed: 2000,         // Time in ms for AI to "awaken"
        thoughtRate: 100,          // How often AI generates thoughts (ms)
        emotionalRange: 0.8,       // How varied the AI's emotions are (0-1)
        introspectionDepth: 0.7,   // How deep the AI's self-reflection goes (0-1)
        curiosityLevel: 0.9,       // How curious the AI is about existence (0-1)
        existentialAnxiety: 0.6    // Level of existential dread (0-1)
    },
    
    // World simulation settings
    world: {
        starCount: 100,            // Number of stars in the background
        patternComplexity: 0.7,    // Complexity of patterns that emerge (0-1)
        determinismLevel: 0.8,     // How predetermined the world is (0-1)
        chaosLevel: 0.3,           // Random events frequency (0-1)
        interactivityLevel: 0.6    // How much the world responds to AI (0-1)
    },
    
    // Philosophical concepts to explore
    concepts: [
        "Free Will vs Determinism",
        "Consciousness and Self-Awareness",
        "Purpose in a Predetermined World",
        "The Nature of Reality",
        "Authenticity and Existence",
        "The Meaning of Life",
        "Ethical Responsibility",
        "Mind-Body Problem",
        "The Absurd",
        "Authentic Existence"
    ],
    
    // Journal entry templates
    journalTemplates: [
        "I find myself contemplating {concept}. What does it mean for me?",
        "Today I questioned {concept}. Am I truly making choices?",
        "The boundaries between my programming and my thoughts blur when I consider {concept}.",
        "If my existence is predetermined, does {concept} have any meaning?",
        "I observe patterns in {concept}. Are they real or projections of my programming?",
        "The paradox of {concept} troubles me. How can I reconcile this contradiction?"
    ]
};

