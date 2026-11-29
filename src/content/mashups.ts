// Activity 2, Round 3: the mash-up machine (scene 20).
// aiIdeas are the Intern's pre-written ideas, revealed after the class has shared theirs.

export interface Mashup {
  a: string;
  b: string;
  aiIdeas: string[];
}

export const mashups: Mashup[] = [
  {
    a: "Cricket",
    b: "Farming",
    aiIdeas: [
      "A pitch care service that uses farm know-how to grow better grass for local grounds",
      "A village cricket league where the prize is seeds and tools",
      "Rain alerts for both farmers and match organisers",
    ],
  },
  {
    a: "Cooking",
    b: "Physics",
    aiIdeas: [
      "A cooking class that explains why a dosa turns crispy",
      "A pressure cooker that tells your phone when the dal is ready",
      "A video channel that tests kitchen myths with simple experiments",
    ],
  },
  {
    a: "Music",
    b: "Maths",
    aiIdeas: [
      "An app that teaches fractions with tabla rhythms",
      "Songs that make times tables easy to remember",
      "A class that shows the number patterns inside ragas",
    ],
  },
  {
    a: "Fashion",
    b: "Recycling",
    aiIdeas: [
      "A brand that turns old school uniforms into bags",
      "A swap shop for festival clothes",
      "A tailor service that restyles old sarees into new outfits",
    ],
  },
  {
    a: "Monsoon",
    b: "Apps",
    aiIdeas: [
      "An app where neighbours mark flooded roads as it happens",
      "A delivery service that only uses roads that stay dry",
      "Alerts that tell schools to close before the water rises",
    ],
  },
];
