export interface AITestCase {
    id: number;
    category: string;
    question: string;
    expectedAnswer: string;
    factualKeywords: string[];
    documentReference: {
        fileName: string;
        pageNumber?: number;
        section?: string;
    };
    difficulty: 'EASY' | 'MEDIUM' | 'HARD';
    expectedAccuracyThreshold: number;
}

export interface AccuracyMetrics {
    semanticSimilarity: number;
    factualAccuracy: number;
    completeness: number;
    relevance: number;
    overallScore: number;
    confidence: 'HIGH' | 'MEDIUM' | 'LOW';
    humanReviewRequired: boolean;
}

export interface TestResult {
    testCase: AITestCase;
    aiResponse: string;
    accuracyMetrics: AccuracyMetrics;
    timestamp: string;
    executionTimeMs: number;
}