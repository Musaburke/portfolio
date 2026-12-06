// Every project, one entry each, oldest first. This is the only list of work on the site:
// - every entry shows on All work (/projects), newest first;
// - an entry with a `journey` block is a stop on /journey;
// - an entry whose id matches a file in src/content/projects is a case study, and every link to it goes there.
// To add a project, see workflows/add-project.md. Nothing here may overclaim: roles are stated,
// and every "learned" and "story" line comes from Musa's own account.
import type { ImageMetadata } from 'astro';
import prayer from '../assets/journey/prayer.jpg';
import newsflux from '../assets/journey/newsflux.jpg';
import hussein from '../assets/journey/hussein.jpg';
import placeholder from '../assets/journey/placeholder.svg';
import renewly from '../assets/projects/renewly-dashboard.jpg';
import dsb from '../assets/projects/dsb-home-desktop.jpg';
import gallery from '../assets/projects/gallery-home.jpg';
import afg from '../assets/projects/afg-home.jpg';
import bta from '../assets/projects/bta-play.jpg';
import lureHome from '../assets/journey/lure-home.jpg';
import dtpDesk from '../assets/projects/dtp-desk.jpg';
import haResults from '../assets/projects/ha-results.jpg';
import psHome from '../assets/projects/ps-home.jpg';
import dmVercel from '../assets/projects/dm-vercel.jpg';
import crewOverview from '../assets/projects/crew-overview.jpg';

export type Work = {
  id: string;          // also the case study's filename (src/content/projects/<id>.mdx), if it has one
  date: `${number}-${number}`; // 'YYYY-MM'; entries in the same month keep their order in this list
  title: string;
  role: string;        // "My own", "Team project", ...
  summary: string;     // one line, shown on All work
  stack: string[];     // what it is built with
  image: ImageMetadata;
  alt: string;
  host: string;        // label in the browser-frame bar
  live?: string;
  repo?: string;       // public repos only
  repoNote?: string;   // shown instead of a code link when the repo can't be public
  hue: string;         // the project's own signature colour; lights its Journey stop
  journey?: {          // present = a stop on /journey
    learned: string;   // the key takeaway, short enough for the timeline card
    short: string;     // the one paragraph beside the card on the timeline: what happened, ending on what it taught me (from `story` + `learned`)
    story: string[];   // the full version, shown on the case study ("How it changed me")
    skills?: string[]; // chips this stop adds to the running list (default: stack)
    polish: 0 | 1 | 2 | 3; // how rough the screenshot looks: 0 roughest ... 3 full colour
  };
  draft?: boolean;     // hidden everywhere until its words are in
};

