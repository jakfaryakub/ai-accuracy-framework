export const config = {
    // AI Testing Configuration
    ai: {
        baseUrl: 'https://customer.crampas.ai',
        maxResponseWaitTime: 120000, // 2 minutes
        delayBetweenTests: 3000, // 3 seconds
        maxRetries: 3
    },
    
    // Accuracy Scoring Weights
    accuracy: {
        semanticWeight: 0.4,
        factualWeight: 0.3,
        completenessWeight: 0.2,
        relevanceWeight: 0.1,
        defaultThreshold: 0.75
    },
    
    // Report Configuration
    reports: {
        outputDir: './reports',
        includeTimestamp: true,
        generateCharts: true
    },
    
    // External API Configuration (optional)
    apis: {
        huggingFaceToken: process.env.HUGGING_FACE_TOKEN,
        semanticApiUrl: 'https://api-inference.huggingface.co/models/sentence-transformers/all-MiniLM-L6-v2'
    }
};