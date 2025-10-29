import { db } from "./db";
import { books, testimonials, faqs } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  // Seed Books
  const booksData = [
    {
      title: "Bhavishya Malika Puran Vol 1",
      volume: "Volume 1",
      description: "The foundation of Bhavishya Malika, explaining the cyclical nature of time, the four Yugas, signs of Kali Yuga's downfall, and the arrival of Lord Kalki.",
      coverImage: "/placeholder-book-1.jpg",
      languages: ["English", "Hindi", "Gujarati", "Punjabi", "Kannada"],
      amazonLinks: JSON.stringify({
        "English": "https://amzn.to/3PT4TLD",
        "Hindi": "https://amzn.to/48uQ5d6",
        "Gujarati": "https://amzn.to/3LvXCPi",
        "Punjabi": "https://amzn.to/3Rznb5U",
        "Kannada": "https://amzn.to/45Z3w3s"
      })
    },
    {
      title: "Bhavishya Malika Puran Part 2",
      volume: "Volume 2",
      description: "Deeper secrets about Lord Kalki - His birth, birthplace, and why He remains hidden. Narrates divine childhood pastimes and explains major upcoming events.",
      coverImage: "/placeholder-book-2.jpg",
      languages: ["Hindi", "English"],
      amazonLinks: JSON.stringify({
        "Hindi": "https://amzn.to/4hROxgY"
      })
    }
  ];

  await db.insert(books).values(booksData);
  console.log("✓ Books seeded");

  // Seed Testimonials
  const testimonialsData = [
    {
      name: "Rajesh Kumar",
      location: "Mumbai, Maharashtra",
      experience: "After practicing Trisandhya as guided by Panditji, my life has transformed completely. The divine protection and peace I experience is beyond words.",
      avatarUrl: null
    },
    {
      name: "Priya Sharma",
      location: "Delhi, India",
      experience: "Pandit Kashinath Mishra Ji's teachings on Bhavishya Malika opened my eyes to the truth of Sanatan Dharma. His selfless service is truly divine.",
      avatarUrl: null
    },
    {
      name: "Anil Patel",
      location: "Ahmedabad, Gujarat",
      experience: "The accuracy of Panditji's prophecies and his deep knowledge of sacred scriptures is unmatched. He is a true blessing for humanity.",
      avatarUrl: null
    }
  ];

  await db.insert(testimonials).values(testimonialsData);
  console.log("✓ Testimonials seeded");

  // Seed FAQs
  const faqsData = [
    {
      question: "What is Bhavishya Malika?",
      answer: "Bhavishya Malika is a scripture written approximately 600 years ago predicting the transition to Satya Yuga and events like World War 3, 64 types of pandemics, natural calamities, Lord Kalki's arrival, and the path to salvation.",
      category: "general"
    },
    {
      question: "Has Kaliyuga ended, or when will it end?",
      answer: "According to various scriptures, Kaliyuga ended after 5,000 years due to humanity's sinful deeds. The current period is a transition phase leading to Satya Yuga, which will begin by 2032.",
      category: "kaliyuga"
    },
    {
      question: "What is the path to salvation from coming destruction?",
      answer: "Follow the Trisandhya path - worshipping Lord Mahavishnu three times daily with prescribed mantras. Also read Shreemad Bhagwat Mahapuran and chant 'Madhav' regularly for divine protection.",
      category: "spiritual"
    }
  ];

  await db.insert(faqs).values(faqsData);
  console.log("✓ FAQs seeded");

  console.log("Database seeding complete!");
}

seed().catch(console.error);
