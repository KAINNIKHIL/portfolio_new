import partybox from "../assets/partybox.webp";

const labExperiments = [
  {
    id: "orca",
    code: "L1",
    title: "ORCA",
    meta: "Language Tooling · Python",
    description:
      "A custom interpreted programming language written in Python, exploring lexing, parsing, AST evaluation, lexical scoping, and source-line caret error reporting.",
    tech: ["Python", "Lexer", "Parser", "AST", "Interpreter"],
    previewType: "terminal",
    github: "https://github.com/KAINNIKHIL/ORCA",
    live: null,
    note: null,
  },
  {
    id: "partybox",
    code: "L2",
    title: "PartyBox 2-3-4",
    meta: "2–4 Player Arcade Hub · Mobile & Web",
    description:
      "A 2, 3, and 4 player mini-game hub with 27 mini-games, same-screen local multiplayer with AI bots, and online room multiplayer via a lightweight WebSocket server.",
    tech: ["React Native", "Expo", "TypeScript", "WebSockets", "Node.js"],
    previewType: "image",
    image: partybox,
    imageAlt:
      "PartyBox 2-3-4 home screen and 4-player online room lobby preview",
    github: "https://github.com/KAINNIKHIL/party-mini-games",
    live: null,
    note: null,
  },
  {
    id: "desktop-companion",
    code: "L3",
    title: "Desktop Companion",
    meta: "Desktop App · Work in Progress",
    description:
      "A personal desktop companion experiment. Repository is initialized on GitHub — stack details and feature notes will be added once code is pushed.",
    tech: [],
    previewType: "desktop-companion",
    github: "https://github.com/KAINNIKHIL/desktop-companion",
    live: null,
    note: null,
  },
];

export default labExperiments;
