// Bản dịch tiếng Anh cho Article (title/excerpt/content/category).
// Khớp id với `articles` trong src/lib/mock-data.ts.
export interface ArticleTranslation {
  title: string;
  excerpt: string;
  content: string[];
  category: string;
}

export const articleTranslations: Record<string, ArticleTranslation> = {
  "art-1": {
    title: "A self-guided 3-day, 2-night Phan Rang travel guide",
    excerpt:
      "A detailed itinerary covering Vinh Hy Bay, Nam Cuong sand dunes, the Cham towers, and local specialties.",
    content: [
      "Phan Rang - Thap Cham (Ninh Thuan) is becoming an increasingly popular destination thanks to its year-round sunny climate and varied landscapes, from beaches to sand dunes to mountains.",
      "Day 1: Start the morning at Po Klong Garai Cham Towers, then visit Bau Truc pottery village and My Nghiep weaving village to learn about Cham culture. In the afternoon, rest at a hotel on Ninh Chu beach.",
      "Day 2: Spend the whole day at Vinh Hy Bay — take a glass-bottom boat to see the coral, have a seafood lunch on a floating raft, then stop by Hang Rai and Dam Vua (King's Lagoon) in the afternoon to watch the sunset.",
      "Day 3: Conquer the Nam Cuong sand dunes at sunrise, then pick up grapes, apples, and sun-dried squid as souvenirs before leaving Phan Rang.",
      "Tip: rent a motorbike for flexible travel, and bring sunscreen — Ninh Thuan's climate is quite intense year-round.",
    ],
    category: "Travel",
  },
  "art-2": {
    title: "5 Ninh Thuan specialties you must try in Phan Rang",
    excerpt:
      "From grapes and apples to garlic, sun-dried squid, and wine — a look at the specialties that made this sun-drenched region famous.",
    content: [
      "Ninh Thuan's year-round sunny, windy climate is a gift from nature — and it's exactly what gives rise to specialties found nowhere else.",
      "1. Ninh Thuan grapes: the crisp, sweet NH01-48 green grape variety, grown to VietGAP standards at well-known gardens like Ba Moi.",
      "2. Ninh Thuan apples: large, crisp, with a balanced sweet-tart flavor, often processed into chewy dried apple snacks as gifts.",
      "3. Phan Rang garlic: grown in coastal sandy soil, including the rare single-clove garlic prized for its strong, aromatic oils.",
      "4. Ca Na sun-dried squid: naturally sun-dried, thick and sweet-fleshed, a favorite snack among food connoisseurs.",
      "5. Grape wine: fermented from the red Cardinal grape variety, with a light tartness and sweet finish, perfect as a gift.",
    ],
    category: "Cuisine",
  },
  "art-3": {
    title: "Tips for chasing clouds and sunrise at Nam Cuong sand dunes",
    excerpt:
      "What time to go, what to bring, and the best spots to photograph at this famous dune field near central Phan Rang.",
    content: [
      "The Nam Cuong sand dunes are just about 15 minutes by motorbike from central Phan Rang, making them a favorite sunrise spot for young travelers and photographers.",
      "The best time is to arrive at the dunes around 5 a.m. to catch the first rays of light sweeping across the sand.",
      "Bring easy slip-off footwear (the sand is fine but heats up quickly once the sun is up), drinking water, and a checkered scarf (khan ran) for photos.",
      "Late afternoon is just as beautiful, with golden-orange sunset light covering the dunes — a good option for those who can't make it early.",
    ],
    category: "Travel",
  },
  "art-4": {
    title: "Discovering Cham culture through Po Klong Garai Towers and Bau Truc village",
    excerpt:
      "A journey into the unique Cham cultural heritage still preserved in Ninh Thuan, through ancient tower architecture and traditional pottery craft.",
    content: [
      "Ninh Thuan is home to a large Cham community, preserving many distinctive traditional cultural values.",
      "Po Klong Garai Towers are a clear testament to the pinnacle of Cham architecture and sculpture from the 13th-14th centuries, now ranked as a Special National Heritage Site.",
      "Not far away, Bau Truc pottery village still preserves the traditional hand-shaping technique — without a pottery wheel — and open-air firing methods that are centuries old.",
      "Visiting the nearby My Nghiep brocade weaving village as well gives travelers a fuller picture of Cham cultural life.",
    ],
    category: "Culture",
  },
  "art-5": {
    title: "Best time to visit Vinh Hy Bay — tips for snorkeling and coral viewing",
    excerpt:
      "The ideal season, reference tour prices, and things to note when snorkeling at Ninh Thuan's most beautiful bay.",
    content: [
      "Vinh Hy Bay is beautiful year-round, but the ideal window is from January to August, when the sea is calm and the water is clear — perfect for coral viewing.",
      "During the rougher-sea season from September to December, waves are bigger, but you can instead admire the green moss covering the rocks at nearby Hang Rai.",
      "Reference prices for an all-inclusive tour range from 400,000 - 500,000 VND per person, including transport, a glass-bottom boat, and a seafood lunch.",
      "Bring your own life jacket and swim goggles if you want to snorkel, and book at least a day ahead during peak season.",
    ],
    category: "Travel",
  },
  "art-6": {
    title: "How to post an effective classified ad on hungniwaco.com",
    excerpt:
      "Tips on writing titles, choosing photos, and describing your product so your listing reaches more buyers.",
    content: [
      "An effective listing starts with a clear title: highlight the product/service name, key features, and location (ward/commune) so it's easy for viewers to find.",
      "Photos should be taken in good lighting, from multiple angles (for goods) or showing the actual space (for services and real estate).",
      "The description should be honest about condition, with a clear price (or 'contact for price' if negotiable), plus accurate contact information.",
      "After you submit your listing, hungniwaco.com's moderation team will review it within 24 hours before it goes live.",
    ],
    category: "Guide",
  },
};
