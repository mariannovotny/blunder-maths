// Inspector Blunder's Maths Lab — Mystery Cases, Goofy Suspects & Detective Badges
// Every case uses 6 suspects with clean mathematical properties so 5 clues ALWAYS
// eliminate suspects one-by-one down to 1 unique hilarious culprit!

window.BLUNDER_DATA = (function () {
  // 6 hilarious original suspects with rich custom SVG portraits and mathematical traits
  const SUSPECTS = [
    {
      id: "baron-biscuit",
      name: "Baron Biscuit",
      role: "Posh Tea Bandit",
      badgeNum: 17, // prime, odd, > 15
      hatColour: "Purple",
      legs: 2,
      pet: "Pigeon",
      confession: "\"Alright, alright! It was ME! I only took it because my tea went cold and I panicked!\""
    },
    {
      id: "professor-wobble",
      name: "Prof. Wobble",
      role: "Jelly Scientist",
      badgeNum: 24, // composite, even, multiple of 6
      hatColour: "Green",
      legs: 2,
      pet: "Frog",
      confession: "\"Guilty! In my defence, I was conducting VERY important wobbly science!\""
    },
    {
      id: "captain-crumpet",
      name: "Capt. Crumpet",
      role: "Sofa Pirate",
      badgeNum: 12, // composite, even, multiple of 6, < 15
      hatColour: "Red",
      legs: 2,
      pet: "Octopus",
      confession: "\"Arrr! Ye caught me fair and square! I hid it under me spare eyepatch!\""
    },
    {
      id: "lady-llama",
      name: "Lady Llama",
      role: "Dramatic Heiress",
      badgeNum: 23, // prime, odd, > 15
      hatColour: "Gold",
      legs: 4,
      pet: "Hedgehog",
      confession: "\"*dramatic gasp* Fine! I borrowed it for my llama spa day — NO REGRETS!\""
    },
    {
      id: "chef-turnip",
      name: "Chef Turnip",
      role: "Chaotic Cook",
      badgeNum: 9, // square (3x3), odd, < 15
      hatColour: "White",
      legs: 2,
      pet: "Badger",
      confession: "\"MON DIEU! You solved my maths alibi! I needed it for my turnip soufflé!\""
    },
    {
      id: "sir-splodge",
      name: "Sir Splodge",
      role: "Goofy Monster",
      badgeNum: 16, // square (4x4), even, > 15
      hatColour: "Blue",
      legs: 4,
      pet: "Snail",
      confession: "\"BLORP! You got me! I accidentally sat on it and was too embarrassed to tell!\""
    }
  ];

  // Crisp original SVG portraits for each suspect
  const SUSPECT_SVGS = {
    "baron-biscuit": `<svg viewBox="0 0 90 90" aria-hidden="true">
      <rect x="24" y="8" width="42" height="22" rx="4" fill="#7c3aed" stroke="#1e1b4b" stroke-width="3"/>
      <rect x="16" y="27" width="58" height="7" rx="3.5" fill="#6d28d9" stroke="#1e1b4b" stroke-width="3"/>
      <circle cx="45" cy="54" r="22" fill="#fed7aa" stroke="#1e1b4b" stroke-width="3"/>
      <circle cx="37" cy="50" r="3.5" fill="#1e1b4b"/>
      <circle cx="54" cy="50" r="7" fill="#e0f2fe" stroke="#eab308" stroke-width="2.5"/>
      <circle cx="54" cy="50" r="3" fill="#1e1b4b"/>
      <path d="M32 63 Q39 58 45 63 Q51 58 58 63" fill="none" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
    "professor-wobble": `<svg viewBox="0 0 90 90" aria-hidden="true">
      <path d="M22 32 Q45 8 68 32 Z" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
      <circle cx="45" cy="55" r="22" fill="#bbf7d0" stroke="#14532d" stroke-width="3"/>
      <circle cx="36" cy="51" r="7.5" fill="#ffffff" stroke="#14532d" stroke-width="2.5"/>
      <circle cx="54" cy="51" r="7.5" fill="#ffffff" stroke="#14532d" stroke-width="2.5"/>
      <circle cx="38" cy="51" r="3" fill="#14532d"/>
      <circle cx="52" cy="51" r="3" fill="#14532d"/>
      <path d="M35 65 Q45 73 55 65" fill="none" stroke="#14532d" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    "captain-crumpet": `<svg viewBox="0 0 90 90" aria-hidden="true">
      <path d="M16 34 Q45 8 74 34 L66 40 L24 40 Z" fill="#dc2626" stroke="#1f2937" stroke-width="3"/>
      <circle cx="45" cy="24" r="4.5" fill="#fef08a"/>
      <circle cx="45" cy="56" r="21" fill="#fde68a" stroke="#1f2937" stroke-width="3"/>
      <line x1="25" y1="45" x2="65" y2="54" stroke="#1f2937" stroke-width="3"/>
      <circle cx="37" cy="51" r="6" fill="#1f2937"/>
      <circle cx="54" cy="52" r="3.5" fill="#1f2937"/>
      <path d="M36 66 Q45 62 54 66" fill="none" stroke="#1f2937" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
    "lady-llama": `<svg viewBox="0 0 90 90" aria-hidden="true">
      <polygon points="30,12 36,34 24,34" fill="#f59e0b" stroke="#451a03" stroke-width="3"/>
      <polygon points="60,12 66,34 54,34" fill="#f59e0b" stroke="#451a03" stroke-width="3"/>
      <polygon points="35,28 45,14 55,28" fill="#facc15" stroke="#451a03" stroke-width="2.5"/>
      <ellipse cx="45" cy="55" rx="20" ry="24" fill="#fef3c7" stroke="#451a03" stroke-width="3"/>
      <circle cx="37" cy="49" r="3.5" fill="#451a03"/>
      <circle cx="53" cy="49" r="3.5" fill="#451a03"/>
      <ellipse cx="45" cy="61" rx="8" ry="6" fill="#fde68a" stroke="#451a03" stroke-width="2.5"/>
      <path d="M41 61 Q45 65 49 61" fill="none" stroke="#451a03" stroke-width="2.5"/>
    </svg>`,
    "chef-turnip": `<svg viewBox="0 0 90 90" aria-hidden="true">
      <path d="M27 32 C20 20 31 10 40 16 C45 8 55 10 57 17 C67 12 72 24 63 32 Z" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
      <rect x="27" y="29" width="36" height="8" rx="3" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
      <circle cx="45" cy="57" r="21" fill="#f3e8ff" stroke="#1e293b" stroke-width="3"/>
      <circle cx="37" cy="54" r="3.5" fill="#1e293b"/>
      <circle cx="53" cy="54" r="3.5" fill="#1e293b"/>
      <circle cx="31" cy="60" r="4" fill="#f472b6" opacity="0.6"/>
      <circle cx="59" cy="60" r="4" fill="#f472b6" opacity="0.6"/>
      <path d="M38 66 Q45 71 52 66" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    "sir-splodge": `<svg viewBox="0 0 90 90" aria-hidden="true">
      <path d="M26 26 Q45 10 64 26 Z" fill="#2563eb" stroke="#172554" stroke-width="3"/>
      <rect x="21" y="26" width="48" height="50" rx="22" fill="#60a5fa" stroke="#172554" stroke-width="3"/>
      <circle cx="36" cy="46" r="8" fill="#ffffff" stroke="#172554" stroke-width="2.5"/>
      <circle cx="38" cy="46" r="3.5" fill="#172554"/>
      <circle cx="56" cy="48" r="6" fill="#ffffff" stroke="#172554" stroke-width="2.5"/>
      <circle cx="54" cy="48" r="2.8" fill="#172554"/>
      <path d="M33 63 Q45 72 57 63" fill="none" stroke="#172554" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`
  };

  const BLUNDER_SVG = `<svg viewBox="0 0 110 110" class="blunder-svg" aria-hidden="true">
    <!-- Deerhunter detective hat -->
    <path d="M20 42 Q55 12 90 42 Z" fill="#b45309" stroke="#292524" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="55" cy="42" rx="40" ry="8" fill="#d97706" stroke="#292524" stroke-width="3.5"/>
    <circle cx="55" cy="18" r="5" fill="#78350f" stroke="#292524" stroke-width="3"/>
    <!-- Head -->
    <circle cx="55" cy="65" r="24" fill="#fde68a" stroke="#292524" stroke-width="4"/>
    <!-- Giant crooked magnifying glass over one eye! -->
    <circle cx="43" cy="61" r="11" fill="#bae6fd" stroke="#292524" stroke-width="3.5"/>
    <circle cx="44" cy="61" r="5.5" fill="#292524"/>
    <circle cx="46" cy="59" r="2" fill="#ffffff"/>
    <line x1="34" y1="69" x2="21" y2="85" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
    <!-- Other eye -->
    <circle cx="67" cy="62" r="4" fill="#292524"/>
    <!-- Big proud moustache -->
    <path d="M40 75 Q48 68 55 74 Q62 68 70 75" fill="none" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
  </svg>`;

  const CASES = [
    {
      id: "custard-heist",
      title: "The Great Custard Heist",
      brief: "Someone swiped the Headmaster's emergency custard barrel right before Pudding Friday! Solve 5 maths missions to eliminate the innocent suspects!"
    },
    {
      id: "scone-mystery",
      title: "Case of the Giant Championship Scone",
      brief: "A prize-winning scone the size of a steering wheel has vanished from the village fete! Crack 5 maths reasoning puzzles to unmask the culprit!"
    },
    {
      id: "jelly-gym",
      title: "Who Turned the Gym Mats into Jelly?",
      brief: "PE class bounced straight into the ceiling after someone swapped the gym mats for lime jelly! Use maths reasoning to catch the prankster!"
    },
    {
      id: "missing-homework",
      title: "The Mystery of the Flying Homework",
      brief: "Every single Year 6 maths sheet was folded into paper aeroplanes and launched out the window! Solve 5 missions to reveal the mastermind!"
    },
    {
      id: "biscuit-vault",
      title: "Break-In at the Royal Biscuit Vault",
      brief: "The golden chocolate digestive has gone missing from the top-secret biscuit safe! Solve 5 puzzles to catch the sneaky snack thief!"
    }
  ];

  const BADGES = [
    { id: "case-1", emoji: "🕵️", title: "Junior Blunder Buster", desc: "Solve your first 5-mission Mystery Case" },
    { id: "case-3", emoji: "🏆", title: "Chief Custard Detective", desc: "Solve 3 Mystery Cases in total" },
    { id: "blunder-sniper", emoji: "💥", title: "Blunder Roaster", desc: "Catch Inspector Blunder's mistake on try #1" },
    { id: "coord-ace", emoji: "🗺️", title: "Grid Ninja", desc: "Plot a 4-quadrant coordinate perfectly on try #1" },
    { id: "angle-laser", emoji: "📐", title: "Not-To-Scale Sniper", desc: "Solve an angle mission cleanly" },
    { id: "algebra-boss", emoji: "⚖️", title: "Scale Master", desc: "Solve an algebra balance scale cleanly" },
    { id: "pmc-genius", emoji: "🧠", title: "Brain-Twister Boss", desc: "Solve a Brain-Twister logic mission cleanly" },
    { id: "perfect-case", emoji: "⭐", title: "Flawless 5/5 Case", desc: "Complete a full 5-mission case with all 5 solved!" }
  ];

  const QUIPS = {
    welcome: [
      "Aha! Welcome, Junior Detective! I'm Inspector Blunder — I'm 99% sure 2 + 2 = 22!",
      "Right then! Sharpen your brain — there are cheeky SATs traps hiding everywhere!",
      "My magnifying glass is upside-down, so I'm counting on YOUR maths brain today!"
    ],
    right: [
      "BRILLIANT! Even my moustache stood up in amazement!",
      "SPOT ON! That maths was sharper than a fresh protractor!",
      "GENIUS! One innocent suspect stamped off the board — closing in on the culprit!",
      "MAGNIFICENT! You dodged every single Year 6 trap like a ninja!"
    ],
    nudge: [
      "Ooh, close! Watch out for the sneaky trap — have one more crack at it!",
      "Hold the magnifying glass! Almost — check the Trap Radar tip below and try #2!",
      "WHOA! Nearly fell into a classic SATs trap — give it a second go!"
    ],
    miss: [
      "Blimey, tricky one! Study the step-by-step secret below — you'll smash it next time!",
      "Even top detectives need the lab notes sometimes! Check how that trick worked:"
    ],
    blunderCaught: [
      "HEY! You spotted my mistake straight away!! Fine... what's the REAL answer then?!",
      "ACK! Busted! Okay, okay, my step was rubbish — now show me the proper answer!"
    ],
    blunderWrongStep: [
      "Wait — that step was actually okay! Look closer at where my maths went totally bananas!"
    ]
  };

  // Build an ordered list of 5 forensic elimination clues that ALWAYS eliminate
  // 1 innocent suspect per solved mission, leaving ONLY `culprit` at the end!
  function buildCaseEliminationPlan(culprit) {
    const others = SUSPECTS.filter((s) => s.id !== culprit.id);
    // Shuffle the 5 innocent suspects to decide the elimination order
    const order = others.slice().sort(() => Math.random() - 0.5);

    return order.map((innocent) => {
      // Pick a true, funny mathematical/attribute fact that rules out `innocent` while keeping `culprit`!
      const facts = [];
      if (innocent.hatColour !== culprit.hatColour) {
        facts.push(`Witnesses swear the culprit was NOT wearing a ${innocent.hatColour.toLowerCase()} hat — ruling out ${innocent.name}!`);
      }
      if (innocent.badgeNum % 2 !== culprit.badgeNum % 2) {
        const parity = culprit.badgeNum % 2 === 0 ? "EVEN" : "ODD";
        facts.push(`Forensic clue: the culprit's badge number is ${parity} — so ${innocent.name} (#${innocent.badgeNum}) is innocent!`);
      }
      if (innocent.badgeNum < 15 && culprit.badgeNum >= 15) {
        facts.push(`CCTV shows the culprit's badge number is at least 15 — clearing ${innocent.name} (#${innocent.badgeNum})!`);
      }
      if (innocent.badgeNum >= 15 && culprit.badgeNum < 15) {
        facts.push(`CCTV shows the culprit's badge number is less than 15 — clearing ${innocent.name} (#${innocent.badgeNum})!`);
      }
      if (innocent.pet !== culprit.pet) {
        facts.push(`Lab hair analysis found ZERO ${innocent.pet.toLowerCase()} fluff at the scene — ${innocent.name} is off the hook!`);
      }
      const clueText = facts[Math.floor(Math.random() * facts.length)];
      return {
        eliminatedId: innocent.id,
        eliminatedName: innocent.name,
        clueText
      };
    });
  }

  return {
    SUSPECTS,
    SUSPECT_SVGS,
    BLUNDER_SVG,
    CASES,
    BADGES,
    QUIPS,
    buildCaseEliminationPlan
  };
})();
