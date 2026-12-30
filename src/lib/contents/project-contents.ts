import type {
  IAchievement,
  IExperience,
  IProject,
  IStack,
} from "@/lib/models/model";
import { DiPostgresql, DiRedis } from "react-icons/di";
import { FaUnity, FaCss3 } from "react-icons/fa6";
import { FaReact } from "react-icons/fa";
import {
  RiTailwindCssFill,
  RiNextjsFill,
  RiFirebaseFill,
  RiQwenAiFill
} from "react-icons/ri";
import { SiFlask, SiPython } from "react-icons/si";
import { TbBrandKotlin, TbBrandGolang, TbBrandCSharp } from "react-icons/tb";
import { GrGraphQl } from "react-icons/gr";
import { IoLogoDocker, IoLogoElectron } from "react-icons/io5";
import { RiFlutterFill } from "react-icons/ri";
import traveloHIThumbnail from "@/lib/images/TraveloHI/main.png";
import sunshineThumbnail from "@/lib/images/Sunshine/main.jpg";
import recallThumbnail from "@/lib/images/Recall/main.png";
import easyWorkThumbnail from "@/lib/images/EasyWork/main.png";
import linkasaThumbnail from "@/lib/images/LinKasa/main.png";
import janiDBThumbnail from "@/lib/images/JAniDB/main.png";
import theAdventureOfTPAThumbnail from "@/lib/images/The Adventure of TPA/main.png";
import tarzanThumbnail from "@/lib/images/TarZaN/main.png";
import sunshineFiThumbnail from "@/lib/images/SunshineFi/main.png";
import aniMobThumbnail from "@/lib/images/AniMob/main.jpg";
import notekiThumbnail from "@/lib/images/Noteki/main.png";
import cropWhisperThumbnail from "@/lib/images/CropWhisper/main.png";
import codefestCertif from "@/lib/images/Certificates/Codefest.png";
import sunshineDocs from "@/lib/contents/docs/sunshine.pdf";


import { importImageDetails } from "../utils/import";

import travelohi1 from "@/lib/images/TraveloHI/Details/1.png";
import travelohi2 from "@/lib/images/TraveloHI/Details/2.png";
import travelohi3 from "@/lib/images/TraveloHI/Details/3.png";
import travelohi4 from "@/lib/images/TraveloHI/Details/4.png";
import travelohi5 from "@/lib/images/TraveloHI/Details/5.png";
import travelohi6 from "@/lib/images/TraveloHI/Details/6.png";
import travelohi7 from "@/lib/images/TraveloHI/Details/7.png";
import travelohi8 from "@/lib/images/TraveloHI/Details/8.png";
import travelohi9 from "@/lib/images/TraveloHI/Details/9.png";
import travelohi10 from "@/lib/images/TraveloHI/Details/10.png";
import travelohi11 from "@/lib/images/TraveloHI/Details/11.png";
import travelohi12 from "@/lib/images/TraveloHI/Details/12.png";
import travelohi13 from "@/lib/images/TraveloHI/Details/13.png";
import travelohi14 from "@/lib/images/TraveloHI/Details/14.png";

import recall1 from "@/lib/images/Recall/Details/1.png";
import recall2 from "@/lib/images/Recall/Details/2.png";
import recall3 from "@/lib/images/Recall/Details/3.png";
import recall4 from "@/lib/images/Recall/Details/4.png";
import recall5 from "@/lib/images/Recall/Details/5.png";
import recall6 from "@/lib/images/Recall/Details/6.png";
import recall7 from "@/lib/images/Recall/Details/7.png";
import recall8 from "@/lib/images/Recall/Details/8.png";
import recall9 from "@/lib/images/Recall/Details/9.png";
import recall10 from "@/lib/images/Recall/Details/10.png";
import recall11 from "@/lib/images/Recall/Details/11.png";
import recall12 from "@/lib/images/Recall/Details/12.png";

import easywork1 from "@/lib/images/EasyWork/Details/1.png";
import easywork2 from "@/lib/images/EasyWork/Details/2.png";
import easywork3 from "@/lib/images/EasyWork/Details/3.png";
import easywork4 from "@/lib/images/EasyWork/Details/4.png";
import easywork5 from "@/lib/images/EasyWork/Details/5.png";
import easywork7 from "@/lib/images/EasyWork/Details/7.png";
import easywork8 from "@/lib/images/EasyWork/Details/8.png";

