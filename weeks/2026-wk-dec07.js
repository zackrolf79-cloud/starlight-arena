/* =====================================================================
   WEEK CONTENT FILE — swap this file each week (see README.md).
   Week of Dec 7, 2026 · meet theme: Beacon Ridge Classic (see themes.md).
   Questions are ORIGINAL AI-made practice written about the same concepts
   as the lessons; none are copied from GVA lessons, quizzes, tests, or
   activity sheets. Hints + coach walk-through come before the answer.
   athleteName is FIRST NAME ONLY (privacy).
   Optional "wrestle" block overrides belt names, moves and opponents.
   ===================================================================== */
window.WEEK = {
 "id": "2026-wk-dec07",
 "title": "Beacon Ridge Classic",
 "subtitle": "Week of Dec 7 · Grade 5",
 "athleteName": "Aniston",
 "theme": {
  "background": "assets/arena.webp",
  "podium": "assets/podium.webp",
  "gymnast": "assets/gym/starlight-hero.webp",
  "accent": "#ffc14d",
  "accent2": "#7a8cff",
  "gold": "#ffd34d",
  "leotard": [
   "#1a2458",
   "#ffc14d",
   "#7a8cff"
  ],
  "hair": "#6b3b1f",
  "skin": "#f3c39b"
 },
 "wrestle": {
  "show": "Beacon Ridge Throwdown",
  "ev": {
   "vault": {
    "name": "Estimate & Divide Rumble Championship",
    "moves": [
     "Estimate Lock-Up",
     "Less-Than-One Shoulder Block",
     "Greater-Than-One Crossbody",
     "Fraction-as-Division Suplex Toss",
     "Mixed-Quotient Dropkick",
     "Whole-by-Unit Tuck Flip",
     "Unit-by-Whole Moonsault",
     "Top-Rope Cheetah Pounce!"
    ]
   },
   "bars": {
    "name": "Word-Study Slam Championship",
    "moves": [
     "Root Lock-Up",
     "Prefix Shoulder Block",
     "Suffix Crossbody",
     "Decoding Suplex Toss",
     "Fluency Dropkick",
     "Interjection Tuck Flip",
     "Perfect-Tense Moonsault",
     "Top-Rope Cheetah Pounce!"
    ]
   },
   "beam": {
    "name": "Balanced Force Championship",
    "moves": [
     "Balanced-Force Lock-Up",
     "Unbalanced Shoulder Block",
     "Gravity Crossbody",
     "Newton-Arrow Suplex Toss",
     "Force-Pair Dropkick",
     "Fair-Test Tuck Flip",
     "Mass-and-Friction Moonsault",
     "Top-Rope Cheetah Pounce!"
    ]
   },
   "floor": {
    "name": "Independence Road Championship",
    "moves": [
     "Declaration Lock-Up",
     "Unalienable Shoulder Block",
     "Grievance Crossbody",
     "Trenton Suplex Toss",
     "Saratoga Dropkick",
     "Valley-Forge Tuck Flip",
     "Yorktown Moonsault",
     "Top-Rope Cheetah Pounce!"
    ]
   }
  },
  "opp": {
   "vault": {
    "name": "The Quotient Quibbler",
    "tag": "the Fair-Share Fake",
    "color": "#ffc14d",
    "taunts": [
     "Multiplying by a fraction ALWAYS makes a number bigger!",
     "A fraction is not a division problem!",
     "How many fifths in 4? That's smaller, obviously!"
    ],
    "boo": "The Quotient Quibbler pretends every product grows and every quotient shrinks!"
   },
   "bars": {
    "name": "The Root Wrecker",
    "tag": "the Affix Annihilator",
    "color": "#7a8cff",
    "taunts": [
     "struct means to smash, of course!",
     "Fluency is just reading as FAST as you can!",
     "Prefixes? I just guess and hope!"
    ],
    "boo": "The Root Wrecker smashes every root and guesses every prefix!"
   },
   "beam": {
    "name": "The Balance Breaker",
    "tag": "the Equal-Force Fakir",
    "color": "#5ee0c0",
    "taunts": [
     "Equal forces still send you flying!",
     "Gravity is a magnet stuck to the floor!",
     "Same force, same motion — mass doesn't matter!"
    ],
    "boo": "The Balance Breaker pretends equal forces still change your motion!"
   },
   "floor": {
    "name": "Lord Grievance",
    "tag": "the Declaration Denier",
    "color": "#ff7a9c",
    "taunts": [
     "Unalienable rights? I'll take them whenever I like!",
     "Saratoga changed nothing!",
     "The Declaration is just a friendly letter!"
    ],
    "boo": "Lord Grievance tries to snatch rights the Declaration says are unalienable!"
   }
  }
 },
 "events": [
  {
   "key": "vault",
   "name": "Vault",
   "subject": "Math",
   "topic": "Estimating fraction products, fractions as division & dividing unit fractions",
   "icon": "assets/vault.webp",
   "color": "#ffc14d",
   "skills": [
    "Power Run",
    "Round-off Entry",
    "Handspring",
    "Tuck Salto",
    "Pike Salto",
    "Layout",
    "Full Twist",
    "Stuck Landing!"
   ],
   "anims": [
    "run",
    "roundoff",
    "handspring",
    "tuck",
    "pike",
    "layout",
    "twist",
    "stick"
   ],
   "notes": [
    {
     "t": "Does the product grow, shrink, or stay?",
     "b": "Estimate before you multiply. Multiplying by 1 leaves a number the same. Multiplying by a number greater than 1, including mixed numbers and improper fractions, makes the product larger than the other factor. Multiplying by a number less than 1, such as a proper fraction, makes the product smaller than the other factor."
    },
    {
     "t": "A fraction is a division",
     "b": "A fraction a/b means a ÷ b: the numerator is the dividend (how many parts you have) and the denominator is the divisor (how many equal parts the whole is split into). You can also write a division as a fraction: 11 ÷ 4 = 11/4, then convert to a mixed number if you need to, 2 3/4."
    },
    {
     "t": "Check with the inverse",
     "b": "Multiplication undoes division. If 3/5 = 3 ÷ 5, then 3/5 × 5 should equal 3. This is a quick way to check that a fraction and a division equation match."
    },
    {
     "t": "Whole number ÷ unit fraction",
     "b": "A unit fraction has 1 in the numerator, like 1/4. Dividing a whole by a unit fraction asks how many of those fractional parts fit in the whole. 3 ÷ 1/4 asks, 'How many fourths are in 3?' You can think of 3 ones, each split into 4 fourths, so 12 fourths. Without a model: write the whole number as a fraction over 1, then divide numerators and denominators, or think 'how many unit pieces fit.'"
    },
    {
     "t": "Unit fraction ÷ whole number",
     "b": "Dividing a unit fraction by a whole number partitions that already-small piece into still smaller equal parts. 1/4 ÷ 5 means each of 5 equal shares of one-fourth, which is 1/20. A number line or area model can show the smaller pieces."
    }
   ],
   "questions": [
    {
     "q": "Aniston's vault run is 16 meters long. A drill run is 5/8 as long as that. Compare 16 × 5/8 with 16.",
     "choices": [
      "The product is less than 16.",
      "The product is greater than 16.",
      "The product is equal to 16.",
      "You cannot tell without finding the exact product."
     ],
     "a": 0,
     "hint": "Look at the size of 5/8 compared with 1, not at the size of 16.",
     "steps": [
      "5/8 is a proper fraction, so 5/8 is less than 1.",
      "Multiplying a number by an amount less than 1 makes the product smaller than that number.",
      "So 16 × 5/8 is less than 16.",
      "The product is less than 16 ✔"
     ],
     "explain": "Because 5/8 < 1, the product 16 × 5/8 is smaller than 16. (The exact product is 10, which checks the estimate.)"
    },
    {
     "q": "A replay of Aniston's floor routine has 1,250 views. A second clip is watched 2 1/4 times as often. Compare the second clip's views with 1,250.",
     "choices": [
      "Fewer than 1,250 views",
      "Exactly 1,250 views",
      "More than 1,250 views",
      "You cannot tell from the mixed number."
     ],
     "a": 2,
     "hint": "Ask whether 2 1/4 is less than, equal to, or greater than 1.",
     "steps": [
      "2 1/4 is a mixed number greater than 1.",
      "Multiplying by a number greater than 1 makes the product larger than the other factor.",
      "So 1,250 × 2 1/4 is greater than 1,250.",
      "The second clip has more than 1,250 views ✔"
     ],
     "explain": "2 1/4 > 1, so the second clip is viewed more often than 1,250 times."
    },
    {
     "q": "Which product is greater than 36?",
     "choices": [
      "36 × 4/5",
      "36 × 7/8",
      "36 × 1",
      "36 × 1 1/6"
     ],
     "a": 3,
     "hint": "A product is greater than 36 only when the other factor is greater than 1.",
     "steps": [
      "4/5 and 7/8 are both less than 1, so those products are less than 36.",
      "1 is equal to 1, so 36 × 1 equals 36.",
      "1 1/6 is a mixed number greater than 1.",
      "So 36 × 1 1/6 is greater than 36 ✔"
     ],
     "explain": "Only 1 1/6 is greater than 1, so only 36 × 1 1/6 is greater than 36."
    },
    {
     "q": "Which equation matches the fraction 7/10?",
     "choices": [
      "7 ÷ 10",
      "10 ÷ 7",
      "7 × 10",
      "10 − 7"
     ],
     "a": 0,
     "hint": "A fraction is the numerator divided by the denominator.",
     "steps": [
      "In 7/10, 7 is the numerator and 10 is the denominator.",
      "The numerator is the dividend, and the denominator is the divisor.",
      "So 7/10 means 7 ÷ 10.",
      "7/10 = 7 ÷ 10 ✔"
     ],
     "explain": "Write a fraction as division by putting the top number first: 7/10 = 7 ÷ 10."
    },
    {
     "q": "Nine teammates share 23 practice ribbons equally. How many ribbons does each teammate get?",
     "choices": [
      "9/23",
      "2 4/9",
      "2 5/9",
      "3 2/9"
     ],
     "a": 2,
     "hint": "Write the division as a fraction, then convert the improper fraction to a mixed number.",
     "steps": [
      "Each share is 23 ÷ 9, which is the fraction 23/9.",
      "9 goes into 23 two times, because 9 × 2 = 18.",
      "The remainder is 23 − 18 = 5, so the leftover part is 5/9.",
      "Each teammate gets 2 5/9 ribbons ✔"
     ],
     "explain": "23 ÷ 9 = 23/9 = 2 5/9 ribbons each."
    },
    {
     "q": "How many 1/5-hour stretching blocks fit into 4 hours of practice?",
     "choices": [
      "4/5",
      "5",
      "16",
      "20"
     ],
     "a": 3,
     "hint": "This is a whole number divided by a unit fraction: how many fifths are in 4?",
     "steps": [
      "The question is 4 ÷ 1/5, or 'How many one-fifths fit in 4 wholes?'",
      "Each whole hour has 5 fifths, and there are 4 hours.",
      "4 × 5 = 20 fifths.",
      "4 ÷ 1/5 = 20 ✔"
     ],
     "explain": "Four wholes contain 20 fifths, so 4 ÷ 1/5 = 20 stretching blocks."
    },
    {
     "q": "Aniston has 1/2 of a bottle of chalk left and splits it equally among 5 events. How much of the bottle does each event get?",
     "choices": [
      "1/10",
      "1/7",
      "2/5",
      "5/2"
     ],
     "a": 0,
     "hint": "You are dividing a unit-style fraction by a whole number, which makes a smaller equal share.",
     "steps": [
      "The equation is 1/2 ÷ 5.",
      "Dividing 1/2 into 5 equal parts gives a denominator of 2 × 5 = 10.",
      "The numerator stays 1, so each share is 1/10.",
      "1/2 ÷ 5 = 1/10 ✔"
     ],
     "explain": "Splitting one-half into 5 equal shares makes 1/10 of the bottle for each event."
    },
    {
     "q": "Aniston multiplies her 20 practice vaults by 8/8. Compared with 20, what is true of the product?",
     "choices": [
      "The product is less than 20.",
      "The product is equal to 20.",
      "The product is greater than 20.",
      "The product must be 0."
     ],
     "a": 1,
     "hint": "Ask whether 8/8 is less than, equal to, or greater than 1.",
     "steps": [
      "8/8 means 8 equal parts out of 8, which is exactly 1.",
      "Multiplying a number by 1 leaves that number the same.",
      "So 20 × 8/8 = 20.",
      "The product is equal to 20 ✔"
     ],
     "explain": "8/8 = 1, and multiplying by 1 does not change 20."
    }
   ]
  },
  {
   "key": "bars",
   "name": "Uneven Bars",
   "subject": "ELA",
   "topic": "Word study: roots, affixes, fluency & grammar",
   "icon": "assets/bars.webp",
   "color": "#7a8cff",
   "skills": [
    "Glide Kip",
    "Cast to Handstand",
    "Clear Hip Circle",
    "Giant Swing",
    "Pirouette Turn",
    "Transition Leap",
    "Double Giant",
    "Flyaway Dismount"
   ],
   "anims": [
    "kip",
    "cast",
    "hipcircle",
    "giant",
    "pirouette",
    "transition",
    "giant2",
    "flyaway"
   ],
   "notes": [
    {
     "t": "Roots and affixes",
     "b": "Many words are built from a root (or base) with prefixes in front and suffixes at the end, the way branches attach to a tree. A useful decoding plan is: look at the word and connect letters to sounds, break it into syllables, look at the root and affixes, then reread it carefully."
    },
    {
     "t": "struct means build",
     "b": "The root struct means build. You can hear it in words such as structure, construct, reconstruct, and instruct. If you know the root, you can often figure out a longer word."
    },
    {
     "t": "Prefixes that flip or twist meaning",
     "b": "The prefixes il-, im-, and in- often mean not, as in incomplete or impossible. The prefix mis- means wrongly, as in mislabel or miscount. Reading the prefix first can unlock the whole word."
    },
    {
     "t": "Suffixes -ment and -tion",
     "b": "The suffix -ment can mean a state of being or the act of doing something, as in amazement or government. The suffix -tion often turns a verb into a noun, as in constitution or declaration. Underline the suffix when you spell these words so you can see the base plus the ending."
    },
    {
     "t": "Fluency is more than speed",
     "b": "A fluency goal in this lesson is about 160 to 183 words correct per minute, but fluent reading also means accuracy, expression, and understanding. Racing without understanding is not fluency."
    },
    {
     "t": "Grammar to watch",
     "b": "This week's standards also include explaining conjunctions, prepositions, and interjections, and using perfect verb tenses (had walked, have walked, will have walked) to show time and sequence."
    },
    {
     "t": "Votes for Women passage",
     "b": "A fluency passage in the lesson tells how the Seneca Falls Convention in July 1848, led by Lucretia Mott and Elizabeth Cady Stanton, produced the Declaration of Sentiments, and how years of work led to the 19th Amendment in 1920, which gave women the right to vote."
    }
   ],
   "questions": [
    {
     "q": "In the words construction, reconstruct, and structure, the root struct means —",
     "choices": [
      "to break",
      "to build",
      "to measure",
      "to hide"
     ],
     "a": 1,
     "hint": "Think about what you do when you construct a building or a structure.",
     "steps": [
      "Each of these words shares the same root, struct.",
      "A structure is something that has been built, and to construct is to build.",
      "So the root struct means to build.",
      "struct = build ✔"
     ],
     "explain": "The root struct means build, which is why construct and structure are about making or putting something together."
    },
    {
     "q": "In the word incomplete, the prefix in- most nearly means —",
     "choices": [
      "again",
      "wrongly",
      "not",
      "before"
     ],
     "a": 2,
     "hint": "Cover the prefix and read the base word, then decide how the prefix changes it.",
     "steps": [
      "The base word complete means finished or whole.",
      "The prefixes in-, im-, and il- often mean not.",
      "So incomplete means not complete.",
      "in- = not ✔"
     ],
     "explain": "In incomplete, the prefix in- means not: the thing is not complete."
    },
    {
     "q": "In the word mislabel, the prefix mis- most nearly means —",
     "choices": [
      "not",
      "wrongly",
      "after",
      "full of"
     ],
     "a": 1,
     "hint": "Try the meaning in a sentence: if you mislabel a box, what happened?",
     "steps": [
      "The base word label means to put a name or tag on something.",
      "The prefix mis- means wrongly.",
      "So to mislabel is to label something wrongly.",
      "mis- = wrongly ✔"
     ],
     "explain": "The prefix mis- means wrongly, so mislabel means to label something the wrong way."
    },
    {
     "q": "The suffix -ment in a word such as amazement most nearly means —",
     "choices": [
      "a person who does something",
      "smaller than",
      "a state of being or the act of",
      "the opposite of"
     ],
     "a": 2,
     "hint": "Think of what amazement names: the feeling or state of being amazed.",
     "steps": [
      "Amazement is not a person and it is not the opposite of amaze.",
      "The suffix -ment can mean a state of being or the act of doing something.",
      "Amazement is the state of being amazed.",
      "-ment = a state of being or the act of ✔"
     ],
     "explain": "The suffix -ment means a state of being or the act of, so amazement is the state of being amazed."
    },
    {
     "q": "Which word is built with the suffix -tion?",
     "choices": [
      "government",
      "mistreatment",
      "constitution",
      "inequality"
     ],
     "a": 2,
     "hint": "Look at the ending of each word and find the one that ends in -tion, not -ment or -ity.",
     "steps": [
      "Government and mistreatment both end with the suffix -ment.",
      "Inequality ends with -ity.",
      "Constitution ends with -tion.",
      "constitution uses -tion ✔"
     ],
     "explain": "Constitution is built with the suffix -tion. The other choices use different endings."
    },
    {
     "q": "Which sentence best describes fluent reading?",
     "choices": [
      "Reading as fast as possible, even if words are skipped",
      "Reading with accuracy, expression, and understanding",
      "Reading only in a whisper so no one hears mistakes",
      "Memorizing every suffix before you start a passage"
     ],
     "a": 1,
     "hint": "Fluency is more than speed. Think about what helps a listener understand the passage.",
     "steps": [
      "Speed alone is not enough, especially if words are skipped.",
      "Fluent reading means the words are accurate, the voice has expression, and the reader understands the meaning.",
      "A useful goal in this lesson is about 160 to 183 words correct per minute, along with those habits.",
      "Fluency = accuracy, expression, and understanding ✔"
     ],
     "explain": "Fluent readers read accurately, with expression, and with understanding, not just quickly."
    },
    {
     "q": "In the sentence \"Wow, Aniston stuck the landing!\", the word Wow is —",
     "choices": [
      "a conjunction",
      "a preposition",
      "an interjection",
      "a helping verb"
     ],
     "a": 2,
     "hint": "Look at what Wow is doing. It is a burst of feeling, not a joining word or a location word.",
     "steps": [
      "A conjunction joins words or groups of words, like and or but.",
      "A preposition shows a relationship, often of place or time, like on or after.",
      "An interjection is a word that shows strong feeling, such as Wow or Oh.",
      "Wow is an interjection ✔"
     ],
     "explain": "Wow shows excitement, so it is an interjection."
    },
    {
     "q": "The Seneca Falls Convention, where organizers wrote the Declaration of Sentiments, took place in —",
     "choices": [
      "July 1848",
      "1878",
      "1920",
      "1776"
     ],
     "a": 0,
     "hint": "This is from the 'Votes for Women' fluency passage. Separate the convention from the later amendment.",
     "steps": [
      "Lucretia Mott and Elizabeth Cady Stanton helped lead a meeting at Seneca Falls.",
      "That convention was in July 1848 and produced the Declaration of Sentiments.",
      "The 19th Amendment, which gave women the right to vote, came much later, in 1920.",
      "Seneca Falls was in July 1848 ✔"
     ],
     "explain": "The Seneca Falls Convention was in July 1848. The 19th Amendment followed in 1920."
    }
   ]
  },
  {
   "key": "beam",
   "name": "Balance Beam",
   "subject": "Science",
   "topic": "Balanced and unbalanced forces & forces-and-motion review",
   "icon": "assets/beam.webp",
   "color": "#5ee0c0",
   "skills": [
    "Relevé Pose",
    "Split Leap",
    "Full Turn",
    "Handstand",
    "Cartwheel",
    "Split Jump",
    "Back Walkover",
    "Salto Dismount"
   ],
   "anims": [
    "releve",
    "leap",
    "pirouette",
    "handstand",
    "cartwheel",
    "splitjump",
    "walkover",
    "dismount"
   ],
   "notes": [
    {
     "t": "Balanced vs unbalanced",
     "b": "Balanced forces are equal in size and opposite in direction, so they do not change an object's motion. Unbalanced forces are not equal, and they cause a change in motion, such as starting, stopping, speeding up, slowing down, or turning."
    },
    {
     "t": "Gravity and lifting",
     "b": "Gravity pulls objects that have mass toward each other, and near Earth that pull is toward Earth's center. To lift an object, you need an upward force greater than the downward pull of gravity on that object."
    },
    {
     "t": "Force diagrams and Newtons",
     "b": "In a force diagram, arrows show the direction of each force and their size: a longer arrow stands for a greater force. Forces are measured in Newtons (N). All forces act in pairs that are equal and opposite, such as when you lean on a wall and the wall pushes back."
    },
    {
     "t": "Investigations, experiments, evidence",
     "b": "An investigation gathers observations and explores questions. An experiment goes further by using control groups and variables. Statements supported by evidence are more trustworthy than guesses."
    },
    {
     "t": "Mass, force, and friction",
     "b": "A force is a push or pull that can change or maintain motion, including speed, direction, or shape. Mass is the amount of material in an object; a more massive object needs more force to speed up or slow down, so the same force changes a less massive object's motion more. Friction is a force against motion between touching surfaces, and it can slow or stop movement. Gravity can act without touching."
    }
   ],
   "questions": [
    {
     "q": "Two gymnasts pull a tug-of-war rope with equal force in opposite directions, and the flag in the middle does not move. The forces are —",
     "choices": [
      "balanced, because they are equal and opposite and do not change the motion",
      "unbalanced, because any pull always changes motion",
      "balanced, but only if the rope is moving quickly",
      "unbalanced, because forces can never be equal"
     ],
     "a": 0,
     "hint": "Compare the size and direction of the two pulls, then look at whether the motion changed.",
     "steps": [
      "The two pulls are in opposite directions.",
      "The pulls are equal in size, and the flag's motion does not change.",
      "Equal, opposite forces that do not change motion are balanced forces.",
      "The forces are balanced ✔"
     ],
     "explain": "Equal forces in opposite directions with no change in motion are balanced forces."
    },
    {
     "q": "Aniston is standing still on the beam. A coach gives a gentle sideways nudge, and she starts to lean. The forces on Aniston have become —",
     "choices": [
      "balanced, because she was standing still at first",
      "unbalanced, because unequal forces caused a change in motion",
      "gone, because gravity switches off during a nudge",
      "balanced, because all pushes cancel automatically"
     ],
     "a": 1,
     "hint": "A change in motion is the clue that the forces are no longer equal.",
     "steps": [
      "At first she was still, which can happen when forces are balanced.",
      "The nudge added a force that was not matched on the other side.",
      "Unequal forces cause a change in motion, so the forces are now unbalanced.",
      "The forces became unbalanced ✔"
     ],
     "explain": "Unbalanced forces are unequal and cause a change in motion, such as starting to lean."
    },
    {
     "q": "To lift a 40-newton bag of chalk straight up, Aniston's upward force must be —",
     "choices": [
      "exactly 0 N, because gravity will lift it",
      "less than 40 N",
      "equal to 20 N, half of gravity",
      "greater than 40 N"
     ],
     "a": 3,
     "hint": "Gravity pulls the bag downward with 40 N. Lifting means changing its motion upward.",
     "steps": [
      "Gravity pulls objects with mass toward Earth's center.",
      "The bag is pulled downward with 40 N.",
      "To lift it, the upward force must be greater than that downward pull.",
      "The upward force must be greater than 40 N ✔"
     ],
     "explain": "Lifting requires a force greater than gravity's downward pull, so more than 40 N is needed."
    },
    {
     "q": "On a force diagram, what does a longer arrow show, and in what unit is force measured?",
     "choices": [
      "A longer arrow means a greater force; force is measured in Newtons (N).",
      "A longer arrow means a weaker force; force is measured in hours.",
      "A longer arrow only shows color; force has no unit.",
      "A longer arrow means more mass; force is measured in grams."
     ],
     "a": 0,
     "hint": "Arrows in a force diagram have two jobs: direction and size.",
     "steps": [
      "The direction of the arrow shows which way the force pushes or pulls.",
      "A larger, longer arrow stands for a greater force.",
      "Forces are measured in Newtons, abbreviated N.",
      "Longer arrow = greater force, measured in Newtons ✔"
     ],
     "explain": "Force-diagram arrows show direction and size, and force is measured in Newtons (N)."
    },
    {
     "q": "When Aniston leans on a wall, the wall pushes back on her. This is the best example of which idea?",
     "choices": [
      "Forces act only in one direction",
      "All forces act in pairs that are equal and opposite",
      "Friction disappears if you lean hard enough",
      "Gravity pulls the wall sideways"
     ],
     "a": 1,
     "hint": "Think about the pair of pushes: Aniston on the wall, and the wall on Aniston.",
     "steps": [
      "Aniston pushes on the wall, and the wall pushes back on her.",
      "Those two forces are a pair, equal in size and opposite in direction.",
      "This matches the idea that all forces act in pairs.",
      "Forces act in equal and opposite pairs ✔"
     ],
     "explain": "Forces act in pairs. Leaning on a wall is a pair of equal, opposite pushes."
    },
    {
     "q": "Which of these is an experiment rather than only an investigation?",
     "choices": [
      "Watching several gymnasts and writing down what you notice",
      "Asking a question about beam slips and listing ideas",
      "Changing only the type of floor mat, keeping everything else the same, and using a comparison group to test grip",
      "Reading a poster about friction"
     ],
     "a": 2,
     "hint": "An investigation gathers observations. An experiment uses variables and a control or comparison group.",
     "steps": [
      "Watching, asking, and reading can all be part of an investigation.",
      "An experiment tests a question by changing a variable and using a control or comparison group.",
      "The mat test changes only one thing and compares groups, so it is an experiment.",
      "The mat test is an experiment ✔"
     ],
     "explain": "Experiments use variables and control or comparison groups. The mat test is an experiment; the others are investigations or background reading."
    },
    {
     "q": "The same sideways force is applied to a light foam cube and a heavy medicine ball. Which has the greater change in motion, and why?",
     "choices": [
      "The medicine ball, because heavier objects always move farther",
      "The foam cube, because less mass means the same force changes its motion more",
      "They change the same amount, because the force is the same",
      "Neither changes, because force cannot move an object"
     ],
     "a": 1,
     "hint": "More mass requires more force to change motion. Here the force is the same, but the masses are different.",
     "steps": [
      "Mass is the amount of material in an object.",
      "A more massive object needs more force to speed up or slow down.",
      "With the same force, the less massive foam cube has the greater change in motion.",
      "The foam cube changes more ✔"
     ],
     "explain": "The same force changes a less massive object's motion more, so the foam cube is affected more than the medicine ball."
    },
    {
     "q": "Friction is best described as —",
     "choices": [
      "a force that pulls objects toward Earth's center without touching them",
      "the amount of material in an object",
      "a force against motion between touching surfaces that can slow or stop movement",
      "a push that can travel only through empty space"
     ],
     "a": 2,
     "hint": "Friction needs surfaces that touch. Separate it from gravity and from mass.",
     "steps": [
      "Gravity is the force that pulls objects toward Earth's center and can act without touching.",
      "Mass is the amount of material in an object, not a force.",
      "Friction acts between touching surfaces and works against motion, slowing or stopping it.",
      "Friction is a force against motion between touching surfaces ✔"
     ],
     "explain": "Friction is a force against motion between surfaces that touch, and it can slow or stop movement."
    }
   ]
  },
  {
   "key": "floor",
   "name": "Floor Exercise",
   "subject": "Social Studies",
   "topic": "The Declaration of Independence & major Revolutionary War battles",
   "icon": "assets/floor.webp",
   "color": "#ff7a9c",
   "skills": [
    "Opening Pose",
    "Round-off",
    "Back Handspring",
    "Back Tuck",
    "Switch Leap",
    "Layout",
    "Full Twist",
    "Final Pose!"
   ],
   "anims": [
    "salute",
    "roundoff",
    "handspring",
    "tuck",
    "leap",
    "layout",
    "twist",
    "finalpose"
   ],
   "notes": [
    {
     "t": "The Declaration",
     "b": "The Declaration of Independence was adopted on July 4, 1776. Thomas Jefferson was the main author on a five-person committee, and 56 signers represented the 13 colonies. Signing was dangerous: the signers risked being charged with treason."
    },
    {
     "t": "Unalienable rights and three ideas",
     "b": "Unalienable means a right cannot be taken away, denied, or transferred. The Declaration says all are created equal and have unalienable rights to life, liberty, and the pursuit of happiness. Its three basic ideas are: people are equal and have those rights; government's job is to protect the rights; and if a government withholds them, the people may revolt and form a new one. The document also lists 27 grievances, or objections, against the king."
    },
    {
     "t": "Ideas with a history",
     "b": "Earlier documents helped shape these ideas, including the Magna Carta of 1215, in which King John agreed to a charter of rights that limited the monarchy, along with the Mayflower Compact, the ideas of John Locke, and the English Bill of Rights."
    },
    {
     "t": "Washington and the news",
     "b": "On July 4, 1776, George Washington was in New York City. He received a copy of the Declaration on July 9 and had it read to his troops. The war did not end that day; the Continental Army was still smaller and less well equipped than the British."
    },
    {
     "t": "Trenton and Princeton",
     "b": "After setbacks in New Jersey, Washington and about 2,400 troops recrossed the Delaware River on December 25 and captured more than 900 enemy soldiers at Trenton. In early January he slipped toward Princeton and forced three British regiments to retreat. These wins boosted the Patriot cause."
    },
    {
     "t": "Saratoga and Valley Forge",
     "b": "Saratoga, in New York in the fall of 1777, was a turning point. Britain lost a large share of its troops in North America, and France recognized U.S. independence and became an ally with troops, supplies, and a navy. That winter at Valley Forge, Pennsylvania, about 11,000 troops arrived in December 1777 and stayed until June 1778. The winter brought cold and disease, but von Steuben's training and allied supplies helped produce a well-organized army."
    },
    {
     "t": "Charleston and Yorktown",
     "b": "When the British turned south, the Siege of Charleston, South Carolina, was the worst American loss of the war, though militias kept fighting. In 1781 Cornwallis moved troops to Yorktown, Virginia. Washington saw the mistake; the huge British loss there led to peace discussions."
    }
   ],
   "questions": [
    {
     "q": "Who was the main author of the Declaration of Independence, and when was it adopted?",
     "choices": [
      "George Washington, on July 9, 1776",
      "Thomas Jefferson, on July 4, 1776",
      "King John, in 1215",
      "John Locke, in 1775"
     ],
     "a": 1,
     "hint": "Separate the main writer from the commander, and remember the famous adoption date.",
     "steps": [
      "A five-person committee worked on the Declaration, and Thomas Jefferson was the main author.",
      "Fifty-six signers represented the 13 colonies.",
      "The Declaration was adopted on July 4, 1776.",
      "Jefferson was the main author, and it was adopted July 4, 1776 ✔"
     ],
     "explain": "Thomas Jefferson was the main author, and the Declaration was adopted on July 4, 1776."
    },
    {
     "q": "In the Declaration, unalienable rights include life, liberty, and the pursuit of happiness. Unalienable means those rights —",
     "choices": [
      "can be sold to another country",
      "belong only to kings",
      "cannot be taken away, denied, or transferred",
      "last only during wartime"
     ],
     "a": 2,
     "hint": "Break the word into a meaning: unalienable rights stay with the person.",
     "steps": [
      "The Declaration says people have unalienable rights.",
      "Unalienable means a right cannot be taken away, denied, or transferred.",
      "Life, liberty, and the pursuit of happiness are the rights named in the famous line.",
      "Unalienable = cannot be taken away, denied, or transferred ✔"
     ],
     "explain": "Unalienable rights cannot be taken away, denied, or transferred. The Declaration names life, liberty, and the pursuit of happiness."
    },
    {
     "q": "Which statement is one of the Declaration's three basic ideas?",
     "choices": [
      "The king's army may quarter troops whenever it wishes.",
      "Government's job is to protect people's rights, and if it withholds them the people may revolt and form a new government.",
      "Only people who own land have rights.",
      "Colonies must never change a government, even if it is unfair."
     ],
     "a": 1,
     "hint": "The three basic ideas are about equality and rights, the purpose of government, and what people may do if those rights are withheld.",
     "steps": [
      "One idea is that people are equal and have rights to life, liberty, and happiness.",
      "A second idea is that government's job is to protect those rights.",
      "A third idea is that if government withholds the rights, the people may revolt and form a new one.",
      "Government must protect rights, or the people may form a new government ✔"
     ],
     "explain": "The Declaration teaches that government exists to protect rights, and that people may revolt and form a new government if those rights are withheld."
    },
    {
     "q": "The Magna Carta of 1215 is important to this lesson because it —",
     "choices": [
      "ended the Revolutionary War at Yorktown",
      "was a charter of rights, agreed to by King John, that limited the monarchy",
      "named Thomas Jefferson as president",
      "created the Continental Army in New York City"
     ],
     "a": 1,
     "hint": "The Magna Carta is an earlier document, centuries before 1776, that limited a king's power.",
     "steps": [
      "In 1215, King John agreed to the Magna Carta.",
      "It was a charter of rights.",
      "It limited the monarchy, an idea later writers and the Declaration built on.",
      "The Magna Carta limited the monarchy ✔"
     ],
     "explain": "The Magna Carta (1215) was a charter of rights that limited the monarchy."
    },
    {
     "q": "On December 25, Washington and about 2,400 troops recrossed the Delaware River and won at Trenton. Why did this matter?",
     "choices": [
      "It immediately ended the war and brought peace talks that week.",
      "France joined the war that same night.",
      "They captured more than 900 enemy soldiers, and the win boosted the Patriot cause.",
      "It was the worst American loss of the war."
     ],
     "a": 2,
     "hint": "Think about what the surprise crossing achieved and how people felt afterward, not about later battles.",
     "steps": [
      "Washington recrossed the Delaware on December 25 with about 2,400 troops.",
      "The Americans captured more than 900 enemy soldiers at Trenton, in New Jersey.",
      "Soon after, Washington also forced a retreat at Princeton.",
      "These wins boosted the Patriot cause; they did not end the war yet.",
      "Trenton boosted the Patriot cause ✔"
     ],
     "explain": "The crossing at Trenton captured more than 900 enemy soldiers and boosted the Patriot cause."
    },
    {
     "q": "Why is the Battle of Saratoga, fought in New York in the fall of 1777, called a turning point?",
     "choices": [
      "The British captured Washington and ended the rebellion.",
      "It was the first time the Delaware River froze solid.",
      "Britain lost a large share of its troops in North America, and France recognized U.S. independence and became an ally.",
      "It was only a training camp, not a battle."
     ],
     "a": 2,
     "hint": "A turning point changes the direction of a war. Look at what other country decided to do after Saratoga.",
     "steps": [
      "Saratoga was a major American victory in the fall of 1777.",
      "Britain lost a large share of its troops in North America.",
      "Afterward, France recognized U.S. independence and became an ally, sending troops, supplies, and a navy.",
      "That new alliance is why Saratoga is called a turning point ✔"
     ],
     "explain": "Saratoga was a turning point because Britain was weakened and France became an American ally."
    },
    {
     "q": "What happened at Valley Forge, Pennsylvania, in the winter of 1777–78?",
     "choices": [
      "The army had an easy winter and did no training.",
      "About 11,000 troops faced cold and disease, but von Steuben's training and allied supplies helped produce a well-organized army.",
      "Cornwallis surrendered and the war ended there.",
      "The Siege of Charleston was fought inside the camp."
     ],
     "a": 1,
     "hint": "Valley Forge was a winter camp, not the final battle. Look for hardship plus what improved.",
     "steps": [
      "About 11,000 troops arrived in December 1777 and stayed until June 1778.",
      "They faced serious hardship, including cold and disease.",
      "Von Steuben trained the soldiers, and allied supplies arrived.",
      "The result was a more well-organized army.",
      "Hardship plus training built a stronger army ✔"
     ],
     "explain": "Valley Forge was a hard winter, but training and allied supplies helped turn the Continental Army into a more organized force."
    },
    {
     "q": "In 1781, Cornwallis moved British troops to Yorktown, Virginia. The huge British loss there —",
     "choices": [
      "had no effect on the war",
      "led to peace discussions",
      "gave Britain control of every southern port",
      "forced Washington to resign"
     ],
     "a": 1,
     "hint": "Yorktown comes late in the war. Think about what a huge British loss would push both sides to do next.",
     "steps": [
      "Cornwallis moved troops to Yorktown, and Washington saw the mistake.",
      "The Americans and their allies won a huge victory there in 1781.",
      "That loss pushed the sides toward peace discussions.",
      "The huge British loss led to peace discussions ✔"
     ],
     "explain": "The British loss at Yorktown in 1781 led to peace discussions."
    }
   ]
  }
 ]
};
