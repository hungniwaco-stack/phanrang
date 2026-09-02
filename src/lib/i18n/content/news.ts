// Bản dịch tiếng Anh cho NewsItem (title/excerpt/content/category).
// Khớp id với `newsItems` trong src/lib/mock-data.ts.
export interface NewsTranslation {
  title: string;
  excerpt: string;
  content: string[];
  category: string;
}

export const newsTranslations: Record<string, NewsTranslation> = {
  "news-1": {
    title: "Ninh Thuan breaks ground on upgrade of the Binh Tien - Vinh Hy coastal road",
    excerpt:
      "The project will widen the roadway and reinforce embankments to improve traffic safety and boost tourism along the province's northern coast.",
    content: [
      "On the morning of July 1, 2026, the Ninh Thuan Provincial People's Committee held a groundbreaking ceremony for the upgrade and widening of the coastal road connecting Binh Tien and Vinh Hy — one of the most scenic coastal routes in the South Central Coast region.",
      "The project spans more than 22 km and will widen the road to 9 meters, reinforce eroded embankment sections, and add lighting and safety signage at dangerous mountainside curves.",
      "The project is expected to be completed within 18 months, helping to shorten travel time between the tourist destinations of Vinh Hy, Hang Rai, and Binh Tien, while also making it easier for local fishermen to transport goods.",
      "During construction, drivers passing through the area should pay close attention to traffic diversion signs, especially during peak weekend hours when tourist traffic increases.",
    ],
    category: "Urban",
  },
  "news-2": {
    title: "The 2026 Ninh Thuan Grape and Wine Festival to be held in early August",
    excerpt:
      "The annual event will bring together dozens of specialty stalls and is expected to draw large crowds of visitors from within and outside the province.",
    content: [
      "The Ninh Thuan Department of Culture, Sports and Tourism has announced plans for the 2026 Ninh Thuan Grape and Wine Festival, set to take place from August 8-10, 2026 at 16 Thang 4 Square, Phan Rang - Thap Cham City.",
      "This year's festival brings together more than 60 stalls showcasing fresh grapes, wine, dried apples, and other local specialties, along with a series of grape-picking experiences at nearby organic vineyards.",
      "Alongside the exhibition, organizers have also arranged Cham folk music nights and live demonstrations of Bau Truc pottery-making and My Nghiep brocade weaving for visitors.",
      "The event gives local farming households and grape-growing cooperatives a chance to promote their products, while also boosting summer tourism for Ninh Thuan province.",
    ],
    category: "Events",
  },
  "news-3": {
    title: "Notice of rolling power outages in several wards of Phan Rang - Thap Cham City",
    excerpt:
      "Ninh Thuan Power Company announces a temporary power suspension for grid maintenance in Dai Son, Phu Ha, and My Huong wards this week.",
    content: [
      "Ninh Thuan Power Company has announced it will carry out maintenance and repairs on the medium-voltage grid in parts of Dai Son, Phu Ha, and My Huong wards from 8:00 a.m. to 4:30 p.m. on July 3-4, 2026.",
      "During this time, households and businesses in the affected areas will experience a temporary power outage to ensure the safety of the maintenance crew.",
      "The power company advises residents to plan their activities accordingly, safely store frozen food, and turn off electrical devices before the outage to prevent damage when power is restored.",
      "The detailed outage schedule by line and neighborhood is updated on Ninh Thuan Power Company's official website and may change depending on weather conditions.",
    ],
    category: "Announcement",
  },
  "news-4": {
    title: "Ninh Thuan sees a sharp rise in summer 2026 tourist arrivals",
    excerpt:
      "Destinations such as Vinh Hy, Hang Rai, and the Nam Cuong sand dunes recorded visitor numbers up more than 30% compared to the same period last year.",
    content: [
      "According to preliminary figures from the Department of Culture, Sports and Tourism, Ninh Thuan welcomed about 320,000 visitors in June 2026, an increase of more than 30% over the same period in 2025.",
      "Popular destinations such as Vinh Hy Bay, Hang Rai, the Nam Cuong sand dunes, and Binh Tien beach remain top choices for visitors thanks to their unspoiled scenery and affordable costs.",
      "Many accommodations along Ninh Chu beach have been fully booked on weekends, and some hotels are planning to expand capacity to meet rising demand during the peak season.",
      "The provincial tourism sector also advises visitors to book rooms and tours at least 3-5 days in advance during the peak summer period to avoid availability issues.",
    ],
    category: "Economy",
  },
  "news-5": {
    title: "Warning of prolonged intense heat in Ninh Thuan next week",
    excerpt:
      "The regional hydro-meteorological station forecasts temperatures may exceed 38°C, advising residents to limit outdoor activity around midday.",
    content: [
      "The South Central Coast Hydro-Meteorological Station forecasts that from July 3-8, 2026, Ninh Thuan will experience a widespread, intense heatwave, with highs generally between 36-38°C, and above 38°C in some areas.",
      "Low humidity combined with dry, hot southwesterly winds is raising the risk of forest fires and fires in residential areas, particularly in Ninh Son and Bac Ai districts.",
      "Health authorities advise residents, especially the elderly and young children, to limit outdoor activity between 11:00 a.m. and 3:00 p.m., drink plenty of water, and avoid strenuous outdoor work.",
      "Grape and apple growers are also advised to increase watering and mulch around plant roots to reduce damage from the prolonged heat and drought.",
    ],
    category: "Weather",
  },
  "news-6": {
    title: "An Dong Bridge inaugurated, connecting the city center to the new urban area",
    excerpt:
      "The project helps ease congestion on Dao Long Bridge and shortens travel time between the two banks of the Dinh River.",
    content: [
      "On June 24, 2026, Phan Rang - Thap Cham City held an inauguration ceremony and opened An Dong Bridge across the Dinh River, connecting the city center with the new urban area to the east.",
      "The bridge is 210 meters long with 4 lanes, and is expected to significantly ease congestion on Dao Long Bridge, which is often jammed during rush hour.",
      "Construction began in early 2025 as part of the city's urban transport infrastructure development plan through 2030.",
      "City leaders say bringing An Dong Bridge into operation will drive development in the new urban area, attracting further housing and commercial service projects to the region.",
    ],
    category: "Transport",
  },
};
