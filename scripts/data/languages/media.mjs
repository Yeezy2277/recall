// The media ladder: listening and reading by track and level. /media and the
// module pages pick one rung that matches the module's level; a module is
// never handed the whole list. Names only: availability changes, so the app
// links to a search rather than to an episode that may move.

export const mediaProtocol = [
  "Listen cold, no subtitles: write the gist in 2–3 sentences in the target language.",
  "Listen again with the transcript or subtitles in the target language (never Russian).",
  "Mine 8–12 phrases: C1 collocations for English, cognates and this module's grammar for French and German.",
  "Shadow one 30–60 s segment three times; record the third take for /pronunciation.",
  "Retell it out loud in 1–2 minutes, using at least five mined phrases.",
  "Turn the mined phrases into cards with /next or /false-friends.",
];

/** levels: the CEFR bands a rung fits; English rungs use B2 and C1. */
export const media = [
  // ---------------- English C1+
  { track: "en", levels: ["B1", "B2"], name: "BBC Learning English: 6 Minute English", format: "podcast", use: "Short and clear, with a transcript: the warm-up rung for the B2 stage" },
  { track: "en", levels: ["B2"], name: "Software Engineering Daily", format: "podcast", use: "Engineering vocabulary in natural speech" },
  { track: "en", levels: ["B2"], name: "The Changelog", format: "podcast", use: "Developer conversation, phrasal verbs, informal register" },
  { track: "en", levels: ["B2", "C1"], name: "Syntax.fm", format: "podcast", use: "Front-end talk at native speed" },
  { track: "en", levels: ["C1"], name: "Lenny's Podcast", format: "podcast / YouTube", use: "Product and stakeholder language, framing trade-offs" },
  { track: "en", levels: ["C1"], name: "ByteByteGo", format: "YouTube", use: "System design explanations to imitate" },
  { track: "en", levels: ["C1"], name: "Acquired", format: "podcast", use: "Long-form storytelling, business vocabulary" },
  { track: "en", levels: ["C1"], name: "The Economist: The Intelligence", format: "podcast", use: "Dense, precise British register" },
  { track: "en", levels: ["C1"], name: "Hidden Brain", format: "podcast", use: "Narrative arcs, explaining ideas to a lay audience" },
  { track: "en", levels: ["C1"], name: "GOTO Conferences", format: "YouTube", use: "Staff-level talks and Q&A handling" },
  { track: "en", levels: ["C1"], name: "The Pragmatic Engineer", format: "newsletter / podcast", use: "Engineering prose to mine for collocations" },

  // ---------------- Français
  { track: "fr", levels: ["A1"], name: "Coffee Break French", format: "podcast", use: "First sounds with guided explanations" },
  { track: "fr", levels: ["A1"], name: "TV5Monde Apprendre le français", format: "web", use: "Graded video with exercises" },
  { track: "fr", levels: ["A1", "A2"], name: "Easy French", format: "YouTube", use: "Street interviews with French and English subtitles" },
  { track: "fr", levels: ["A2"], name: "Français Authentique", format: "podcast / YouTube", use: "Slow, clear monologues" },
  { track: "fr", levels: ["A2", "B1"], name: "Journal en français facile (RFI)", format: "podcast", use: "Ten minutes of daily news with a transcript" },
  { track: "fr", levels: ["B1"], name: "InnerFrench", format: "podcast / YouTube", use: "Natural B1 speech on cultural topics" },
  { track: "fr", levels: ["B1", "B2"], name: "Transfert (Slate.fr)", format: "podcast", use: "Personal stories, colloquial register" },
  { track: "fr", levels: ["B2"], name: "Le Dessous des cartes", format: "YouTube", use: "Explainers, geopolitics vocabulary" },
  { track: "fr", levels: ["B2", "C1"], name: "France Culture: Les Pieds sur terre", format: "podcast", use: "Documentary French, real voices" },
  { track: "fr", levels: ["C1"], name: "France Inter morning interviews", format: "radio / podcast", use: "Fast debate, interruptions, register shifts" },

  // ---------------- Deutsch
  { track: "de", levels: ["A1"], name: "Nicos Weg (Deutsche Welle)", format: "web / YouTube", use: "A structured A1–B1 course with video" },
  { track: "de", levels: ["A1"], name: "Coffee Break German", format: "podcast", use: "Guided first steps" },
  { track: "de", levels: ["A1", "A2"], name: "Easy German", format: "YouTube", use: "Street interviews with German and English subtitles" },
  { track: "de", levels: ["A2"], name: "Slow German", format: "podcast", use: "Slow monologues with transcripts" },
  { track: "de", levels: ["A2", "B1"], name: "Langsam gesprochene Nachrichten (DW)", format: "podcast", use: "Slow daily news with a transcript" },
  { track: "de", levels: ["B1"], name: "Auf Deutsch gesagt!", format: "YouTube / podcast", use: "Natural speech and everyday German explained in German" },
  { track: "de", levels: ["B1"], name: "logo! (ZDF)", format: "video", use: "Short news, Konjunktiv I in the wild" },
  { track: "de", levels: ["B1", "B2"], name: "Easy German Podcast", format: "podcast", use: "Natural conversation, modal particles" },
  { track: "de", levels: ["B2"], name: "MrWissen2go", format: "YouTube", use: "Explainers, argument structure" },
  { track: "de", levels: ["B2", "C1"], name: "Was jetzt? (Die Zeit)", format: "podcast", use: "Daily news at native speed" },
  { track: "de", levels: ["C1"], name: "Deutschlandfunk: Hintergrund", format: "radio / podcast", use: "Nominal style, formal register" },

  // ---------------- Español (Latin American)
  { track: "es", levels: ["A1"], name: "Coffee Break Spanish", format: "podcast", use: "Guided first steps" },
  { track: "es", levels: ["A1", "A2"], name: "Butterfly Spanish", format: "YouTube", use: "Clear, beginner-paced lessons from a Mexican teacher" },
  { track: "es", levels: ["A2"], name: "Españolistos", format: "podcast", use: "Everyday topics explained slowly by Colombian hosts, with transcripts" },
  { track: "es", levels: ["A2", "B1"], name: "Spanish After Hours", format: "podcast", use: "Conversational Mexican Spanish at natural speed" },
  { track: "es", levels: ["B1", "B2"], name: "Radio Ambulante (NPR)", format: "podcast", use: "Narrative journalism across Latin America, with transcripts" },
  { track: "es", levels: ["B2"], name: "BBC Mundo", format: "web / video", use: "Latin-American-facing news in a dense but accessible register" },

  // ---------------- Português (Brazilian)
  { track: "pt", levels: ["A1"], name: "Portuguese Lab Podcast", format: "podcast", use: "Slow beginner dialogues with transcripts" },
  { track: "pt", levels: ["A1", "A2"], name: "Semantica Portuguese", format: "YouTube", use: "Clear beginner lessons in Brazilian Portuguese" },
  { track: "pt", levels: ["A2"], name: "Easy Brazilian Portuguese", format: "YouTube", use: "Street interviews with Portuguese and English subtitles" },
  { track: "pt", levels: ["A2", "B1"], name: "Mamilos", format: "podcast", use: "Natural conversational Brazilian Portuguese on everyday topics" },
  { track: "pt", levels: ["B1", "B2"], name: "Nerdcast", format: "podcast", use: "Fast natural Brazilian Portuguese, pop-culture and tech vocabulary" },
  { track: "pt", levels: ["B2"], name: "BBC Brasil", format: "web / video", use: "Brazil-focused news in a dense but accessible register" },
  { track: "pt", levels: ["A2", "B1"], name: "Manual do Mundo", format: "YouTube", use: "Clear, enthusiastic narration on everyday curiosities — a bridge from scripted to natural speech" },
  { track: "pt", levels: ["B1", "B2"], name: "Flow Podcast", format: "podcast", use: "Mainstream long-form conversational Portuguese across culture, business and current affairs" },
  { track: "pt", levels: ["B2"], name: "Podpah", format: "podcast", use: "Fast, slang-heavy informal register with entertainment and sports guests" },
  { track: "pt", levels: ["B2"], name: "Jornal Nacional", format: "TV / web", use: "Formal broadcast-news register — the standard for professional spoken Portuguese" },
  { track: "pt", levels: ["B1", "B2"], name: "a current Globo primetime telenovela", format: "TV", use: "Natural emotional dialogue and register shifts between formal and informal speech" },
];