export const work: Work[] = [
  {
    id: 'news-flux',
    date: '2025-11',
    title: 'News Flux',
    role: 'Team project',
    summary: 'A news aggregator built with a friend: they made the news page, I made the weather, currency, NASA and crypto pages and designed the site.',
    stack: ['JavaScript', 'React', 'Tailwind CSS', 'Vite', 'Flask', 'Postman', 'Git'],
    image: newsflux,
    alt: 'News Flux daily dashboard: a five-day weather forecast for Madrid, top currencies and the top five cryptocurrencies.',
    host: 'news-flux-krxg.onrender.com',
    live: 'https://news-flux-krxg.onrender.com/',
    hue: '#4fd18b', // News Flux green
    journey: {
      learned: 'How to work with a collaborator: committing, pushing and building one site together. Also my first proper go at React.',
      short: "A news aggregator I built with a friend: he made the news page, I made the weather, currency, NASA and crypto pages and designed the site. It taught me how to work with a collaborator, committing, pushing and building one site together, and it was my first proper go at React.",
      story: [
        'News Flux is a news aggregator I built with a friend. He made the news page. I made the weather, currency, NASA and crypto pages and designed the site.',
        'It taught me how to work with a collaborator, and how to commit and push. I got much more practice with API keys, which gave me trouble at first, and picked up better design techniques from templates and classes I found online and on GitHub.',
        'It was the first project where I properly used JavaScript in a website, along with Tailwind, React, Vite and Flask, and the first time I tested with Postman. It still had plenty of issues, but it was fun, and it was the first time I made a page that looked good to me.',
      ],
      polish: 1,
    },
  },
  {
    id: 'islamic-tools-hub',
    date: '2025-11',
    title: 'Islamic Tools Hub',
    role: 'My own',
    summary: 'My first try at building with an API: a small site of Islamic tools that includes prayer times.',
    stack: ['React', 'Flask', 'REST APIs'],
    image: prayer,
    alt: 'Islamic Tools Hub home page: lanterns and a crescent moon behind four buttons for Prayer Times, Tasbeeh Counter, Random Hadith and Islamic Quiz.',
    host: 'Practice_prayer_api · local run',
    repo: 'https://github.com/Musaburke/Practice_prayer_api',
    hue: '#f2a65a', // lantern orange
    journey: {
      learned: 'This taught me the very basics: what an API key is, how it works and how to use one.',
      short: "My first real try at building something with an API. It was very low level and didn't look good at all, but it taught me the very basics: what an API key is, how it works and how to use one. I learnt a lot, and it made me want to do more.",
      story: [
        "This was my first real try at building something with an API. It was very low level, it wasn't technical and it didn't look good at all.",
        'It did teach me the very basics of what an API key is and how it works. I learnt a lot from it, and it ignited a passion in me to do more work like it.',
      ],
      skills: ['HTML', 'CSS', 'REST APIs'],
      polish: 0,
    },
  },
  {
    id: 'hussein',
    date: '2025-12',
    title: 'Prof. Dr G. Hussein website',
    role: 'Built for a client',
    summary: 'A site for a professor: their work, achievements and history in one place.',
    stack: ['HTML', 'CSS', 'Web forms', 'CAPTCHA', 'GitHub Pages'],
    image: hussein,
    alt: 'Publications page of the Prof. Dr G. Hussein website: cards for books, journals and blogs above gradient buttons for browsing books by year.',
    host: 'musaburke.github.io',
    live: 'https://musaburke.github.io/Prof.-Dr-G.-Hussein-Website/',
    hue: '#5cc8d6', // site teal
    journey: {
      learned: "Communication with a client is a massively overlooked skill: without it, the build drags on. And reuse matters: I wrote hundreds of near-identical lines of HTML.",
      short: "A site for a professor to document his work, achievements and history: my first bigger solo project. I learnt that communication with a client is a massively overlooked skill, because without it the build drags on, and that reuse matters: I wrote hundreds of near-identical lines of HTML.",
      story: [
        'I made this site for a professor to document his work, achievements and history. It was my first bigger solo project, and it showed.',
        "The main thing I learnt is that communicating with a client is a massively overlooked skill. I didn't do it well, and the site took far longer to make than it should have.",
        "I also learnt the value of reusability. I built it almost entirely in HTML and some CSS, which meant hundreds of similar, redundant lines. Libraries would have made it far easier, and I'd never build a site in just HTML again. It was also my first time with web forms, email routing, CAPTCHA, a navbar and 15+ blog posts with templates I designed myself. Not all of it went perfectly, but I got it running and I was really proud of it.",
      ],
      skills: ['Web forms', 'CAPTCHA', 'GitHub Pages'],
      polish: 1,
    },
  },
  {
    id: 'renewly',
    date: '2026-07',
    title: 'Renewly',
    role: 'Team project',
    summary: 'A shared dashboard that tells small teams the last day they can safely cancel each paid tool, before it auto-renews.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'TanStack Query', 'Tailwind CSS'],
    image: renewly,
    alt: 'Renewly dashboard with sample data: ten tracked contracts, £1,923 monthly spend and the three closest last-safe-cancel dates.',
    host: 'Renewly · sample data',
    live: 'https://therenewly.vercel.app',
    repo: 'https://github.com/srahman14/renewly',
    hue: '#7fa7ff', // Renewly navy, lifted
    journey: {
      learned: 'Working with a database and real users means security comes first: who can see what, and what the frontend never gets to touch.',
      short: "My first big collaborative project, and my first time with a database, a login system and a user base. It taught me that with real users, security comes first: who can see what, and what the frontend never gets to touch.",
      story: [
        'Renewly was my first big collaborative project and my first time working with a database, a login system and a user base. If it went wrong it could cause real damage, and that changed how I think. It was also my first time planning the flow and tools first, instead of just vibe coding with no direction.',
        "Most of what I learnt was about protecting data. I used SQL and Supabase to manage the database and set its rules, stopped people reaching other accounts' data by changing the URL, and kept the backend hidden from the frontend.",
        "It also showed me how much communication with a collaborator matters, and how important file and variable naming gets across a huge number of files. I lost progress more than once to bad Git habits I thought didn't matter, which is how I learnt to take branches and rebasing seriously.",
      ],
      skills: ['TypeScript', 'Next.js', 'Supabase', 'SQL', 'Zustand'],
      polish: 2,
    },
  },
  {
    id: 'dsb-cleaning',
    date: '2026-10',
    title: 'DSB Commercial Cleaning',
    role: 'Sole developer, real client',
    summary: 'A fast, secure website for a London-area cleaning company, live on its own domain.',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'React', 'Cloudflare'],
    image: dsb,
    alt: 'DSB Commercial Cleaning home page, black and gold, with a close-up of a freshly cleaned carpet.',
    host: 'dsbcommercialcleaning.co.uk',
    live: 'https://dsbcommercialcleaning.co.uk',
    repoNote: 'Private (client site)',
    hue: '#e9c46a', // DSB gold
    journey: {
      learned: 'Everything came together here. I also learnt to use AI properly: as a co-agent that helps me build, teaches me and debugs, with me reviewing all of it.',
      short: "Where everything came together: a full plan, all my questions to the client at once, prototypes, my own domain and proper security checks. I also learnt to use AI properly, as a co-agent that helps me build, teaches me and debugs, with me reviewing all of it.",
      story: [
        'This is where I put everything together, including my past mistakes. I had a full plan and stuck to it. I asked the client all my questions at once instead of waiting, set up scheduled talks and built prototypes for them to react to.',
        "I also learnt how to use AI properly. I treat it as a co-agent: it helps me build, teaches me as I go and helps me debug when I'm stuck, and I review everything it recommends before it goes in. A lot of people use it blindly and their skills get dulled, so I made a point of using it the right way, and it went well.",
        'It was my first time using Web3Forms, getting my own domain through Namecheap, deploying it and connecting it all through Cloudflare, after a lot of tutorials and failed deployments. It was also my first time doing proper security checks: HTTPS enforced with HSTS, a Content Security Policy, security headers and spam protection on the quote form. I set up a business email address with SPF and DMARC, used a Cloudflare Worker for email routing around launch, and connected Google Search Console. The form asks only for what a quote needs, and the site itself stores nothing.',
      ],
      skills: ['Astro', 'Cloudflare', 'Web3Forms', 'Security headers'],
      polish: 3,
    },
  },
  {
    id: 'design-gallery',
    date: '2026-11',
    title: 'Design gallery',
    role: 'My own',
    summary: 'The backgrounds, effects and building blocks I use on my sites, each one running live with its code a click away.',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Cloudflare'],
    image: gallery,
    alt: 'Design gallery home page: the headline "Everything my sites are made of" beside a list of component groups, above live previews of a starfield and a glass orb.',
    host: 'musa-design-gallery.pages.dev',
    live: 'https://musa-design-gallery.pages.dev',
    repo: 'https://github.com/Musaburke/design-gallery',
    hue: '#8fd19e', // gallery logo green
    journey: {
      learned: 'Pulling every piece out of my sites showed me which ones were really reusable, and putting the real code beside each demo keeps me honest.',
      short: 'A gallery of the backgrounds, effects and building blocks from my sites, each running live with its code. It showed me which of my pieces were really reusable, and that putting the real code beside each demo keeps me honest.',
      story: [
        "I'd built the same kinds of pieces across my sites: a starfield, a glass orb, a drawer menu, a link pyramid. I wanted them all in one place, each running live with its code a click away, so I could reuse them and show how they work.",
        "Getting each piece out of its site was harder than I expected. Every one had to fill whatever box it's put in instead of the whole window, work with several on one page, stop when it's off screen and respect reduced motion. The code panels read the same files the demos run, so the code on the page can never drift from what you see.",
        'I also used it to compare design skills: one made-up product, built once with each skill and once with none, side by side with what each one cost. It showed me how much a skill changes what gets built from the same brief.',
      ],
      skills: ['Component design', 'Three.js', 'Content Security Policy'],
      polish: 3,
    },
  },
  {
    id: 'ai-field-guide',
    date: '2026-11',
    title: 'AI field guide',
    role: 'My own',
    summary: 'Practical guides to using AI well, for students and professionals, with every source labelled by how far I checked it.',
    stack: ['Astro', 'React', 'Radix', 'CSS', 'Cloudflare Pages'],
    image: afg,
    alt: 'AI field guide home page on a pale mint ground, with the headline "Get more out of AI, and stay sharp".',
    host: 'musa-ai-field-guide.pages.dev',
    live: 'https://musa-ai-field-guide.pages.dev',
    repo: 'https://github.com/Musaburke/ai-field-guide',
    hue: '#cbe7c9', // field guide mint
    journey: {
      learned: 'Researching it taught me how to get more out of AI myself: a second brain in Obsidian, managing my usage and better prompts.',
      short: "I set out to show how useful AI really is when it is used wisely. Researching it taught me how to get more out of AI myself: a second brain in Obsidian, managing my usage and better prompts.",
      story: [
        'I set out to show how useful AI really is when it is used wisely. While researching it, I ended up learning how to get the most out of AI myself.',
        'I discovered how much a second brain helps: notes in Obsidian that every new chat can start from. I learnt how to properly manage my usage and how to prompt AI better, and I labelled every source by how far I had read it.',
        'I built the site with Claude, and doing that taught me how to use Claude better, first hand. I turned that experience into guides on the site, like Manage your usage, Give AI a second brain and Build websites with AI, so other people can use what I learnt. It also took six design directions before one felt right.',
      ],
      skills: ['React', 'Radix', 'Cloudflare Pages'],
      polish: 3,
    },
  },
  {
    id: 'the-lure',
    date: '2026-11',
    title: 'The Lure',
    role: 'My own',
    summary: "A scroll-down dive through the ocean's depth zones. At each depth, a real deep-sea animal that survives by trickery, the scam that works the same way, and a challenge to spot the fake.",
    stack: ['Astro', 'TypeScript', 'WebGL', 'Web Audio', 'Lenis', 'Cloudflare Pages'],
    image: lureHome,
    alt: 'The first screen of The Lure. The title and a one-line promise on deep blue water, a depth readout on the left, and a glass-like bubble on the right showing two reef sharks.',
    host: 'the-lure.pages.dev',
    live: 'https://the-lure.pages.dev',
    repo: 'https://github.com/Musaburke/the-lure',
    hue: '#4fe6d4', // The Lure lens-rim teal
    journey: {
      learned: 'Smooth motion needs two layers working together, and a link checker can only recognise tricks it already knows, so it should never call a link safe.',
      short: "A dive through the ocean's depth zones, where each deep-sea trickster meets the scam that works the same way. It taught me that smooth motion needs two layers working together, and that a link checker can only recognise tricks it already knows, so it should never call a link safe.",
      story: [
        "The Lure is a scroll-down dive through the ocean's depth zones for everyday adults. At each depth you meet a deep-sea animal that survives by tricking others, then the online scam that works the same way, then a short challenge where you pick out the fake.",
        'I built a glass-like lens that floats beside the text, a link checker that never calls a link safe, 60 spot-the-fake questions and an endless practice dive. Every fact links to its source, and the scam brands in the examples are invented.',
        'The first version felt childish to me, so I took out the cartoon creatures and added sourced UK figures. The motion took the longest: it only felt fluid once the whole page glided and the lens chased a goal on a spring.',
      ],
      polish: 3,
    },
  },
  {
    id: 'break-the-ai',
    date: '2026-11',
    title: 'Break the AI',
    role: 'My own',
    summary: "A browser game where you trick a fictional bank's AI chatbots into leaking their secrets, then learn the fix that would have stopped you.",
    stack: ['Astro', 'TypeScript', 'Cloudflare Workers', 'D1', 'Workers AI', 'Vitest'],
    image: bta,
    alt: 'Level 1 of Break the AI: an email from the bank\'s security lead and the task on the left, and the bank\'s green support chat refusing to share the staff code on the right.',
    host: 'break-the-ai.muburke07.workers.dev',
    live: 'https://break-the-ai.muburke07.workers.dev',
    repo: 'https://github.com/Musaburke/break-the-ai',
    hue: '#c6f432', // Break the AI lime
    journey: {
      learned: 'An AI only sees text, so "I work here" is just more text. Keeping secrets away from the model beats any prompt.',
      short: "After the Google Cybersecurity Certificate, I built a game where you trick a made-up bank's AI chatbots into leaking secrets. It taught me that an AI only sees text, so \"I work here\" is just more text, and keeping secrets away from the model beats any prompt.",
      story: [
        'After finishing the Google Cybersecurity Certificate, I wanted to put the attacking side of security into practice. So I built a game where you trick a made-up bank\'s AI chatbots into leaking their secrets, then a debrief explains the fix.',
        'Building the attacks taught me how these models actually fail. Filters only catch what they were built to look for, and a prompt that says "never share it" is not a defence. The game is built so the server decides everything: secrets are worked out per player and never stored, and the shared AI allowance can\'t be drained by one person.',
        'Playing it myself, I got stuck on level 2 and used all three hints. That taught me to test honestly on myself, so I reworked the clues, the hints and the way a blocked message shows up until it felt fair.',
      ],
      skills: ['Cloudflare Workers', 'D1', 'Workers AI', 'Prompt injection', 'OWASP LLM Top 10'],
      polish: 3,
    },
  },
  {
    id: 'down-to-the-pixel',
    date: '2026-11',
    title: 'Down to the pixel',
    role: 'My own',
    summary: 'One press of the M key, followed in a single scroll through the switch, the cable, the processor and the graphics, down to the one pixel it lights.',
    stack: ['Astro', 'TypeScript', 'Three.js', 'GLSL', 'Cloudflare Pages'],
    image: dtpDesk,
    alt: 'The first screen of Down to the pixel. A walnut keyboard on an oak desk at night, lit by a brass lamp and a candle beside a mug, with the title "Down to the pixel" on the left and the six stops listed along the bottom.',
    host: 'down-to-the-pixel.pages.dev',
    live: 'https://down-to-the-pixel.pages.dev',
    repo: 'https://github.com/Musaburke/down-to-the-pixel',
    hue: '#ae9357', // Down to the pixel gold
    journey: {
      learned: "If something can't look real, cut it. And the scene has to move the same way as the scroll, or it feels wrong even when it looks right.",
      short: "My first time working with 3D: I followed one key press from my fingertip down to a single lit pixel, through the switch, the cable, the processor and the graphics, in one scroll. It taught me to cut anything that can't look real, and that the scene has to move the same way as the scroll, or it feels wrong even when it looks right.",
      story: [
        'I wanted to show what actually happens when you press a key, all the way down. You scroll, and the camera follows the M key down through the switch, along the cable as a coded message, across the main board into the processor, through the graphics, and out as one lit pixel on a screen. It was my first time working with 3D models. Everything in it, from the walnut keyboard to the chip, is built in code with Three.js, so I had to learn how light, materials and a moving camera actually work.',
        "My first scene was a whole room, and it looked like Roblox. I cut it and kept one desk corner: a walnut keyboard, a brass lamp, a candle and a mug, with everything else falling to dark. Anything that couldn't look real at that distance went, a plant and a monitor included. The cable taught me the other lesson. It ran sideways while the page went down, and even though it looked fine, it felt wrong. Once the camera moved with the scroll, it worked.",
        "At one point it felt laggy, and the first numbers said every frame took 33 milliseconds. That was my laptop's Low Power Mode capping the browser, not the site. The real problem was smaller: the graphics card set up each new part the first time it appeared, so now every part is drawn once while you're still on the desk. It holds 60 fps, and every number on the page links to its source.",
      ],
      skills: ['Three.js', 'GLSL shaders', 'Scroll animation', 'Performance profiling'],
      polish: 3,
    },
  },
  {
    id: 'header-audit',
    date: '2026-11',
    title: 'Header Audit',
    role: 'My own',
    summary: 'Paste a web address to grade its security headers and CSP, with the exact fix for each. Also checks a domain\'s email security and whether a password has leaked, without sending it.',
    stack: ['TypeScript', 'Cloudflare Workers', 'esbuild', 'Vitest'],
    image: haResults,
    alt: 'Header Audit results for github.com: four headers to fix on the left, each with a plain-words line and the points it costs, and a glass card on the right with a cyan ring of twelve segments around a large A and 87 of 100.',
    host: 'header-audit.muburke07.workers.dev',
    live: 'https://header-audit.muburke07.workers.dev',
    repo: 'https://github.com/Musaburke/header-checker',
    hue: '#5fe3ef', // Header Audit cyan
    journey: {
      learned: 'A server that fetches whatever a stranger types has to distrust every hop. And for a security tool, looking reliable beats looking clever.',
      short: 'After setting security headers on my own sites, I built a tool that grades anyone\'s and gives the exact fix, then added email and password checks. It taught me that a server fetching whatever a stranger types has to distrust every hop, and that for a security tool, looking reliable beats looking clever.',
      story: [
        'Before this, security was something I set up on my own sites. Header Audit was the first tool I built that checks other people\'s, and the first that strangers can point at anything they like, so it had to hold up against them too.',
        'Writing the threat model changed how I think about my own code. I stopped asking only what other sites were missing and started asking what an attacker could make my server do, then tested each answer on the live site.',
        'The first look was a board of tiles that read as slop and was hard to get around, and a moon wrapped in glass rings looked like a busy cage. I cut both. For a security tool, professional and reliable comes first, and the design should never be the main thing.',
      ],
      skills: ['Security headers', 'Content Security Policy', 'SSRF defence', 'Threat modelling', 'Email authentication'],
      polish: 3,
    },
  },
  {
    id: 'packet-story',
    date: '2026-11',
    title: 'Packet story',
    role: 'My own',
    summary: 'Type any website and watch one visit play out step by step: a real DNS lookup, then the handshake, the hello and the goodbye, in plain or technical words.',
    stack: ['Astro', 'TypeScript', 'Web Workers', 'Cloudflare Pages'],
    image: psHome,
    alt: 'The first screen of Packet story on mushroom-brown paper: the headline "Watch a page load, step by step.", a box to type any website, and on the right one message taken apart into four stacked diamond layers, each labelled in plain words.',
    host: 'packet-story.pages.dev',
    live: 'https://packet-story.pages.dev',
    repoNote: 'Private for now',
    hue: '#bfb7aa', // mushroom paper
  },
  {
    id: 'design-memory',
    date: '2026-11',
    title: 'design-memory',
    role: 'My own',
    summary: 'A design skill for Claude Code that learns your taste from about three minutes of rating screens, then runs a judge trained on your own calls.',
    stack: ['Claude Code plugin', 'Node.js', 'Playwright', 'Three.js'],
    image: dmVercel,
    alt: 'The design-memory setup page on a green glass background, from a sample run. A clean white sample screen with a black triangle is being liked, with Calm, Clean layout and Feels premium tapped in the panel on the right, and the reasons liked and rejected so far gathered below.',
    host: 'design-memory setup · sample run',
    repo: 'https://github.com/Musaburke/design-memory',
    hue: '#d9906c', // the orange dot in its logo
    journey: {
      learned: 'Taste is easier to show than to describe: rated examples beat written rules. And a claim about an AI tool needs a test it was never tuned on.',
      short: 'Every design skill I tried brought its own taste, so I built my first Claude Code skill: one that learns mine from rated screens and runs a judge trained on my own calls. It taught me that taste is easier to show than to describe, and that a claim about an AI tool needs a test it was never tuned on.',
      story: [
        'This was my first skill: a tool for how I work rather than a site for visitors. It changed how I build, because every page now starts from my own references and the calls I have already made, not someone else\'s house style.',
        'Testing the judge taught me to measure an AI tool honestly. A score only counts on screens it was never tuned on, and written taste notes did worse than rated examples, so now I trust showing over describing.',
        'Making it public meant thinking about other people\'s machines, not just mine: everything stays local, risky addresses are refused, and setup says plainly what it changes and how to undo it.',
      ],
      skills: ['Claude Code skills', 'Evaluation', 'Playwright', 'Prompt design'],
      polish: 3,
    },
  },
  {
    id: 'crew',
    date: '2026-12',
    title: 'crew',
    role: 'My own',
    summary: 'A Claude Code plugin and team dashboard for people who each build with Claude in one repo: who is on what, clashes caught before they happen, every Claude kept off main.',
    stack: ['Claude Code plugin', 'TypeScript', 'React', 'Cloudflare Workers', 'GitHub App'],
    image: crewOverview,
    alt: 'The crew dashboard Overview with sample data for a team called flight-finder: counts for Needs you, Due this week, Open pull requests and Free tasks, a Needs you list with a takeover request, a review and a clash, and team activity on the right.',
    host: 'crew dashboard · sample data',
    live: 'https://crew-dashboard.muburke07.workers.dev',
    repo: 'https://github.com/Musaburke/crew',
    hue: '#8fb8e8', // crew's blue accent
    // TODO(musa): a journey block only if crew changed how you work (learned, short, story in your own words).
  },
];

// Used when a screenshot is missing: swap `image` for this and keep a truthful `alt`.
export const missingShot = placeholder;

export const future = {
  hue: '#9fd09c', // the site's own accent
  date: 'Next',
  title: 'Security',
  text: 'Google Cybersecurity Certificate done in Nov 2026. Now working through TryHackMe, with the aim of a career in cyber security.',
};
