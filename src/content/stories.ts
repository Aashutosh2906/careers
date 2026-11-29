// Activity 3, Round 1: Guess what's missing (scene 24). The class shouts the missing ingredient.

export type Ingredient = "ai" | "subject" | "human";

export const ingredientNames: Record<Ingredient, string> = {
  ai: "AI skill",
  subject: "Subject expertise",
  human: "Human touch",
};

export interface Story {
  job: string;
  name: string;
  story: string;
  missing: Ingredient;
  reveal: string;
}

export const stories: Story[] = [
  {
    job: "Chartered accountant",
    name: "Rohan",
    story: "Rohan is great with AI tools and his clients like him. But he never really learned tax law. When the AI gives him a wrong rule, he doesn't notice.",
    missing: "subject",
    reveal: "Without deep knowledge, he can't catch the AI's mistakes.",
  },
  {
    job: "Doctor",
    name: "Dr. Meera",
    story: "Dr. Meera knows medicine well and uses AI to read scans fast. But she never looks up from her screen, and her patients stop trusting her.",
    missing: "human",
    reveal: "Patients need to feel heard. That part can't be handed to a machine.",
  },
  {
    job: "Coder",
    name: "Arjun",
    story: "Arjun writes clean code and helps everyone on his team. But he refuses to try any AI tools, so every task takes him three times longer.",
    missing: "ai",
    reveal: "Knowing how to lead the intern makes good people faster.",
  },
  {
    job: "Journalist",
    name: "Sana",
    story: "Sana is kind, and people love talking to her. She uses AI to write fast. But she doesn't understand the farm law she is writing about, so the story has errors.",
    missing: "subject",
    reveal: "You can only check the AI if you know the topic yourself.",
  },
  {
    job: "Teacher",
    name: "Mr. Iyer",
    story: "Mr. Iyer knows physics deeply, and his students adore him. But he makes every worksheet by hand and works until midnight every day.",
    missing: "ai",
    reveal: "AI could give him his evenings back, and more time for his students.",
  },
];
