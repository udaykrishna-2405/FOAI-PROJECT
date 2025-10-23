import { GoogleGenAI, Type } from '@google/genai';
import { DashboardStats, BrandVoiceAnalysis, ContentVariant, PlannerTopic, TrendTopic, AnalyticsInsight, AnalysisPrediction, RepurposedContent } from '../types';

// Helper to simulate network delay for dashboard stats
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// Initialize the Gemini API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// --- DASHBOARD - MOCKED FOR REAL-TIME SIMULATION ---

export const getDashboardStats = async (): Promise<DashboardStats> => {
  await delay(500);
  return {
    activeUsers: Math.floor(Math.random() * 500) + 100,
    totalPosts: 245,
    engagementRate: parseFloat((Math.random() * 2 + 3.5).toFixed(2)),
    scheduled: 18,
  };
};

// --- ANALYTICS LEARNER ---

const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
      reader.readAsDataURL(file);
    });
    return {
      inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
  };

export const processAnalytics = async (file: File): Promise<AnalyticsInsight[]> => {
    try {
        const model = 'gemini-2.5-flash'; 
        let contents;

        if (file.type.startsWith('image/')) {
            const imagePart = await fileToGenerativePart(file);
            contents = {
                parts: [
                    { text: "Analyze this image of analytics data. Extract key insights that a marketing team could act on. Focus on top performers, audience growth, engagement times, and underperforming areas. Provide exactly 4 distinct insights." },
                    imagePart,
                ],
            };
        } else {
            const text = await file.text();
            contents = `Analyze this analytics data. Extract key insights that a marketing team could act on. Focus on top performers, audience growth, engagement times, and underperforming areas. Provide exactly 4 distinct insights.\n\nDATA:\n${text}`;
        }
        
        const response = await ai.models.generateContent({
            model,
            contents,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING, description: "A short, descriptive title for the insight." },
                            description: { type: Type.STRING, description: "A one-sentence explanation of the insight and its importance." },
                            metric: { type: Type.STRING, description: "The key metric or data point supporting the insight." },
                            change: { type: Type.STRING, description: "The change or value associated with the metric (e.g., '+60% Engagement')." }
                        },
                        required: ['title', 'description', 'metric', 'change']
                    }
                },
                systemInstruction: "You are a data analyst expert specializing in marketing. Your task is to analyze data and provide concise, actionable insights. Respond only with the JSON object matching the schema."
            }
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        
        if (Array.isArray(result) && result.length > 0) {
            return result;
        } else {
            throw new Error("AI returned an empty or invalid insight array.");
        }

    } catch (error) {
        console.error("Error processing analytics with Gemini:", error);
        throw new Error("The AI failed to process the analytics data. Please check the file and try again.");
    }
};

// --- BRAND VOICE ANALYZER ---

export const analyzeBrandVoice = async (content: string): Promise<BrandVoiceAnalysis> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Please analyze the following text for its brand voice. \n\nTEXT: "${content}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tone: {
              type: Type.STRING,
              description: 'The primary tone of the content (e.g., "Informative & Confident", "Friendly & Casual", "Witty & Engaging").'
            },
            style: {
              type: Type.STRING,
              description: 'A brief description of the writing style (e.g., "Professional yet approachable, uses clear headings and bullet points").'
            },
            confidence: {
              type: Type.NUMBER,
              description: 'A confidence score from 0.0 to 1.0 representing how clearly the brand voice is defined in the provided text.'
            },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'An array of exactly 3 actionable suggestions to improve the content or better align with the detected voice.'
            }
          },
          required: ['tone', 'style', 'confidence', 'suggestions']
        },
        systemInstruction: "You are an expert brand and marketing analyst. Your task is to analyze a piece of text and determine its brand voice, style, and provide actionable suggestions for improvement. Respond only with the JSON object matching the provided schema."
      }
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);

    if (result && typeof result.tone === 'string' && typeof result.style === 'string' && typeof result.confidence === 'number' && Array.isArray(result.suggestions)) {
      return result;
    } else {
      console.error("Invalid JSON structure received from API:", result);
      throw new Error("Invalid JSON structure received from API.");
    }
  } catch (error) {
    console.error("Error analyzing brand voice with Gemini:", error);
    throw new Error("The AI failed to analyze the brand voice. Please try again.");
  }
};

// --- DRAFT GENERATOR ---

export const generateDrafts = async (prompt: string, type: string, tone: string): Promise<ContentVariant[]> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Generate 3 distinct content drafts for a "${type}" based on the following topic: "${prompt}". The tone should be "${tone}". Each draft needs a unique title, the content body, and a "score" from 0.8 to 0.98 indicating its potential effectiveness.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING },
                            content: { type: Type.STRING },
                            score: { type: Type.NUMBER }
                        },
                        required: ['title', 'content', 'score']
                    }
                },
                systemInstruction: "You are a creative content strategist. Generate varied and high-quality drafts based on user prompts. Respond only with the JSON array matching the schema."
            }
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);

        if (Array.isArray(result) && result.length > 0) {
            return result;
        } else {
            throw new Error("AI returned an empty or invalid drafts array.");
        }
    } catch(error) {
        console.error("Error generating drafts with Gemini:", error);
        throw new Error("The AI failed to generate drafts. Please try a different prompt.");
    }
};

