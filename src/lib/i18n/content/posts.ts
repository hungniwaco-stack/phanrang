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
    title: "Ba Moi NH01-48 green grapes - VietGAP-certified organic vineyard",
    description:
      "Grapes picked fresh from the vineyard every morning, crisp and sweet, VietGAP-certified, nationwide delivery.",
    content: [
      "Ba Moi vineyard was one of the first in Ninh Thuan to farm organically, achieving VietGAP certification.",
      "The NH01-48 green grape variety is crisp with a subtle sweetness and small seeds, harvested and packed the same day.",
      "Besides fresh grapes, the vineyard also offers processed products like grape syrup, grape juice, and handcrafted grape wine.",
      "Orders accepted online, with delivery within the province and shipping via coach to other provinces.",
    ],
    priceLabel: "45,000 - 60,000₫/kg",
    highlights: ["VietGAP-certified", "Picked fresh from the vineyard", "Nationwide delivery"],
  },
  "p-ds-2": {
    title: "Ca Na sun-dried squid - Vacuum-sealed packaging",
    description:
      "Premium sun-dried squid selected from Ca Na fishermen's catch, naturally sun-dried, thick flesh, sweet ocean flavor.",
    content: [
      "This sun-dried squid is selected from the freshest catches of fishermen along the Ca Na coast.",
      "The squid is naturally sun-dried for one day, preserving its distinctive sweetness and chewiness, with no preservatives.",
      "Vacuum-sealed packaging, keeps up to 3 months in the freezer — great as a gift.",
      "Can be prepared many ways: grilled with chili salt, pan-fried with fish sauce, or stir-fried sweet and sour — all delicious.",
    ],
    priceLabel: "380,000 - 450,000₫/kg",
    highlights: ["Naturally sun-dried", "Vacuum-sealed", "Great as a gift"],
  },
  "p-ds-3": {
    title: "Ninh Thuan grape wine - Ba Moi Winery",
    description:
      "Naturally fermented wine from red Cardinal grapes, with the distinctive flavor of this sun-drenched land.",
    content: [
      "Ba Moi grape wine is fully naturally fermented from the red Cardinal grape variety grown in Ninh Thuan.",
      "A traditional aging process combined with modern technology produces a wine with a light tartness and a sweet finish.",
      "A great gift for Tet, for business partners, or to enjoy with family on holidays.",
      "Available in several bottle sizes: 500ml, 750ml, and a 2-liter jug.",
    ],
    priceLabel: "120,000 - 350,000₫/bottle",
    highlights: ["Naturally fermented", "Cardinal grape variety", "Multiple sizes available"],
  },
  "p-ds-4": {
    title: "Ninh Thuan dried apple chips - Specialty of a sun-drenched land",
    description:
      "Whole-piece chewy dried apples that retain their natural sweet-tart flavor, no preservatives.",
    content: [
      "Ninh Thuan apples are dried using cold-drying technology, preserving the natural sweet-tart flavor of the fresh fruit.",
      "The product contains no artificial sweeteners or preservatives, safe for both children and the elderly.",
      "Packed in convenient zip bags of 250g and 500g, easy to carry to work, school, or on trips.",
      "A popular specialty souvenir chosen by many travelers to bring home after a trip to Ninh Thuan.",
    ],
    priceLabel: "90,000 - 160,000₫/pack",
    highlights: ["Cold-dried to retain flavor", "No preservatives", "Convenient packaging"],
  },
  "p-ds-5": {
    title: "Phan Rang single-clove garlic - Distinctively pungent from sandy soil",
    description:
      "Single-clove garlic grown in coastal sandy soil, small firm cloves, richly aromatic oils.",
    content: [
      "Phan Rang garlic is famous for being grown in sandy loam soil under intense sun, which gives it a distinctively pungent flavor.",
      "Single-clove garlic (\"lonely garlic\") is a rare variety — each bulb has only one clove — with an oil content many times higher than regular garlic.",
      "Commonly used to make health-boosting garlic wine or as a seasoning for rich, flavorful dishes.",
      "Harvested seasonally and packed in breathable mesh bags for longer shelf life.",
    ],
    priceLabel: "150,000 - 300,000₫/kg",
    highlights: ["Grown in sandy soil", "Rare single-clove garlic", "Richly aromatic oils"],
  },
  "p-ds-6": {
    title: "Phan Rang grilled rice paper with shrimp paste",
    description:
      "Crispy grilled rice paper spread with shrimp paste and fried shallots — a quintessential coastal snack.",
    content: [
      "Grilled rice paper with shrimp paste is a familiar afternoon snack for the people of Phan Rang.",
      "The rice paper is grilled over charcoal, spread with a specially blended shrimp paste, topped with fried shallots and crispy pork fat bits.",
      "Available in bulk orders for gifts or events, carefully packed to stay crispy even over long-distance shipping.",
      "A balanced spicy-salty-sweet flavor, even better with homemade chili sauce on the side.",
    ],
    priceLabel: "10,000 - 15,000₫/piece",
    highlights: ["Charcoal-grilled", "Special shrimp paste", "Packaging keeps it crispy"],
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
