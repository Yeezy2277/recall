/** A minimal valid listening check (the shape Claude's raw structured output takes) for tests. */
export const LISTENING_RAW = {
  title: "A short exchange",
  instructions: "Listen, then answer.",
  recording: {
    label: "Au marché",
    plays: 2,
    lines: [
      { speaker: "Vendeur", text: "Bonjour ! Vous voulez du pain ?" },
      { speaker: "Client", text: "Oui, une baguette, s'il vous plaît." },
    ],
  },
  items: [
    { kind: "choice", prompt: "Que veut le client ?", options: ["Du pain", "Du lait", "Du fromage"], answer: 0, key: "Du pain" },
    { kind: "short", prompt: "Comment le client dit-il merci ou s'il vous plaît ?", options: [], answer: null, key: "s'il vous plaît" },
  ],
};