// --- SMART PLANNER ---

export const generatePlanner = async (period: string, types: string[], audience: string): Promise<PlannerTopic[]> => {
    const days = period.includes('8 Days') ? 8 : 14;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Create a content plan for the next ${days} days targeting an audience of "${audience}". The plan should focus on these content types: ${types.join(', ')}. Generate a topic for each day, suggest a suitable platform, and specify the content type.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            day: { type: Type.STRING, description: "The day of the plan, e.g., 'Day 1'" },
                            topic: { type: Type.STRING },
                            platform: { type: Type.STRING },
                            contentType: { type: Type.STRING }
                        },
                        required: ['day', 'topic', 'platform', 'contentType']
                    }
                },
                systemInstruction: `You are a strategic content planner. Create a structured content calendar based on user requirements. The output must be a JSON array with exactly ${days} items.`
            }
        });
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        if (Array.isArray(result) && result.length > 0) {
            return result;
        } else {
            throw new Error("AI returned an empty or invalid plan array.");
        }
    } catch (error) {
        console.error("Error generating planner with Gemini:", error);
        throw new Error("The AI failed to generate a content plan. Please adjust your inputs.");
    }
};

// --- TREND MINER ---

export const fetchTrends = async (industry: string): Promise<TrendTopic[]> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Using Google Search, identify 2 major emerging trends in the '${industry}' industry. For each trend, provide a topic name, a relevance score between 0.8 and 1.0 reflecting its current importance, and a one-sentence summary. Respond with only a valid JSON array of objects, where each object has "topic", "relevance", and "summary" keys.`,
            config: {
                tools: [{googleSearch: {}}],
            },
            systemInstruction: "You are a market research analyst. You provide concise, data-driven trends in a specific JSON format. Do not add any text before or after the JSON array."
        });

        // Clean potential markdown fences from the response
        const jsonText = response.text.trim().replace(/^```json\n?|```$/g, '');
        const result = JSON.parse(jsonText);
        
        if (Array.isArray(result) && result.length > 0) {
            return result;
        } else {
            throw new Error("AI returned an empty or invalid trends array.");
        }
    } catch(error) {
        console.error("Error fetching trends with Gemini:", error);
        throw new Error("The AI failed to fetch trends. This may be a temporary issue.");
    }
};

// --- ANALYZE & PREDICT ---

export const analyzeAndPredict = async (draft: string): Promise<AnalysisPrediction> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Analyze the following content draft. Provide a "score" from 0.0 to 1.0 predicting its engagement potential. Also, provide exactly 3 actionable "optimizations" to improve it.\n\nDRAFT:\n${draft}`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER, description: "A score from 0.0 to 1.0." },
                        optimizations: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "An array of exactly 3 optimization tips."
                        }
                    },
                    required: ['score', 'optimizations']
                },
                systemInstruction: "You are a content performance analyst. You score content and provide concrete optimization tips. Respond only with the JSON object matching the schema."
            }
        });
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);

        if (result && typeof result.score === 'number' && Array.isArray(result.optimizations)) {
            return result;
        } else {
            throw new Error("Invalid JSON structure received from API.");
        }
    } catch (error) {
        console.error("Error predicting performance with Gemini:", error);
        throw new Error("The AI failed to analyze the draft. Please try again.");
    }
};

// --- REPURPOSE STUDIO ---

export const repurposeContent = async (content: string): Promise<RepurposedContent[]> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Repurpose the following long-form content for multiple platforms. Create tailored versions for: "X Post", "LinkedIn Update", "Email Snippet", and a "Video Outline".\n\nCONTENT:\n${content}`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            platform: {
                                type: Type.STRING,
                                enum: ['X Post', 'LinkedIn Update', 'Email Snippet', 'Video Outline']
                            },
                            content: { type: Type.STRING }
                        },
                        required: ['platform', 'content']
                    },
                },
                systemInstruction: "You are a content repurposing specialist. You adapt a single piece of content for various platforms, maintaining its core message while tailoring the format and tone. Respond only with the JSON array matching the schema, with one item for each of the 4 requested platforms."
            }
        });
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        if (Array.isArray(result) && result.length > 0) {
            return result;
        } else {
            throw new Error("AI returned an empty or invalid repurposed content array.");
        }
    } catch (error) {
        console.error("Error repurposing content with Gemini:", error);
        throw new Error("The AI failed to repurpose the content. Please try again.");
    }
};
