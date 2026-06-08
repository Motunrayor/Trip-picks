import { PrismaClient } from "@prisma/client/extension";

const prisma = new PrismaClient();

const activities = [
  {
    id: "act_001",
    title: "Nike Art Gallery",
    category: "Culture",
    area: "Lekki",
    durationMinutes: 120,
    priceLevel: 1,
    rating: 4.8,
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Secretary_Blinken_Attends_Event_at_Nike_Art_Gallery_-_53485503349.jpg",
    description:
      "Explore one of West Africa's largest art collections, with paintings, textiles, sculpture, and friendly gallery guides.",
    tags: ["art", "gallery", "culture", "indoor"]
  },
  {
    id: "act_002",
    title: "Lekki Conservation Centre",
    category: "Nature",
    area: "Lekki",
    durationMinutes: 150,
    priceLevel: 2,
    rating: 4.6,
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Canopy%20walk%20-%20Lekki%20conservation%20center.jpg",
    description:
      "Walk shaded trails and the famous canopy walkway through a calm wetland reserve in the city.",
    tags: ["nature", "walks", "canopy", "outdoor"]
  },
  {
    id: "act_003",
    title: "Tarkwa Bay Beach",
    category: "Beach",
    area: "Tarkwa Bay",
    durationMinutes: 240,
    priceLevel: 2,
    rating: 4.4,
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Tarkwa%20Bay%20Beach%20Front.jpg",
    description:
      "Take a short boat ride to a sheltered beach for swimming, snacks, surfing lessons, and a slower afternoon.",
    tags: ["beach", "water", "boat", "outdoor"]
  },
  {
    id: "act_004",
    title: "Terra Kulture",
    category: "Culture",
    area: "Victoria Island",
    durationMinutes: 120,
    priceLevel: 3,
    rating: 4.5,
    imageUrl:
      "https://terrakulture.com/wp-content/uploads/2023/03/terra-kulture-1.png",
    description:
      "Catch a stage play, browse books and crafts, or settle in for Nigerian food in a lively cultural space.",
    tags: ["theatre", "food", "books", "culture"]
  },
  {
    id: "act_005",
    title: "Freedom Park",
    category: "History",
    area: "Lagos Island",
    durationMinutes: 90,
    priceLevel: 1,
    rating: 4.3,
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Freedom%20Park%20At%20Lagos%2C%20Island%2C%20Nigeria.jpg",
    description:
      "Visit a former colonial prison transformed into a park, concert venue, and heritage stop.",
    tags: ["history", "music", "park", "heritage"]
  },
  {
    id: "act_006",
    title: "Balogun Market",
    category: "Shopping",
    area: "Lagos Island",
    durationMinutes: 150,
    priceLevel: 2,
    rating: 4.2,
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/2007%20Balogun%20Market%20Lagos%20Nigeria%209395578408.jpg",
    description:
      "Navigate a dense, energetic market known for fabrics, clothing, accessories, and bargaining.",
    tags: ["market", "shopping", "fashion", "local"]
  },
  {
    id: "act_007",
    title: "Jazzhole",
    category: "Music",
    area: "Ikoyi",
    durationMinutes: 75,
    priceLevel: 2,
    rating: 4.7,
    imageUrl:
      "https://www.jazzholelagos.org/images/402_compressed.jpg",
    description:
      "Browse vinyl, books, and records in a relaxed Lagos institution with a deeply curated music feel.",
    tags: ["music", "books", "vinyl", "indoor"]
  }
];

async function main() {
  for (const activity of activities) {
    await prisma.activity.upsert({
      where: { id: activity.id },
      update: activity,
      create: activity
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
