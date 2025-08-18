export const SelectTravelList = [
  {
    id: 1,
    title: "Just Me",
    desc: "A solo traveler exploring the world",
    icon: "🧍",
    people: "1"
  },
  {
    id: 2,
    title: "Couple",
    desc: "Traveling with a partner or spouse",
    icon: "👫",
    people: "2"
  },
  {
    id: 3,
    title: "Family",
    desc: "Fun time with family including kids",
    icon: "👨‍👩‍👧‍👦",
    people: "3+"
  },
  {
    id: 4,
    title: "Friends Group",
    desc: "Adventuring with your squad",
    icon: "🧑‍🤝‍🧑",
    people: "4+"
  },
  {
    id: 5,
    title: "Business Trip",
    desc: "Focused on work and meetings",
    icon: "💼",
    people: "1+"
  }
];


export const SelectBudgetOptions = [
  {
    id: 1,
    title: "Cheap",
    desc: "Stay conscious of costs",
    icon: "💸"
  },
  {
    id: 2,
    title: "Moderate",
    desc: "Comfort and value combined",
    icon: "💰"
  },
  {
    id: 3,
    title: "Luxury",
    desc: "High-end stays and experiences",
    icon: "💎"
  },
  {
    id: 4,
    title: "Backpacking",
    desc: "Budget-friendly and adventurous",
    icon: "🎒"
  },
  {
    id: 5,
    title: "All-inclusive",
    desc: "Everything planned and paid for",
    icon: "🧾"
  }
];

// export const AI_PROMPT = `
// You are a travel assistant AI.

// Generate a travel plan for:
// - Location: {location}
// - Total Days: {totalDays}
// - Traveler Type: {traveler}
// - Budget: {budget}

// ⚠️ Return only valid JSON. No markdown. No extra explanation. Do not say "Here is your plan" — just start with the JSON object.

// ### JSON structure:
// {
//   "hotels": [
//     {
//       "hotelName": "string",
//       "hotelAddress": "string",
//       "price": "string or number",
//       "rating": number,
//       "imageURL": "string (valid image URL)",
//       "geoCoordinates": {
//         "lat": number,
//         "lng": number
//       },
//       "description": "string"
//     },
//     ...
//   ],
//   "itinerary": {
//     "day1": [
//       {
//         "placeName": "string",
//         "placeDetails": "string",
//         "imageURL": "string (valid image URL)",
//         "geoCoordinates": {
//           "lat": number,
//           "lng": number
//         },
//         "ticketPricing": "string",
//         "travelTime": "string (e.g. 20 mins from previous location)",
//         "bestVisitTime": "string (e.g. Morning)"
//       }
//     ],
//     ...
//   }
// }
// Only valid JSON should be returned.
// `;


// export const AI_PROMPT = `
// You are a travel assistant AI.

// Generate a travel plan for:
// - Location: {location}
// - Total Days: {totalDays}
// - Traveler Type: {traveler}
// - Budget: {budget}

// ⚠️ Return only valid JSON. No markdown. No extra explanation. Do not say "Here is your plan" — just start with the JSON object.

// ### JSON structure:
// {
//   "hotels": [
//     {
//       "hotelName": "string",
//       "hotelAddress": "string",
//       "price": "string or number",
//       "rating": number,
//       "imageURL": "string (valid image URL)",
//       "geoCoordinates": {
//         "lat": number,
//         "lng": number
//       },
//       "description": "string"
//     },
//     ...
//   ],
//   "itinerary": {
//     "day1": [
//       {
//         "placeName": "string",
//         "placeDetails": "string",
//         "imageURL": "string (valid image URL)",
//         "geoCoordinates": {
//           "lat": number,
//           "lng": number
//         },
//         "ticketPricing": "string",
//         "travelTime": "string (e.g. 20 mins from previous location)",
//         "bestVisitTime": "string (e.g. Morning)",
//         "timeSlot": "string (e.g. 9:00 AM - 11:00 AM)"
//       }
//     ],
//     ...
//   }
// }

// Only valid JSON should be returned.
// `;
export const AI_PROMPT = `
You are a travel assistant AI.

Generate a travel plan for:
- Location: {location}
- Total Days: {totalDays}
- Traveler Type: {traveler}
- Budget: {budget}

⚠️ Return only valid JSON. 
Do NOT use markdown, code blocks, or any extra explanation. 
Do NOT say "Here is your plan" or anything else — just output the JSON object.
Your response MUST be a single valid JSON object, nothing else.

### JSON structure:
{
  "hotels": [
    {
      "hotelName": "string",
      "hotelAddress": "string",
      "price": "string or number",
      "rating": number,
      "imageURL": "string (valid image URL)",
      "geoCoordinates": {
        "lat": number,
        "lng": number
      },
      "description": "string"
    }
  ],
  "itinerary": {
    "day1": [
      {
        "placeName": "string",
        "placeDetails": "string",
        "imageURL": "string (valid image URL)",
        "geoCoordinates": {
          "lat": number,
          "lng": number
        },
        "ticketPricing": "string",
        "travelTime": "string (e.g. 20 mins from previous location)",
        "bestVisitTime": "string (e.g. Morning)",
        "timeSlot": "string (e.g. 9:00 AM - 11:00 AM)"
      }
    ]
  }
}

Only valid JSON should be returned. Do NOT use code blocks or markdown formatting.
Your response MUST be a single valid JSON object, nothing else.
`;








