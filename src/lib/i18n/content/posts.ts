// Bản dịch tiếng Anh cho Post (title/description/content/priceLabel/highlights).
// Khớp id với `posts` trong src/lib/mock-data.ts. Không dịch: price (number),
// address (giữ nguyên tên đường tiếng Việt), ward, phone.
export interface PostTranslation {
  title: string;
  description: string;
  content: string[];
  priceLabel?: string;
  highlights?: string[];
}

export const postTranslations: Record<string, PostTranslation> = {
  // ================= RAO VẶT =================
  "p-rv-1": {
    title: "Residential land for sale, frontage on Yen Ninh street, river view",
    description:
      "100m² plot with red-book title, sole owner, frontage on Yen Ninh street, near Dao Long bridge, convenient for business.",
    content: [
      "Owner selling a 100m² residential land plot (5m x 20m), fronting Yen Ninh street, Dai Son ward, Phan Rang - Thap Cham City.",
      "The land has a red-book title, is currently vacant, with clear legal status — same-day notarization support for the ownership transfer.",
      "Located about 2km from Phan Rang market, close to schools and a hospital, very convenient for building a home or a storefront business.",
      "Price slightly negotiable for serious buyers — contact the owner directly to view the land any day of the week.",
    ],
    priceLabel: "1.2 billion VND",
  },
  "p-rv-2": {
    title: "Honda Vision 2022 motorbike for sale, like-new condition",
    description:
      "Owner-driven, only 8,000km, regularly serviced, full paperwork, Ninh Thuan plates.",
    content: [
      "Honda Vision 2022, moss green, owned and ridden since new, about 8,000km on the odometer.",
      "Always serviced on schedule at the dealership, never crashed or flooded, engine runs smoothly.",
      "Full registration papers, Ninh Thuan plates, ownership transfer support for buyers from other provinces.",
      "Available to view and test-ride at home, in Phu Ha ward.",
    ],
    priceLabel: "28 million VND",
  },
  "p-rv-3": {
    title: "Hiring restaurant waitstaff, salary 6-8 million VND/month",
    description:
      "A seafood restaurant on Ninh Chu beach needs 5 waitstaff, meals and accommodation included.",
    content: [
      "A seafood restaurant on Ninh Chu beach urgently needs to hire 5 waitstaff, ages 18-30.",
      "Requirements: quick and energetic, able to handle peak-hour pressure, restaurant/hotel experience preferred.",
      "Benefits: salary 6-8 million VND/month depending on ability, 2 meals included, accommodation support for staff from out of town, holiday bonuses.",
      "Shift work, one day off per week on rotation. Applicants please contact the manager directly at the number below.",
    ],
    priceLabel: "6 - 8 million VND/month",
  },
  "p-rv-4": {
    title: "Fully furnished room for rent near the university, student-friendly price",
    description:
      "20m² room with a loft, air conditioning, wifi, flexible hours, good neighborhood security.",
    content: [
      "Newly built rooming house, 20m² room with a loft, private bathroom, air conditioning, water heater, and free high-speed wifi.",
      "Secure area with a guard on duty, flexible entry hours, suitable for students and working professionals.",
      "Close to a market, mini-mart, and eateries, about 3km from the city center.",
      "Rent already includes electricity and water at standard state rates, with free parking on the premises.",
    ],
    priceLabel: "2 million VND/month",
  },
  "p-rv-5": {
    title: "Clearance sale: wooden living room table and chair set, 90% new",
    description:
      "Natural wood set — one table, four chairs, only 6 months old, urgent sale due to relocation.",
    content: [
      "Family moving to Nha Trang, so we need to sell our natural wood living room table and chair set.",
      "Set includes 1 coffee table and 4 single chairs, used for about 6 months only, no termite damage or scratches.",
      "Free delivery within a 5km radius of central Phan Rang.",
      "Available to view in person before you decide to buy.",
    ],
    priceLabel: "3.5 million VND",
  },
  "p-rv-6": {
    title: "Coffee shop for transfer, stable ongoing business",
    description:
      "150m² shop with frontage on a major street, steady regular customers, fully equipped.",
    content: [
      "Transferring a coffee shop that has been running steadily for over 2 years due to a job relocation.",
      "150m² floor area, frontage on a major street, densely populated area near schools and offices.",
      "Includes full handover of equipment: coffee machine, tables and chairs, counter, signage, and the regular customer base.",
      "Transfer price negotiable, preference given to buyers with F&B business experience.",
    ],
    priceLabel: "150 million VND",
  },
  "p-rv-7": {
    title: "Kia Morning 2019 for sale, lightly used family car",
    description:
      "45,000km driven, fully serviced at the dealership, no recurring issues, clear paperwork.",
    content: [
      "Kia Morning 2019, automatic transmission, white, owner-driven, exactly 45,000km on the odometer.",
      "Always serviced at the official dealership with full service invoices, never in an accident or flooded.",
      "Interior still like new, air conditioning ice-cold, all features working 100%.",
      "Inspection at the dealership available before purchase, reasonable price negotiation for serious buyers.",
    ],
    priceLabel: "245 million VND",
  },
  "p-rv-8": {
    title: "Commercial space for rent, frontage at Phan Rang market",
    description:
      "40m² space right on the market frontage, suitable for clothing or general goods retail.",
    content: [
      "Commercial space for rent, 40m² floor area, 4m-wide frontage, located right at the central Phan Rang market area.",
      "High foot-traffic location, suitable for a clothing store, general goods, accessories, or a small office.",
      "Space is move-in ready, long-term lease available at a preferential rate.",
      "No agents — contact the owner directly for consultation and viewing.",
    ],
    priceLabel: "8 million VND/month",
  },

  // ================= DỊCH VỤ =================
  "p-dv-1": {
    title: "Bien Xanh Restaurant - Fresh live seafood in Ninh Chu",
    description:
      "Seafood restaurant with a Ninh Chu beach view, varied menu, clearly listed prices.",
    content: [
      "Bien Xanh Restaurant sits right on Ninh Chu beach, with an airy space seating over 200 guests.",
      "A varied menu of fresh live seafood: lobster, king crab, sun-dried squid, and steamed grouper.",
      "Prices are clearly posted, service is professional, and the restaurant accepts bookings for weddings, conferences, and company parties.",
      "Ample parking, plus a dedicated family area for guests with young children.",
    ],
    priceLabel: "150,000 - 500,000₫/dish",
    highlights: ["Beautiful beach view", "Fresh live seafood", "Great for group events"],
  },
  "p-dv-2": {
    title: "Ninh Chu Sea View Hotel",
    description:
      "3-star hotel right on Ninh Chu beach, sea-view rooms, outdoor pool.",
    content: [
      "Ninh Chu Sea View Hotel enjoys a prime beachfront location, 6km from the city center.",
      "60 standard 3-star rooms, most with a sea view, fully equipped with modern amenities.",
      "Features an outdoor pool, a restaurant serving breakfast buffet, and a garden area for small events.",
      "Airport transfer support to/from Cam Ranh Airport, plus tour bookings to Ninh Thuan's famous landmarks.",
    ],
    priceLabel: "550,000 - 1,200,000₫/night",
    highlights: ["Right on the beach", "Outdoor pool", "Airport transfer"],
  },
  "p-dv-3": {
    title: "All-inclusive coral snorkeling tour at Vinh Hy Bay",
    description:
      "Snorkel over coral reefs, ride a glass-bottom boat, and enjoy fresh seafood at Ninh Thuan's most beautiful bay.",
    content: [
      "An all-inclusive tour departing from central Phan Rang, with hotel pickup, visiting Vinh Hy Bay in a single day.",
      "Guests get to ride a glass-bottom boat to view the coral, or go snorkeling for those who want to explore further.",
      "Includes a seafood lunch on a floating raft in the bay, plus stops at Hang Rai and Bai Kinh on the way back.",
      "Price includes pickup transport, boat tickets, tour guide, travel insurance, and lunch.",
    ],
    priceLabel: "450,000₫/person",
    highlights: ["Glass-bottom boat", "Seafood lunch included", "Stop at Hang Rai"],
  },
  "p-dv-4": {
    title: "Cheap motorbike rental - Delivered anywhere in Phan Rang",
    description:
      "Rental service for manual and automatic motorbikes, latest models, delivered to your hotel.",
    content: [
      "Rental shop offering a range of motorbikes: manual, automatic, and semi-automatic, for both city travel and long road trips.",
      "Bikes are regularly serviced, with full paperwork, and come with a helmet and raincoat.",
      "Free delivery and pickup to your hotel or homestay within inner Phan Rang.",
      "Free route advice for trips to Vinh Hy, Mui Dinh, and the Nam Cuong sand dunes for touring travelers.",
    ],
    priceLabel: "120,000 - 250,000₫/day",
    highlights: ["Delivered to your door", "Latest model bikes", "Free route advice"],
  },
  "p-dv-5": {
    title: "Huong Sen Spa - Skincare & relaxing massage",
    description:
      "A quiet spa space offering professional facial care and body massage.",
    content: [
      "Huong Sen Spa offers facial care treatments, body massage, and natural-product skin brightening.",
      "A team of well-trained, skilled therapists, with a private and relaxing atmosphere.",
      "Money-saving combo packages available for loyal customers and monthly promotions.",
      "Book by phone in advance to be served on time without waiting.",
    ],
    priceLabel: "200,000 - 600,000₫/treatment",
    highlights: ["Natural products", "Private space", "Money-saving combos available"],
  },
  "p-dv-6": {
    title: "Ba Nam Fish Cake Noodle Soup - 30 years of traditional flavor",
    description:
      "A well-known family-run eatery famous for its rich banh canh fish cake noodle soup, at a budget-friendly price.",
    content: [
      "Ba Nam Fish Cake Noodle Soup has served the people of Phan Rang for over 30 years, loved across generations.",
      "The fish cake is handmade daily from fresh fish, the broth is subtly sweet, and the noodles have just the right chewy texture.",
      "A small shop that's always packed in the morning, with very affordable prices suited to students' budgets.",
      "Best to arrive before 9 a.m., as the shop often sells out early.",
    ],
    priceLabel: "20,000 - 30,000₫/bowl",
    highlights: ["30 years of family tradition", "Budget-friendly", "Handmade fish cake"],
  },

  // ================= ĐẶC SẢN =================
  "p-ds-1": {
    title: "NH01-48 green grapes - A specialty of Ninh Thuan's vineyard country",
    description:
      "NH01-48 is a green table-grape variety grown in the Ninh Thuan (Phan Rang) vineyard region, crisp and lightly sweet; visitors can stop by the vineyards.",
    content: [
      "NH01-48 is a table-grape variety grown in the Ninh Thuan vineyard region around Phan Rang. The fruit is crisp with a lightly sweet taste and is usually enjoyed fresh.",
      "Ninh Thuan is one of the country's major grape-growing regions thanks to its sunny, low-rainfall climate. Long rows of green grape trellises are a familiar sight for visitors to Phan Rang.",
      "Some vineyards in Ninh Hai and nearby communes welcome visitors for sightseeing, photos and learning how grapes are grown. It is best to check opening times and the harvest season locally before you go.",
      "Besides fresh grapes, the region also makes grape syrup, grape juice and grape wine, which visitors often ask about.",
    ],
    highlights: ["Table-grape variety", "Famous grape-growing region", "Vineyards open to visitors"],
  },
  "p-ds-2": {
    title: "Ca Na sun-dried squid - A taste of the Ninh Thuan sea",
    description:
      "Sun-dried squid is a familiar dried-seafood specialty of the Ca Na coast: fresh squid dried for about a day, thick flesh, sweet ocean flavor, usually grilled and eaten hot.",
    content: [
      "Sun-dried squid is a specialty tied to the fishing villages along the Ninh Thuan coast, including Ca Na. Fresh squid is dried in the sun for a short time, so the flesh stays thick, soft and sweet with the taste of the sea.",
      "Ca Na has a scenic coastline of rocks and sand, so many visitors combine sea views with local seafood on the spot.",
      "The squid is usually grilled over charcoal and eaten hot with chili salt or garlic fish-sauce dip. It can also be fried, stir-fried or cooked in other ways.",
      "When in Ca Na, you can stop by the beach area and local seafood eateries to try it; choose a place with a clear source for its seafood.",
    ],
    highlights: ["Seafood of the Ca Na coast", "Usually grilled and eaten hot", "Pairs well with sea views"],
  },
  "p-ds-3": {
    title: "Ninh Thuan grape wine - A signature of vineyard country",
    description:
      "Grape wine is a product closely tied to the Ninh Thuan vineyard region; visitors often learn how it is made when touring the vineyards.",
    content: [
      "Grape wine is a well-known product tied to the Ninh Thuan vineyard region. It is made from locally grown grapes, often red varieties such as Cardinal.",
      "For visitors it is part of exploring grape country: besides admiring the vineyards, many people are curious how the grapes become wine.",
      "Some producers in the region introduce their winemaking process to visiting guests. Contact them in advance to ask about visiting schedules and what is on offer.",
      "The wine typically has a light tartness and a sweet finish. Drink in moderation and do not drive afterwards.",
    ],
    highlights: ["Tied to the grape region", "Learn how wine is made", "Light tartness, sweet finish"],
  },
  "p-ds-4": {
    title: "Ninh Thuan dried apple chips - A treat from the sun-drenched land",
    description:
      "Ninh Thuan apples have a sweet-tart taste and are made into chewy dried apples - a distinctive snack of this sunny, windy region that many visitors know.",
    content: [
      "Apples are one of the familiar fruits of Ninh Thuan's sunny, windy land. They taste sweet and tart and are eaten fresh or made into chewy dried apples.",
      "Chewy dried apple is a tangy-sweet snack that is easy to carry on a trip, and a specialty many visitors know when they come to Phan Rang.",
      "Apples are grown in upland communes such as those in Ninh Son. If you visit, you can combine it with nearby sights, and it is best to ask about the season beforehand.",
    ],
    highlights: ["Natural sweet-tart taste", "A distinctive snack", "Easy to carry on trips"],
  },
  "p-ds-5": {
    title: "Phan Rang garlic - The flavor of coastal sandy soil",
    description:
      "Phan Rang garlic is grown in coastal sandy loam and known for its rich, pungent aroma; garlic fields are a distinctive sight of this land.",
    content: [
      "Garlic is one of the characteristic crops of the Phan Rang area. It is grown in sandy loam in coastal communes, where plenty of sun and wind give the bulbs a rich, pungent aroma.",
      "In harvest season, wide fields of garlic and shallots are a familiar sight for visitors passing through Phan Rang's coastal communes.",
      "Garlic is used to season many local dishes and, following folk practice, to make garlic wine.",
      "Ask local people about the harvest season to find the right time to visit the fields.",
    ],
    highlights: ["Grown in sandy loam", "Rich, pungent aroma", "Seasonal garlic fields"],
  },
  "p-ds-6": {
    title: "Phan Rang grilled rice paper with shrimp paste - A street snack",
    description:
      "Grilled rice paper with shrimp paste is a familiar Phan Rang snack: charcoal-crisped rice paper spread with shrimp paste and fried shallots, spicy, salty and sweet.",
    content: [
      "Grilled rice paper with shrimp paste is a familiar snack of Phan Rang people, usually sold on street corners in the afternoon.",
      "The rice paper is grilled crisp over charcoal, spread with a specially blended shrimp paste and fried shallots, and eaten hot. The spicy, salty and sweet flavors balance well, and chili sauce on the side makes it even richer.",
      "It is an easy dish to try and suits a stroll around Phan Rang at the end of the day. Ask local people for well-known stalls.",
    ],
    highlights: ["Charcoal-grilled", "Specially blended shrimp paste", "An afternoon snack"],
  },

  // ================= ĐỊA DANH =================
  "p-dd-1": {
    title: "Vinh Hy Bay - One of the most beautiful bays in Vietnam",
    description:
      "Vinh Hy Bay - a national scenic heritage site in Vinh Hai commune, Ninh Hai, 42km from Phan Rang. Crystal-clear water, diverse coral reefs, ringed by the Nui Chua mountains.",
    content: [
      "Vinh Hy Bay is an unspoiled bay in Vinh Hai commune, Ninh Hai district, about 42km from central Phan Rang - Thap Cham City. It was recognized as a national scenic heritage site by Vietnam's Ministry of Culture, Sports and Tourism in January 2020, and is widely regarded as one of the most beautiful bays in Vietnam.",
      "The bay is enclosed by the majestic Nui Chua mountain range on three sides, open to the sea only from the southeast, giving it crystal-clear turquoise water and a scene that is both untouched and dreamlike.",
      "Visitors can take a glass-bottom boat to view the coral reefs, go snorkeling, or watch the sunset from Vinh Hy Pass — the well-known coastal mountain road connecting Vinh Hy to Binh Tien.",
      "Around the bay are many floating raft restaurants serving fresh seafood caught right on the spot, a regular stop on any Ninh Thuan itinerary.",
    ],
    highlights: ["National scenic heritage site", "Glass-bottom boat & coral snorkeling", "Spectacular Vinh Hy pass"],
  },
  "p-dd-2": {
    title: "Po Klong Garai Towers - Ninh Thuan's oldest Cham relic",
    description:
      "Po Klong Garai Towers - an ancient Cham tower cluster built in the late 13th century, a Special National Heritage Site and cultural symbol of Ninh Thuan, home to the annual Kate festival.",
    content: [
      "Po Klong Garai Towers form an ancient Cham temple complex on Trau Hill, Do Vinh ward, Phan Rang - Thap Cham City, built by Cham king Jaya Simhavarman III (Che Man) in the late 13th to early 14th century to honor King Po Klong Garai, and recognized today as a Special National Heritage Site.",
      "The complex includes 3 structures: the 20.5m Main Tower dedicated to King Po Klong Garai, the 9.31m Fire Tower, and the 8.56m Gate Tower, representing the pinnacle of Cham architectural and sculptural art.",
      "According to Cham legend, Po Klong Garai was a king credited with major achievements helping the Cham people build irrigation systems and dams to develop agriculture — the tower was built roughly a century after his death as an act of enduring reverence.",
      "The site hosts the Kate festival each year, the most important festival of the Brahmanist Cham community. From the hilltop, visitors can take in a panoramic view of Phan Rang - Thap Cham City.",
    ],
    highlights: ["Special National Heritage Site", "13th-14th century Cham architecture", "Annual Kate festival"],
  },
  "p-dd-3": {
    title: "Nam Cuong sand dunes - A miniature desert in the heart of Ninh Thuan",
    description:
      "Nam Cuong sand dunes cover about 700 hectares in An Hai commune, Ninh Phuoc, 7km from Phan Rang - a miniature desert that shifts color with the sunlight, stunning at sunrise.",
    content: [
      "The Nam Cuong sand dunes span roughly 700 hectares (7 km²) in Tuan Tu hamlet, An Hai commune, Ninh Phuoc district, about 7km from central Phan Rang - Thap Cham City, often described as Ninh Thuan's own miniature desert.",
      "Unlike the red sand of Mui Ne, Nam Cuong's sand shifts color with the sunlight — pale white in early morning, golden at midday, and reddish-gold at sunset — with rippling terrain that continuously changes shape with the wind.",
      "The ideal time to visit is around 5:00–7:00 AM, when the early sun casts a golden glow over the dunes and the air is still cool — perfect for photography.",
      "Visitors can try sand sledding, ride off-road vehicles, or catch sight of Cham women in traditional dress carrying water baskets across the dunes.",
    ],
    highlights: ["About 700 hectares", "Sand that shifts color with sunlight", "Sand sledding & off-road vehicles"],
  },
  "p-dd-4": {
    title: "Hang Rai - A wonder of green moss-covered rocks by the sea",
    description:
      "Hang Rai - a fossilized coral reef rock formation inside Nui Chua National Park (a UNESCO Biosphere Reserve), famous for green moss covering the rocks during the rough-sea season.",
    content: [
      "Hang Rai is an ancient rock formation inside Nui Chua National Park, in Thai An hamlet, Vinh Hai commune, about 30km from central Phan Rang - Thap Cham City, known for terrain formed from a coral reef fossilized over millions of years, nicknamed the \"Moon Rock Beach\".",
      "Nui Chua National Park was recognized by UNESCO as a World Biosphere Reserve in 2021, protecting a rare dry-forest ecosystem uncommon in Southeast Asia across a total area of more than 106,000 hectares.",
      "Its most special feature is a stretch of rock weathered over millions of years — during the rough-sea season (roughly September to March), green moss covers it, creating a striking landscape. When the tide rises, seawater spills over the rock shelf, creating an effect like a waterfall flowing back out to sea.",
      "From Hang Rai, you can take in a panoramic view of the jade-green bay. Nearby are also Bai Kinh beach and Dam Vua (King's Lagoon), famous for their salt fields and stunning sunsets.",
    ],
    highlights: ["Coral reef fossilized over millions of years", "UNESCO Biosphere Reserve", "Green moss in rough-sea season"],
  },
  "p-dd-5": {
    title: "Bau Truc pottery village - The oldest pottery village in Southeast Asia",
    description:
      "A traditional Cham pottery village known for its hand-shaping technique and unique open-air firing.",
    content: [
      "Bau Truc pottery village, in Phuoc Dan town, Ninh Phuoc district, is considered one of the oldest surviving pottery villages in Southeast Asia.",
      "What makes it special is that artisans don't use a pottery wheel — they shape the clay entirely by hand while moving around the piece.",
      "The pottery is fired in the open air rather than in a kiln, producing naturally mottled color patterns unique to each piece.",
      "The art of Bau Truc pottery-making has been inscribed by UNESCO on the List of Intangible Cultural Heritage in Need of Urgent Safeguarding.",
    ],
    highlights: ["UNESCO heritage", "Hand-shaped pottery", "Open-air firing"],
  },
  "p-dd-6": {
    title: "Mui Dinh - An unspoiled southeastern headland",
    description:
      "An untouched peninsula with sand dunes, blue sea, and a century-old lighthouse.",
    content: [
      "Mui Dinh, in Phuoc Dinh commune, Thuan Nam district, boasts a rare, untouched beauty where sand dunes, sea, and rocky mountains meet.",
      "The Mui Dinh lighthouse, built during the French colonial era, is a must-see checkpoint — from atop it you can view the entire peninsula.",
      "Golden sand dunes stretch down to the sea, creating a surreal landscape perfect for overnight camping under the stars.",
      "The road into Mui Dinh is fairly rough, so it's best to rent an off-road motorbike or a pickup truck for safe travel.",
    ],
    highlights: ["Century-old lighthouse", "Dunes meeting the sea", "Stargazing camping"],
  },
  "p-dd-7": {
    title: "My Nghiep brocade weaving village",
    description:
      "A traditional Cham brocade weaving village with unique patterns dating back more than 700 years.",
    content: [
      "My Nghiep weaving village sits next to Bau Truc pottery village, preserving the traditional Cham brocade weaving craft for over 700 years.",
      "The brocade here stands out for its intricate geometric patterns and vibrant colors, woven entirely by hand on wooden looms.",
      "Visitors can watch the weaving process and buy items like scarves, bags, and skirts as souvenirs.",
      "Many households in the village still carry on the weaving craft across generations, helping preserve Cham culture.",
    ],
    highlights: ["700 years of history", "Handwoven", "Unique Cham patterns"],
  },
  "p-dd-8": {
    title: "Binh Tien Beach - A green jewel in northern Ninh Thuan",
    description:
      "An unspoiled beach with water as clear as jade, few tourists, and absolute tranquility.",
    content: [
      "Binh Tien Beach sits on the border between Ninh Thuan and Khanh Hoa, often described as a green jewel that has retained its untouched character.",
      "The water is clear all the way to the bottom, the sand is soft and white, and surrounding mountains create a peaceful setting.",
      "Because it's still relatively unknown, it's a great spot for those wanting a getaway away from the crowds.",
      "The area is developing more resorts and tourism services but still retains its natural beauty.",
    ],
    highlights: ["Crystal-clear water", "Few tourists", "Peaceful atmosphere"],
  },
};
