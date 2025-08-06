import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generatePersonaInsights(userInput) {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert business consultant specializing in customer persona development and market analysis. Provide detailed, actionable insights based on user input."
        },
        {
          role: "user",
          content: `Based on this business information: ${JSON.stringify(userInput)}, 
          help me create detailed customer personas. Include demographics, psychographics, behaviors, pain points, and motivations. 
          Format the response as a JSON object with personas array.`
        }
      ],
      temperature: 0.7,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Error generating persona insights:', error);
    throw new Error('Failed to generate persona insights');
  }
}

export async function generateMarketSegments(personas, businessInfo) {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a market research expert. Analyze customer personas and business information to identify distinct market segments."
        },
        {
          role: "user",
          content: `Based on these personas: ${JSON.stringify(personas)} and business info: ${JSON.stringify(businessInfo)}, 
          identify distinct market segments. Include segment name, size estimation, growth rate, average revenue potential, and key characteristics.
          Format as JSON with segments array.`
        }
      ],
      temperature: 0.7,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Error generating market segments:', error);
    throw new Error('Failed to generate market segments');
  }
}

export async function prioritizeProblems(segments, personas) {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a product strategy expert. Analyze market segments and personas to identify and prioritize the most pressing problems to solve."
        },
        {
          role: "user",
          content: `Based on these market segments: ${JSON.stringify(segments)} and personas: ${JSON.stringify(personas)}, 
          identify and prioritize the top problems to solve. Include problem description, frequency, impact score, willingness to pay, and market size.
          Format as JSON with problems array sorted by priority.`
        }
      ],
      temperature: 0.7,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Error prioritizing problems:', error);
    throw new Error('Failed to prioritize problems');
  }
}

export async function generateValidationPlan(problem, targetSegment) {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a lean startup methodology expert. Create actionable validation plans for business ideas."
        },
        {
          role: "user",
          content: `Create a rapid validation plan for this problem: ${JSON.stringify(problem)} 
          targeting this segment: ${JSON.stringify(targetSegment)}. 
          Include MVP suggestions, testing methods, success metrics, timeline, and resource requirements.
          Format as JSON with structured validation plan.`
        }
      ],
      temperature: 0.7,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Error generating validation plan:', error);
    throw new Error('Failed to generate validation plan');
  }
}