import tarzan1 from "@/lib/images/TarZaN/Details/1.png";
import tarzan2 from "@/lib/images/TarZaN/Details/2.png";
import tarzan3 from "@/lib/images/TarZaN/Details/3.png";
import tarzan4 from "@/lib/images/TarZaN/Details/4.png";
import tarzan5 from "@/lib/images/TarZaN/Details/5.png";
import tarzan6 from "@/lib/images/TarZaN/Details/6.png";
import tarzan7 from "@/lib/images/TarZaN/Details/7.png";
import tarzan8 from "@/lib/images/TarZaN/Details/8.png";
import tarzan9 from "@/lib/images/TarZaN/Details/9.png";
import tarzan10 from "@/lib/images/TarZaN/Details/10.png";

import theAdventureOfTPA1 from "@/lib/images/The Adventure of TPA/Details/1.png";
import theAdventureOfTPA2 from "@/lib/images/The Adventure of TPA/Details/2.png";
import theAdventureOfTPA3 from "@/lib/images/The Adventure of TPA/Details/3.png";
import theAdventureOfTPA4 from "@/lib/images/The Adventure of TPA/Details/4.png";
import theAdventureOfTPA5 from "@/lib/images/The Adventure of TPA/Details/5.png";
import theAdventureOfTPA6 from "@/lib/images/The Adventure of TPA/Details/6.png";
import theAdventureOfTPA7 from "@/lib/images/The Adventure of TPA/Details/7.png";
import theAdventureOfTPA8 from "@/lib/images/The Adventure of TPA/Details/8.png";
import theAdventureOfTPA9 from "@/lib/images/The Adventure of TPA/Details/9.png";
import theAdventureOfTPA10 from "@/lib/images/The Adventure of TPA/Details/10.png";
import theAdventureOfTPA11 from "@/lib/images/The Adventure of TPA/Details/11.png";

import sunshineFi1 from "@/lib/images/SunshineFi/Details/1.png";
import sunshineFi2 from "@/lib/images/SunshineFi/Details/2.png";
import sunshineFi3 from "@/lib/images/SunshineFi/Details/3.png";
import sunshineFi4 from "@/lib/images/SunshineFi/Details/4.png";
import sunshineFi5 from "@/lib/images/SunshineFi/Details/5.png";

import noteki1 from "@/lib/images/Noteki/Details/1.png";
import noteki2 from "@/lib/images/Noteki/Details/2.png";

export const stackContents: IStack[] = [
  {
    name: "React",
    icon: FaReact,
  },
  {
    name: "Go",
    icon: TbBrandGolang,
  },
  {
    name: "PostgreSQL",
    icon: DiPostgresql,
  },
  {
    name: "Next",
    icon: RiNextjsFill,
  },
  {
    name: "Tailwind",
    icon: RiTailwindCssFill,
  },
  {
    name: "Flask",
    icon: SiFlask,
  },
  {
    name: "Kotlin",
    icon: TbBrandKotlin,
  },
  {
    name: "Firebase",
    icon: RiFirebaseFill,
  },
  {
    name: "Unity",
    icon: FaUnity,
  },
  {
    name: "C#",
    icon: TbBrandCSharp,
  },
  {
    name: "CSS",
    icon: FaCss3,
  },
  {
    name: "GraphQL",
    icon: GrGraphQl,
  },
  {
    name: "GraphQL",
    icon: GrGraphQl,
  },
  {
    name: "Redis",
    icon: DiRedis,
  },
  {
    name: "Electron",
    icon: IoLogoElectron,
  },
  {
    name: "Flutter",
    icon: RiFlutterFill,
  },
  {
    name: "Docker",
    icon: IoLogoDocker
  },
  {
    name: "Qwen",
    icon: RiQwenAiFill
  },
  {
    name: "Python",
    icon: SiPython,
  },
];

