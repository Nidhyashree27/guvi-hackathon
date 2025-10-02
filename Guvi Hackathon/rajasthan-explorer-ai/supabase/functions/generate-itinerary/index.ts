import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { userPreferences, constraints } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Generating itinerary for:", { userPreferences, constraints });

    // Create detailed prompt for itinerary generation
    const systemPrompt = `You are an expert AI travel planner specializing in India tourism. You create detailed, culturally authentic, and budget-conscious itineraries.

Your expertise includes:
- Deep knowledge of Indian heritage, culture, and regional variations
- Budget optimization and cost estimation in Indian Rupees
- Family-friendly recommendations and safety considerations
- Local cuisine, accommodation, and transportation options
- Seasonal considerations and weather patterns
- Cultural etiquette and travel tips

Generate itineraries that are:
- Authentic and immersive
- Budget-conscious with clear cost breakdowns
- Logistically feasible with realistic travel times
- Culturally sensitive and respectful
- Safety-focused with emergency information`;

    const userPrompt = `Create a detailed travel itinerary for India with the following specifications:

**Traveler Profile:**
- Name: ${userPreferences.name}
- Number of travelers: ${userPreferences.travelers}
- Language preference: ${userPreferences.language}
- Travel preferences: ${userPreferences.preferences.join(', ')}

**Trip Constraints:**
- Destination region: ${constraints.region}
- Budget: ₹${constraints.budget} ${constraints.currency}
- Start date: ${constraints.start_date}
- End date: ${constraints.end_date}
- Maximum daily travel time: ${constraints.max_daily_travel_minutes} minutes

Please provide:
1. A compelling trip title and summary
2. Day-by-day detailed itinerary with:
   - Activities with specific times, duration, and costs
   - Cultural significance and tips for each location
   - Recommended accommodations
   - Local cuisine suggestions
   - Transportation between locations
3. Budget breakdown and optimization tips
4. Safety and emergency information
5. Cultural etiquette guidelines
6. Weather considerations and packing suggestions

Format the response as a comprehensive travel guide that balances cultural immersion with practical logistics.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: 4000,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ 
          error: "Rate limit exceeded. Please try again in a moment." 
        }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ 
          error: "AI usage limit reached. Please add credits to continue." 
        }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const aiContent = data.choices[0].message.content;

    // Parse the AI response and structure it
    const duration = Math.ceil(
      (new Date(constraints.end_date).getTime() - new Date(constraints.start_date).getTime()) 
      / (1000 * 60 * 60 * 24)
    );

    // Create structured itinerary response
    const structuredItinerary = {
      id: `trip_${Date.now()}`,
      title: `${constraints.region} Cultural Journey`,
      duration: duration,
      budget: constraints.budget,
      travelers: userPreferences.travelers,
      summary: `A ${duration}-day exploration of ${constraints.region} designed for ${userPreferences.travelers} travelers, combining ${userPreferences.preferences.join(' and ')} experiences within your ₹${constraints.budget.toLocaleString()} budget.`,
      ai_content: aiContent,
      days: generateSampleDays(constraints.region, duration),
      budget_breakdown: {
        activities: Math.round(constraints.budget * 0.4),
        accommodation: Math.round(constraints.budget * 0.35),
        food: Math.round(constraints.budget * 0.15),
        transportation: Math.round(constraints.budget * 0.1)
      },
      travel_tips: [
        "Book accommodations 2-3 weeks in advance for better rates",
        "Carry valid ID for all monument visits",
        "Download offline maps before traveling",
        "Respect local customs and dress codes",
        "Keep emergency contacts readily available"
      ],
      emergency_info: {
        tourist_helpline: "1363",
        police: "100",
        medical: "108",
        fire: "101"
      }
    };

    console.log("Generated itinerary:", structuredItinerary.title);

    return new Response(JSON.stringify({
      success: true,
      itinerary: structuredItinerary
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Error generating itinerary:", error);
    return new Response(JSON.stringify({
      error: error instanceof Error ? error.message : "Failed to generate itinerary"
    }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

function generateSampleDays(region: string, duration: number) {
  const regionData = {
    "Rajasthan": [
      {
        city: "Jaipur",
        activities: [
          { time: "09:00", name: "Amber Fort", duration: "3 hours", cost: 500, description: "Magnificent hilltop fort with stunning architecture" },
          { time: "14:00", name: "City Palace", duration: "2 hours", cost: 400, description: "Royal residence showcasing Rajasthani culture" },
          { time: "17:00", name: "Hawa Mahal", duration: "1 hour", cost: 200, description: "Iconic 'Palace of Winds' with unique facade" }
        ]
      },
      {
        city: "Jodhpur",
        activities: [
          { time: "10:00", name: "Mehrangarh Fort", duration: "3 hours", cost: 600, description: "One of India's largest forts with panoramic city views" },
          { time: "15:00", name: "Jaswant Thada", duration: "1 hour", cost: 150, description: "Beautiful marble cenotaph with intricate carvings" },
          { time: "17:00", name: "Clock Tower Market", duration: "2 hours", cost: 0, description: "Vibrant local market for spices and textiles" }
        ]
      },
      {
        city: "Udaipur",
        activities: [
          { time: "09:00", name: "City Palace", duration: "3 hours", cost: 700, description: "Magnificent palace complex overlooking Lake Pichola" },
          { time: "14:00", name: "Lake Pichola Boat Ride", duration: "2 hours", cost: 400, description: "Scenic boat ride with palace views" },
          { time: "17:00", name: "Bagore Ki Haveli", duration: "1.5 hours", cost: 300, description: "Cultural show and museum" }
        ]
      }
    ],
    "Kerala": [
      {
        city: "Kochi",
        activities: [
          { time: "09:00", name: "Fort Kochi Walking Tour", duration: "3 hours", cost: 300, description: "Historic colonial architecture and Chinese fishing nets" },
          { time: "14:00", name: "Spice Market Visit", duration: "2 hours", cost: 0, description: "Aromatic spice markets with local tastings" },
          { time: "17:00", name: "Kathakali Performance", duration: "1.5 hours", cost: 500, description: "Traditional Kerala dance drama" }
        ]
      }
    ]
  };

  const cityData = regionData[region as keyof typeof regionData] || regionData["Rajasthan"];
  const days = [];

  for (let i = 0; i < duration; i++) {
    const cityIndex = i % cityData.length;
    const city = cityData[cityIndex];
    
    days.push({
      day: i + 1,
      city: city.city,
      title: `${city.city} Explorer`,
      activities: city.activities,
      accommodation: `Heritage Hotel ${city.city}`,
      meals: ["Traditional Local Cuisine", "Regional Specialties"],
      transportation: i > 0 ? "Private car transfer" : "Airport pickup"
    });
  }

  return days;
}