// src/services/gemini.js

import { GEMINI_API_KEY } from '@env';

const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent";

// Helper map to link chart titles to their specific data keys and friendly names.
const chartMetricMapping = {
    "Overall Compliance": { key: 'compliance_score', name: 'Process Compliance' },
    "Overall Quality": { key: 'quality_score', name: 'Code Quality' },
    "Overall Engagement": { key: 'engagement_score', name: 'Engagement' },
};

/**
 * A centralized client to interact with the Google Gemini API.
 */
const geminiApiClient = {
    /**
     * Generates a focused insight for a specific metric from sprint data.
     *
     * @param {object[]} sprintData - An array of sprint data objects, each must contain all scores.
     * @param {string} chartType - The title of the chart (e.g., "Process Compliance").
     * @returns {Promise<string>} A promise that resolves to the AI-generated insight text.
     */
    generateInsight: async (sprintData, chartType) => {
        const metric = chartMetricMapping[chartType];

        // 1. Client-side validation
        if (!metric) {
            throw new Error(`Validation Error: Invalid 'chartType' provided: ${chartType}.`);
        }
        if (!Array.isArray(sprintData) || sprintData.length === 0) {
            throw new Error("Validation Error: 'sprintData' must be a non-empty array.");
        }
        for (const sprint of sprintData) {
            if (sprint.sprint_number == null || sprint.compliance_score == null || sprint.quality_score == null || sprint.engagement_score == null) {
                throw new Error(`Validation Error: Sprint object is missing required fields (sprint_number, compliance_score, quality_score, engagement_score).`);
            }
        }

        // 2. Construct a detailed and FOCUSED prompt.
        const isTeamData = sprintData[0].submittedCount !== undefined && sprintData[0].teamMembersCount !== undefined;

        const dataPoints = sprintData.map(s => {
            if (isTeamData) {
                return `Sprint ${s.sprintIdentifier}: ${s[metric.key]} (${s.submittedCount}/${s.teamMembersCount} members submitted)`;
            }
            return `Sprint ${s.sprint_number}: ${s[metric.key]}`;
        }).join(', ');

        const prompt = `
You are an expert project management analyst. Your task is to analyze the following sprint data for the '${metric.name}' metric and generate a single, concise insight.

**Instructions:**
- If you have enough data to spot a trend (at least 3 data points), describe the trend.
- If you have limited data (1-2 data points), simply state the most recent score and what it represents without trying to find a trend.
- ${isTeamData ? "For team data, please note that a manager submits these logs for their team members. The count '(X/Y members submitted)' indicates how many members' logs were submitted for that sprint. A low submission count means data is missing for some team members, which should be considered when analyzing the trend. A high score from a partial team is less significant than a high score from a full team." : ""}
- Avoid making generic statements about insufficient data. Provide a direct observation on the data you have.

**Data for ${metric.name}:**
- ${dataPoints}

**Example of a good insight for limited data:**
"The most recent ${metric.name} score was [score], indicating the current performance level."

**Example of a good insight for a trend:**
"The ${metric.name} score has shown a slight upward trend over the last few sprints."

**Now, generate a new, concise insight based ONLY on the provided data for ${metric.name}.**
    `.trim();

        const requestBody = {
            contents: [
                {
                    parts: [
                        {
                            text: prompt,
                        },
                    ],
                },
            ],
        };

        // 3. Make the API call with retry logic.
        try {
            const insightText = await geminiApiClient.makeApiCallWithRetry(requestBody, chartType);
            return insightText;
        } catch (error) {
            // If all retries fail, return a user-friendly message.
            console.error(`Failed to generate insight for ${chartType} after multiple retries:`, error);
            return "AI insight is currently unavailable. Please try again later.";
        }
    },

    /**
     * Makes an API call with a retry mechanism.
     * @param {object} requestBody - The body of the request.
     * @param {string} chartType - The type of chart for logging purposes.
     * @param {number} retries - The number of retries.
     * @param {number} delay - The delay between retries.
     * @returns {Promise<string>} A promise that resolves to the insight text.
     */
    makeApiCallWithRetry: async (requestBody, chartType, retries = 3, delay = 1000) => {
        try {
            const response = await fetch(`${API_URL}?key=${GEMINI_API_KEY}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(requestBody),
            });

            if (response.status === 429 && retries > 0) {
                console.warn(`Rate limit exceeded for ${chartType}. Retrying in ${delay}ms... (${retries} retries left)`);
                await new Promise(res => setTimeout(res, delay));
                return geminiApiClient.makeApiCallWithRetry(requestBody, chartType, retries - 1, delay * 2);
            }

            const responseData = await response.json();

            if (!response.ok) {
                const errorMessage = responseData?.error?.message || `API call failed with status: ${response.status}`;
                throw new Error(errorMessage);
            }

            if (!responseData.candidates || responseData.candidates.length === 0) {
                throw new Error("No insight was generated by the API.");
            }

            return responseData.candidates[0].content.parts[0].text;
        } catch (error) {
            if (retries > 0) {
                console.warn(`API call failed for ${chartType}. Retrying in ${delay}ms... (${retries} retries left)`);
                await new Promise(res => setTimeout(res, delay));
                return geminiApiClient.makeApiCallWithRetry(requestBody, chartType, retries - 1, delay * 2);
            }
            throw error;
        }
    },
};

export default geminiApiClient;