export const projectContents: { [key: string]: IProject } = {
  travelohi: {
    name: "TraveloHI",
    description: "Web Application",
    stacks: [
      stackContents[0],
      stackContents[1],
      stackContents[2],
      stackContents[5],
    ],
    explanation: `
      TraveloHI is a full-stack web app for booking flights and hotel rooms, built as a replica of Traveloka.com.
      Users can search and filter hotels and flights, apply promo codes, and see their bookings, active tickets and transaction history.
      They can also upload a photo of a landscape, and an AI model identifies it.~

      The frontend uses React and SCSS, and the backend uses Go and Flask, with a REST API and a PostgreSQL database.
      The image model is AlexNet. Sign-in uses JWT, stored in cookies.
    `,
    thumbnail: traveloHIThumbnail,
    githubRepo: "https://github.com/josetano2/TraveloHI",
    imageDetails: [
      travelohi1,
      travelohi2,
      travelohi3,
      travelohi4,
      travelohi5,
      travelohi6,
      travelohi7,
      travelohi8,
      travelohi9,
      travelohi10,
      travelohi11,
      travelohi12,
      travelohi13,
      travelohi14,
    ],
  },
  noteki: {
    name: "Noteki",
    description: "Web Application",
    explanation: `
      Noteki is a web app that uses AI to turn study notes into Anki flashcards. It corrects the notes, adds clear explanations,
      and writes example sentences where the original has none, so making cards takes less time.
      I mainly use it to make Japanese grammar cards while I study for the JLPT.
    `,
    stacks: [stackContents[0], stackContents[4], stackContents[16]],
    thumbnail: notekiThumbnail,
    githubRepo: "https://github.com/josetano2/noteki",
    imageDetails: [noteki1, noteki2],
    // demo: "https://noteki.josetano.dev/", // does not load
  },
  easywork: {
    name: "EasyWork",
    description: "Web Application",
    explanation: `
      EasyWork is an AI-powered app that matches people in Indonesia with jobs. Unemployment there is made worse by limited access to
      financial literacy, formal education and skills training, and it also affects qualified people who still cannot find work.
      Our team wanted to help both groups find a job.~

      Users enter their education, work experience and other details, and the app works out which jobs suit them. It uses large language models
      and a Pinecone vector database to find the matches. The frontend is built with Next.js and Tailwind.
      I made it in 36 hours at the Garudahacks hackathon with Christopher Alden, Darryl Christopher and Theo Justin.
    `,
    stacks: [stackContents[3], stackContents[4]],
    thumbnail: easyWorkThumbnail,
    githubRepo: "https://github.com/josetano2/easy-work",
    demo: "https://devpost.com/software/easywork?ref_content=my-projects-tab&ref_feature=my_projects",
    imageDetails: [
      easywork1,
      easywork2,
      easywork3,
      easywork4,
      easywork5,
      easywork7,
      easywork8,
    ],
  },
  sunshine: {
    name: "Sunshine",
    description: "Web3 Application",
    explanation: `
      Sunshine is a real-time chat app on the Internet Computer. People can chat, send cryptocurrency and play games together.
      They sign in with Internet Identity, which uses biometrics instead of a username and password.~

      The frontend uses React and Tailwind. The backend, which handles every incoming message, is written in Motoko, a language designed
      for the Internet Computer. I built it with Theo Justin and Ryan Wantouw.
    `,
    stacks: [stackContents[0], stackContents[4]],
    thumbnail: sunshineThumbnail,
    githubRepo: "https://github.com/josetano2/sunshine",
    demo: "https://youtu.be/5CAqpu-hQPc",
    docs: sunshineDocs,
  },
  cropwhisper: {
    name: "CropWhisper",
    description: "Web Application",
    explanation: `
      CropWhisper is a multimodal AI system that helps smallholder farmers identify and treat crop diseases without an agronomist,
      a soil lab or agricultural training. The farmer sends photos of the crop, a short description of the problem and their location.~

      Eight agents then work through the problem in stages, using Qwen3-VL and Qwen3 Reasoning, served with vLLM on AMD Instinct MI300X GPUs.
      A vision-language agent describes what the crop looks like. A diagnosis agent compares that with the farmer's description, soil data from
      the ISRIC SoilGrids database, and a RAG database of 190 confirmed disease cases. A verification agent tests the diagnosis. Finally,
      an action plan agent writes a report with immediate steps, cost estimates, a 7-day monitoring checklist and when to call an expert.~

      When confidence is low, the system asks for more evidence. Four follow-up agents analyze the new photos and mark each change to the
      diagnosis as CONTRADICT, MODIFY or KEEP. This repeats until the diagnosis is confident.~

      The goal is a mobile app with a live camera, voice in the farmer's own language, GPS and offline triage, designed for 2G and 3G networks
      and for people who cannot read. It is built with AMD Instinct MI300X, ROCm, vLLM, Qwen3-VL, Qwen3 Reasoning, LangGraph and Supabase.
    `,
    stacks: [stackContents[17], stackContents[18]],
    thumbnail: cropWhisperThumbnail,
    githubRepo: "https://github.com/nenlitiochristian/cropwhisper",
    // The page was removed.
    // demo: "https://lablab.ai/ai-hackathons/amd-developer/ikan-solo/cropwhisper",
  },
  recall: {
    name: "Recall",
    description: "Mobile Application",
    explanation: `
      Recall is a mobile app for studying and sharing flashcards. It uses spaced repetition, based on the SuperMemo 2 (SM-2) algorithm,
      to decide which cards to review next. Users can make their own decks or study decks that other people have shared,
      and they see a summary after each review.~

      It is an Android app written in Kotlin, with Jetpack Compose for the interface and Firebase and Java Spring for the backend.
      I built it with Darren Maverick.
    `,
    stacks: [stackContents[6], stackContents[7]],
    thumbnail: recallThumbnail,
    githubRepo: "https://github.com/josetano2/recall",
    imageDetails: [
      recall1,
      recall2,
      recall3,
      recall4,
      recall5,
      recall6,
      recall7,
      recall8,
      recall9,
      recall10,
      recall11,
      recall12,
    ],
  },
  "the-adventure-of-tpa": {
    name: "The Adventure of TPA",
    description: "Game",
    explanation: `
      The Adventure of Tim, Patrick, and Araszkiewicz (TPA) is a quest-based RPG made in Unity. It follows three characters: Tim, a brave knight;
      Patrick, a dog knight; and Araszkiewicz, a wizard. Players explore the town, accept quests and buy potions to strengthen their characters.
      In one quest they defend crystals from waves of enemies and earn points for each one they defeat. The game ends when the crystal is destroyed
      or all three characters die, and players earn in-game money based on how well they did.~

      It is made with Unity and C#. Binary Space Partitioning (BSP) and Prim's algorithm place random obstacles on the map,
      and enemies find their way with A*.
    `,
    stacks: [stackContents[8], stackContents[9]],
    thumbnail: theAdventureOfTPAThumbnail,
    githubRepo: "https://github.com/josetano2/The-Adventure-of-TPA",
    imageDetails: [
      theAdventureOfTPA1,
      theAdventureOfTPA2,
      theAdventureOfTPA3,
      theAdventureOfTPA4,
      theAdventureOfTPA5,
      theAdventureOfTPA6,
      theAdventureOfTPA7,
      theAdventureOfTPA8,
      theAdventureOfTPA9,
      theAdventureOfTPA10,
      theAdventureOfTPA11,
    ],
  },
  // linkasa: {
  //   name: "LinKasa",
  //   description: "Desktop Application",
  //   explanation: `
  //     LinKasa is a desktop application designed to manage and optimize airport management operations. LinKasa aims to facilitate complex task associated with
  //     managing flight operations, ground support, and other logistical challenges. This application integrates real-time monitoring, task management, and communication 
  //     features between departments, allowing airport staff to efficiently handle everything from baggage tracking to security operations.  LinKasa is designed to be 
  //     user-friendly and customizable, providing the tools that airport operators need to ensure safety and efficiency.~

  //     Given Linkasa's extensive range of roles and functionalities, the first step is to thoroughly analyze the business requirements for this application, by mapping them
  //     into an UML Model. For this project, I have made the use case diagram, use case description, and the other diagrams needed. For the application itself, it is created
  //     by using Next.js and electron, and Firebase to store all of the data.
  //   `,
  //   stacks: [stackContents[0], stackContents[7], stackContents[14]],
  //   thumbnail: linkasaThumbnail,
  //   githubRepo: "https://github.com/josetano2/LinKasa",
  // },
  tarzan: {
    name: "TarZaN",
    description: "Game",
    explanation: `
      TarZaN is an RPG and tower defense game made in Unity. Players defend a treehouse from waves of enemies and earn XP,
      and when they are ready they challenge the final boss. Outside the tower defense mode they can explore different biomes by walking, running,
      climbing and grappling, and tame wild animals that help them along the way.~

      It is made with Unity and C#. Wave Function Collapse (WFC) generates the obstacles, A* guides enemies to the treehouse,
      and NavMesh moves the wild animals.
    `,
    stacks: [stackContents[8], stackContents[9]],
    thumbnail: tarzanThumbnail,
    githubRepo: "https://github.com/josetano2/tarzan",
    demo: "https://youtu.be/xlYHl76CTT4",
    imageDetails: [
      tarzan1,
      tarzan2,
      tarzan3,
      tarzan4,
      tarzan5,
      tarzan6,
      tarzan7,
      tarzan8,
      tarzan9,
      tarzan10,
    ],
  },
  sunshinefi: {
    name: "SunshineFi",
    explanation: `
      SunshineFi is a social and crowdfunding platform for blockchain projects. Teams post a prototype, and AI sentiment analysis (NLP) reads the
      community's comments. When comments point to disturbing content or a possible scam, the post is flagged and handled through a DAO.
      Projects that are approved are stored in the dApp, where users can fund them.~

      The frontend uses React and Tailwind. The backend, which handles every post, is written in Motoko, a language designed for the
      Internet Computer. Like Sunshine, it uses Internet Identity for sign-in. I built it in 36 hours at the Chain Fusion HackerHouse
      hackathon in Bali with Theo Justin and Ryan Wantouw.
    `,
    description: "Web3 Application",
    stacks: [stackContents[0], stackContents[4], stackContents[5]],
    thumbnail: sunshineFiThumbnail,
    githubRepo: "https://github.com/josetano2/sunshine-socialfi",
    imageDetails: [
      sunshineFi1,
      sunshineFi2,
      sunshineFi3,
      sunshineFi4,
      sunshineFi5,
    ],
  },
  // janidb: {
  //   name: "JAniDB",
  //   explanation: `
  //     JaniDB is a web application that showcases a vast collection of information from the world of anime. The site features top-rated shows across various genres like 
  //     RomCom, Drama, Action, and Music. When a user clicks on an anime card, they are directed to a detailed page containing comprehensive information, including total episodes, 
  //     characters, genres, synopsis, and more. Users can also search for specific anime titles and save their favorites for easy access.~

  //     JaniDB is created with React, and it utlizies GraphQL from the AniList API. JaniDB is my first project that uses React and utilizes API to display real-time dynamic information on the website.
  //   `,
  //   description: "Web Application",
  //   stacks: [stackContents[0], stackContents[10], stackContents[11]],
  //   thumbnail: janiDBThumbnail,
  //   githubRepo: "https://github.com/josetano2/JAniDB",
  //   demo: "https://janidb.vercel.app/",
  // },
  // animob: {
  //   name: "AniMob",
  //   explanation: `
  //     AniMob is a mobile application that showcases a vast collection of information from the world of anime. Similar to JaniDB, it recommends multiple animes from various of genres.
  //     User could comment their opinion on each of the anime, and they could mark their favorites for easy access. The app also features a search function, allowing users to 
  //     browse various anime, view brief synopses, and explore genres.~

  //     AniMob is created with Flutter, and it does not have a backend. So everything within the application is hard coded information. Although the application is not dynamic, it gave
  //     me a new approach on building application on Flutter, since this is my first project by using Flutter.
  //   `,
  //   description: "Mobile Application",
  //   stacks: [stackContents[15]],
  //   thumbnail: aniMobThumbnail,
  //   githubRepo: "https://github.com/josetano2/AniMob",
  // },
};

export const myself = `I'm Jose Jonathan Tano, a computer science graduate who enjoys
    learning new technologies. Right now I'm focused on web development, and on making
    software that is easy to use, efficient and well designed.`;

export const achievements: IAchievement[] = [
  {
    name: "2nd place, CodeFest Hackathon 3.0",
    year: "2024",
    certifImage: codefestCertif,
  },
  {
    name: "2nd place, CodeFest Chain Fusion Hackathon",
    year: "2024",
  },
  {
    name: "Best Teaching Index",
    year: "2024",
  },
  {
    name: "Garudahacks Hackathon",
    year: "2024",
  },
];
export const experiences: IExperience[] = [
  {
    name: "IT Developer Intern@Blibli",
    year: "2025 - 2026",
  },
  {
    name: "Full-Time Laboratory Assistant@Binus",
    year: "2023 - 2025",
  },
  {
    name: "Part-Time Laboratory Assistant@Binus",
    year: "2023",
  },
];
