// Activity 3, Round 2: How jobs will split (scene 25). Nine jobs, each split three ways.

export interface Profession {
  name: string;
  ai: string[];
  subject: string[];
  human: string[];
}

export const professions: Profession[] = [
  {
    name: "Doctor",
    ai: ["Reads scans for warning signs", "Writes visit summaries"],
    subject: ["Knows the body and medicines", "Spots when the AI is wrong"],
    human: ["Listens to the patient", "Gives hard news with care"],
  },
  {
    name: "Farmer",
    ai: ["Predicts rain and pests", "Tracks crop prices"],
    subject: ["Knows the soil and seeds", "Knows what works on this land"],
    human: ["Works with the village co-op", "Decides when to take a risk"],
  },
  {
    name: "Teacher",
    ai: ["Makes practice worksheets", "Checks spelling and grammar"],
    subject: ["Knows the subject deeply", "Knows how children learn"],
    human: ["Notices a student who is struggling", "Makes the class feel safe"],
  },
  {
    name: "Chartered accountant",
    ai: ["Adds up and checks accounts", "Fills standard forms"],
    subject: ["Knows tax law", "Finds the risks in the numbers"],
    human: ["Earns the client's trust", "Gives honest advice"],
  },
  {
    name: "Software engineer",
    ai: ["Writes first drafts of code", "Finds simple bugs"],
    subject: ["Designs how the system fits together", "Makes sure the code is safe"],
    human: ["Understands what users really need", "Works well in a team"],
  },
  {
    name: "Fashion designer",
    ai: ["Makes quick sketches and colour ideas", "Spots trends"],
    subject: ["Knows fabric and how clothes are made", "Knows Indian crafts and weaves"],
    human: ["Has a taste and a story of their own", "Works with weavers and tailors"],
  },
  {
    name: "Journalist",
    ai: ["Turns notes into a first draft", "Translates between languages"],
    subject: ["Knows the topic and its history", "Checks facts and sources"],
    human: ["Talks to real people on the ground", "Decides what is fair to publish"],
  },
  {
    name: "Lawyer",
    ai: ["Searches old cases", "Drafts standard contracts"],
    subject: ["Knows the law", "Builds the argument"],
    human: ["Stands up for the client in court", "Keeps secrets and earns trust"],
  },
  {
    name: "Cricket coach",
    ai: ["Tracks every ball in the nets", "Finds patterns in match videos"],
    subject: ["Knows technique and tactics", "Plans the training"],
    human: ["Builds confidence after a bad game", "Picks the right player for the moment"],
  },
];
