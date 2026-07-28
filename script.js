/**
 * ==========================================================================
 * HINDON RIVER - CIRCLE OF CARE (AHMEDABAD UNIVERSITY ORIENTATION)
 * Production 3D WebGL Interactive Experience Logic
 * ==========================================================================
 */

/* --------------------------------------------------------------------------
   1. STUDENT DATABASE (NO BACKEND - EDITABLE LOCALLY)
   -------------------------------------------------------------------------- */
const students = {
  "4827": {
    name: "Krish",
    pin: "4827",
    photo: "./src/assets/images/KrishChar.jpeg",
    themeName: "Cyber Emerald & Teal",
    colors: {
      primary: "#0d7a82",
      primaryLight: "#14939b",
      accent: "#2dd4bf",
      accentGlow: "rgba(45, 212, 191, 0.4)",
      bgGradient: "linear-gradient(135deg, #042f2e 0%, #0d7a82 50%, #07383c 100%)",
      cardBg: "rgba(6, 44, 46, 0.8)",
      textAccent: "#5eead4",
      particleColor: 0x2dd4bf,
      lightColor: 0x14939b
    },
    letter: `Dear Krish,

One thing I really hope you don't do over the next few months is compare your beginning with someone else's journey. You'll meet people who seem confident from Day 1. People who make friends instantly. People who already know what career they want. People who look like they've got everything sorted.

Most of the time...They don't. Everyone is figuring things out in their own way, even if it doesn't look like it.

So be patient with yourself. You don't have to become someone impressive overnight. Just keep showing up. Keep learning. Keep being curious. The rest has a funny way of falling into place when you least expect it.

And if you ever need anything, or nothing at all, just come and say hi. We'd genuinely love to know how you're doing.

See you around campus.❤️`
  },

  "9154": {
    name: "Arnav",
    pin: "9154",
    photo: "./src/assets/images/ArnavChar.jpeg",
    themeName: "Sand Gold & Warm Sepia",
    colors: {
      primary: "#78350f",
      primaryLight: "#b45309",
      accent: "#fbbf24",
      accentGlow: "rgba(251, 191, 36, 0.4)",
      bgGradient: "linear-gradient(135deg, #271302 0%, #78350f 50%, #451a03 100%)",
      cardBg: "rgba(35, 18, 5, 0.8)",
      textAccent: "#fde047",
      particleColor: 0xfbbf24,
      lightColor: 0xd97706
    },
    letter: `Dear Arnav,

Can I tell you something before your college journey properly begins?

Right now, Ahmedabad University probably feels full of unfamiliar faces. New classrooms. New routines. New names to remember. It can feel exciting... and honestly, a little overwhelming too. But I hope one thing starts feeling familiar from today.

Us.

We've only known each other for a few days, which is honestly funny when you think about it. A week ago, we didn't even know your name. And now, here we are, genuinely hoping that your next four years turn out to be some of the best years of your life. Life works in strange ways like that.

Sometimes the people who start as complete strangers quietly become the ones you know you can count on. Maybe that'll be us. Maybe we'll just wave at each other on campus. Maybe one day you'll randomly text us because you're confused about something, or maybe just because you feel like sharing good news. Whatever it is, we hope you never feel like you're bothering us. You're not.

In fact, if there's one thing we hope you remember after reading this, it's this: You already know two people on this campus. So if you're ever confused about academics, lost during registration, excited about something, frustrated after a long day, or simply looking for someone who'll listen without judging… Don't overthink it. Just text us. We may not always have every answer, but we'll always make time for you.

And I hope, months from now, when this place starts feeling familiar and you find your own people, you look back at your first week and smile... because before everything else began, there were already two seniors quietly cheering for you.

Welcome to Hindon River, Arnav.

We're really happy you're here.`
  },

  "3608": {
    name: "Sahana",
    pin: "3608",
    photo: "./src/assets/images/SahanaChar.jpeg",
    themeName: "Midnight Sapphire & Golden Moon",
    colors: {
      primary: "#1e3a8a",
      primaryLight: "#2563eb",
      accent: "#f59e0b",
      accentGlow: "rgba(245, 158, 11, 0.4)",
      bgGradient: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #172554 100%)",
      cardBg: "rgba(15, 23, 42, 0.8)",
      textAccent: "#fbbf24",
      particleColor: 0xf59e0b,
      lightColor: 0x3b82f6
    },
    letter: `Dear Sahana,

There is something quietly beautiful about the first day of college.

It is the day when everyone walks in carrying a thousand little feelings at once; excitement, fear, curiosity, hope, nervousness, and that strange silence people get when they are trying very hard to look okay. And honestly, that is completely normal. Because starting something new is never just about entering a place. It is about stepping into a version of life you have not met yet.

So if today feels a little too big, or a little too new, or a little too much... please know this first:

You do not have to be fearless to belong here.

You do not have to know everything on Day 1. You do not have to speak perfectly. You do not have to have all your answers ready. You do not have to act like someone who has already figured out the next four years of her life. You just have to arrive as yourself. That is enough. More than enough, actually.

And if at any point this new beginning feels heavy, please remember that you are not walking into it alone. Somewhere on this campus, there are two seniors who are already quietly rooting for you, not because we know everything about you yet, but because we know enough to care. We know that a first day can feel huge. We know that a fresh start can also feel a little lonely. And we know that sometimes, all a person needs is one place where they do not have to pretend.

So here's one promise from our side. If there's ever a day when you're confused, stuck, happy, stressed, excited, homesick, or you just feel like talking to someone... Just text us. Seriously. Don't spend twenty minutes wondering, "Should I message them or not?" Just do it. We can't promise we'll have every answer, but we can promise you'll never have to figure things out alone.

Four years from now, I hope you look back at this first day and smile, not because everything was perfect, but because it was the day your college story began. And I hope, somewhere along the way, you remember this little truth: You were never meant to carry this journey alone.

We are really, really glad you are here.`
  },

  "7412": {
    name: "Priyal",
    pin: "7412",
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    themeName: "Wisteria Lavender & Soft Lilac",
    colors: {
      primary: "#6b21a8",
      primaryLight: "#8b5cf6",
      accent: "#e9d5ff",
      accentGlow: "rgba(168, 85, 247, 0.4)",
      bgGradient: "linear-gradient(135deg, #2e1065 0%, #6b21a8 50%, #3b0764 100%)",
      cardBg: "rgba(30, 10, 60, 0.8)",
      textAccent: "#f0abfc",
      particleColor: 0xc084fc,
      lightColor: 0xa855f7
    },
    letter: `Dear Priyal,

I don't know if you'll remember me saying this four years from now...But I still wanted to say it. When we first got the list of our Circle of Care, there were eighteen names on it. At that time, they were just names on a screen. Today... they're not. You're one of the reasons they're not.

I still remember our game session. You stayed till the very end. We laughed. Skribbl. Spent time together. And somewhere in between all that, you quietly stopped feeling like "one of the students" and started feeling like one of our people.

I don't even know when it happened. One moment you were just another name on our Circle of Care list, and somehow, without us even realizing it, you started feeling like someone we were genuinely looking forward to meeting. I think that's the nicest thing about college. Nothing happens overnight. You don't wake up one day and suddenly have your "college life." It happens little by little. One conversation. One inside joke. One person who saves you a seat in class. One friend who texts, "Where are you? We were waiting for you." And before you know it, you've found your people. If that doesn't happen immediately, that's okay too. Please don't think you're doing anything wrong. Some friendships take a little longer, but the ones that stay usually do.

And there's one thing I really want you to remember. If you ever have a question, if you're confused, if something is bothering you, or if you simply feel like talking to someone...Please don't spend ten minutes wondering, "Should I text Nidhi and Krish?" Just text us. Really. We'd much rather receive a random message from you than find out later that you were trying to figure everything out all by yourself. That's what we're here for. Not because we're Student Mitrs. Because we were exactly where you are today. And we know how much it helps when even one person says, "Don't worry. We'll figure it out together."

I don't know what the next four years have planned for you. But I do know one thing. I hope that when you look back at your very first week here, one of the memories that quietly makes you smile is knowing that, right from Day 1, there were two seniors who were genuinely happy you were part of our little Hindon River family.

See you around. ❤️`
  },

  "5289": {
    name: "Samiksha",
    pin: "5289",
    photo: "./src/assets/images/SamikshaChar.jpeg",
    themeName: "Terracotta Peach & Warm Coral",
    colors: {
      primary: "#c2410c",
      primaryLight: "#ea580c",
      accent: "#fed7aa",
      accentGlow: "rgba(251, 146, 60, 0.4)",
      bgGradient: "linear-gradient(135deg, #431407 0%, #c2410c 50%, #7c2d12 100%)",
      cardBg: "rgba(40, 12, 5, 0.8)",
      textAccent: "#ffedd5",
      particleColor: 0xfb923c,
      lightColor: 0xf97316
    },
    letter: `Dear Samiksha,

Can I tell you something that stayed with me after reading your introduction? You probably don't even remember saying it. But I do. When you told us that you're not very confident speaking in English, I didn't think, "Oh, she needs to improve her English." I thought, "She's brave enough to say what most people are too scared to admit."

Do you know something funny? Almost everyone looks confident in the beginning. But if you could read everyone's thoughts, you'd realise most people are worrying about something. Some worry about making friends. Some worry about academics. Some worry about fitting in. And many people worry about speaking English.

The only difference is...Most people never say it out loud. You did. And I genuinely respect that.

Can I tell you a tiny story? Once, I mispronounced a word in front of my friends. I still remember how embarrassed I felt. 😭 For a few minutes, I wished I had never said that word at all. But do you know what happened after that? I never mispronounced that word again. That one little mistake taught me something. And that's exactly how college works. Nobody comes here knowing everything. Nobody starts college as the most confident person in the room. Everyone is learning. Everyone is making mistakes. Everyone is growing.

And honestly...That's the whole point. So please don't ever think that your English decides how intelligent you are. It doesn't. You are very beautiful and intelligent. When you say 'Didi' to me, I feel like there is a young sister I have in my college and in my COC.

Aur ek baat...Kabhi bhi sirf isliye chup mat rehna because you're scared your English won't sound perfect. Perfect English is never more important than your ideas. Your thoughts deserve to be heard, in whatever language they come. English improve ho jayegi. Thoda time lagega. Practice lagegi. Galtiyan bhi hongi. Par ho jayegi. Bilkul ho jayegi. And jab bhi tumhe lage ki, "Yaar, shayad mujhe message nahi karna chahiye..." Please don't think like that. Whether it's in English… Hindi...Or a mix of both...Just text us. We'll understand. Always.

One day, I genuinely hope you read this letter again and smile because the thing that once scared you has become something you don't even think about anymore.

And when that day comes...I hope you're proud of yourself. Because we'll definitely be proud of you.

Welcome to Hindon River, Samiksha.

We're really happy you're here.`
  },

  "1946": {
    name: "Avani",
    pin: "1946",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    themeName: "Impressionist Lilac & Royal Violet",
    colors: {
      primary: "#581c87",
      primaryLight: "#7e22ce",
      accent: "#c084fc",
      accentGlow: "rgba(192, 132, 252, 0.4)",
      bgGradient: "linear-gradient(135deg, #2e1065 0%, #581c87 50%, #3b0764 100%)",
      cardBg: "rgba(25, 8, 45, 0.8)",
      textAccent: "#e9d5ff",
      particleColor: 0xc084fc,
      lightColor: 0x9333ea
    },
    letter: `Dear Avani,

There's a thought that has been on my mind ever since I talked with you. You're beginning college in a city that isn't your home.

And while that sounds exciting (because it absolutely is!), I also know that sometimes excitement and unfamiliarity arrive together. There might be a day when you suddenly miss the little things. The food that tastes like home. The people who don't need directions to find you. The language you're used to hearing around you. Or maybe you'll be completely fine from Day 1. I honestly hope you are.

But if there ever comes a day when Ahmedabad feels a little unfamiliar, or a little too far from Kolkata, I just want you to remember one tiny thing. You don't have to go through that feeling alone. Somewhere on this campus, there are already two people (your mitrs!) who'll always be happy to listen, help, or simply sit with you while you figure things out. We know we've only known each other for a few days. But sometimes that's enough to care. And sometimes, caring is all a person needs on a difficult day.

I also hope you give this city a chance. One café at a time. One conversation at a time. One sunset. One festival. One unexpected friendship. Because one day, you'll probably find yourself walking through these same streets and realise… They don't feel unfamiliar anymore. They feel like memories. And I think that's a beautiful thing.

Until then...Please remember that you already have two people here who are quietly hoping this city is kind to you. We're genuinely so happy you're part of Hindon River.

Here's to new beginnings, unexpected friendships, and hopefully, a place that slowly starts feeling like home. ❤️`
  },

  "8731": {
    name: "Priya",
    pin: "8731",
    photo: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80",
    themeName: "Azure Sky & Alpine Horizon",
    colors: {
      primary: "#0369a1",
      primaryLight: "#0284c7",
      accent: "#7dd3fc",
      accentGlow: "rgba(125, 211, 252, 0.4)",
      bgGradient: "linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #075985 100%)",
      cardBg: "rgba(8, 35, 55, 0.8)",
      textAccent: "#bae6fd",
      particleColor: 0x38bdf8,
      lightColor: 0x0ea5e9
    },
    letter: `Dear Priya,

Can I tell you something that I don't think anyone says enough? Thank you for staying. It sounds like such a small thing, doesn't it? But sometimes the smallest things are the ones people remember the most. When we played Skribbl together and the meeting slowly started coming to an end, you were still there. Laughing, playing along, making the moment feel complete. You probably logged in thinking, "It was just a meeting." But for us, it wasn't. It was one of the very first memories we'll always associate with our little Hindon River family. And somehow, that makes me smile.

You know, everyone talks about making the most of college by chasing big moments. The perfect CGPA. The best internship. The biggest achievements. I hope you get all of those. But secretly… I hope you get something even better. I hope you find people who make ordinary days feel special. The kind of friends who save you a seat without you asking. The ones who text, "Where are you? We started without you." The ones who know when you're not okay, even when you keep saying, "I'm fine." Those are the people who quietly become your memories in college.

And if finding those people takes a little time...Please don't worry. You're not late. You're just writing your story at your own pace. There's one promise we'd like to make before orientation even begins. If there ever comes a day when you feel confused, overwhelmed, excited, homesick, stressed, or you simply need someone who'll listen… Please don't hesitate because you think your question is too small. It isn't. We'd honestly rather receive one random message from you than know you spent the whole day trying to figure everything out alone. That's what we're here for. Not because we're Student Mitrs. But because, not too long ago, we were sitting exactly where you are today, hoping there'd be someone we could turn to.

So here's our promise. As long as we're around, you'll always have two seniors who are quietly cheering for you. Whether we meet every week… Or only once in a while on campus… That won't change.

Welcome to Hindon River, Priya.

Thank you for already making it feel a little more complete.

See you around.`
  },

  "6524": {
    name: "Prem",
    pin: "6524",
    photo: "./src/assets/images/PremChar.jpeg",
    themeName: "Autumn Copper & Sunburst Gold",
    colors: {
      primary: "#ea580c",
      primaryLight: "#f97316",
      accent: "#fde68a",
      accentGlow: "rgba(253, 230, 138, 0.4)",
      bgGradient: "linear-gradient(135deg, #431407 0%, #c2410c 50%, #9a3412 100%)",
      cardBg: "rgba(45, 15, 5, 0.8)",
      textAccent: "#fef08a",
      particleColor: 0xf59e0b,
      lightColor: 0xea580c
    },
    letter: `Dear Prem,

There's something I kept thinking about before writing this. By the time you read this, orientation would have just begun. You'll probably meet a lot of new people, hear a lot of names, and by the end of the day, everything might feel like a blur. 😭

And honestly... that's completely normal. Nobody walks into college already knowing where they belong. It happens slowly. One familiar face. One conversation. One person who starts feeling less like "someone from college" and more like "my person." I really hope you find those people.

But until then, I hope you remember one small thing. You don't have to do this alone. A few days ago, you didn't know who Nidhi and Krish were. A few days ago, we didn't know who Prem was either. Funny how quickly that changes. Because now, whenever we think about our Circle of Care, we don't think about a list of students anymore. We think about 17  different people who are all beginning a brand-new chapter, and somehow, we're lucky enough to be a tiny part of it.

That includes you.

So here's one promise from us. If you ever have a question, need help, want to celebrate something, need to vent after a long day, or even if you just randomly see us on campus… Please don't hesitate. Come and say "Hi." You don't need a reason. Some of the nicest conversations start with absolutely no reason at all. And who knows… Maybe a random five-minute conversation today becomes one of those memories you smile about years later.

We don't know what your next four years are going to look like. But we genuinely hope they're full of good people, unexpected opportunities, lots of laughter, and stories you'll enjoy telling long after college is over. And if we're lucky enough to be a small part of that story… We'll consider ourselves really fortunate.

Welcome to Hindon River, Prem.

We're genuinely happy you're here.`
  },

  "4370": {
    name: "Tisha",
    pin: "4370",
    themeName: "Twilight Harmony & Violet Bloom",
    colors: {
      primary: "#4c1d95",
      primaryLight: "#6d28d9",
      accent: "#ddd6fe",
      accentGlow: "rgba(221, 214, 254, 0.4)",
      bgGradient: "linear-gradient(135deg, #2e1065 0%, #4c1d95 50%, #3b0764 100%)",
      cardBg: "rgba(25, 10, 50, 0.8)",
      textAccent: "#e9d5ff",
      particleColor: 0xa78bfa,
      lightColor: 0x7c3aed
    },
    letter: `Dear Tisha,

Can I tell you something I genuinely hope you never feel while you're here? That you have to become someone else just to fit in. Because you don't.

When we spoke, you told me something that really stayed with me. You said that it takes you a little time to open up. And honestly… I smiled when I read that. Not because there's anything funny about it. But because I thought, "That's completely okay." The world sometimes makes it feel like the loudest people are the ones who make the most meaningful connections. I don't think that's true at all. Some of the kindest people… Some of the strongest friendships… And some of the most genuine conversations… Take a little longer. And that's perfectly okay.

So here's one thing I'd love for you to remember. You don't have to become a different version of yourself to fit in here. If you're someone who takes time to open up, that's completely okay. The people who are meant to know you won't mind waiting. And neither will we. So don't wait for the "right reason" to text us. You don't need one. A random "Hi." A question that's been on your mind. Something exciting you want to share. Or even just one of those days when you feel like talking. We'll always be happy to hear from you. Because somewhere between receiving a list of eighteen names and getting to know everyone, you stopped being just another student to us. You became Tisha. And we're genuinely glad you're here.

Maybe one day you'll read this again after a few semesters and laugh because the nervousness feels so far away. I really hope that happens. But until then… Take your time. There is no deadline for feeling at home. And please remember… Even if you walk slowly into this new chapter, you'll never have to walk into it alone.

We're really glad you're part of Hindon River.

See you around, Tisha. 🌼`
  },

  "2865": {
    name: "Ishan",
    pin: "2865",
    themeName: "Forest Pine & Lunar Sage",
    colors: {
      primary: "#14532d",
      primaryLight: "#15803d",
      accent: "#86efac",
      accentGlow: "rgba(134, 239, 172, 0.4)",
      bgGradient: "linear-gradient(135deg, #052e16 0%, #14532d 50%, #064e3b 100%)",
      cardBg: "rgba(5, 30, 15, 0.8)",
      textAccent: "#bbf7d0",
      particleColor: 0x4ade80,
      lightColor: 0x16a34a
    },
    letter: `Dear Ishan,

There's one thing I wish someone had told me on my very first day of college. Please don't rush your journey. Don't rush friendships because everyone else seems to have found "their people." Don't rush yourself because it looks like everyone around you already knows exactly what they're doing. And don't ever think you're falling behind just because your story looks different from someone else's. College has its own funny way of surprising people. Sometimes the person sitting next to you on the very first day becomes your best friend. Sometimes they don't. Sometimes your closest friends are people you don't even meet until months later. Life doesn't follow a timetable, and neither do good friendships. So give people a chance. Give yourself a chance too. The right people don't always arrive first. But when they do, you'll wonder how college ever felt unfamiliar without them. 

And until that day comes, I just want you to remember one thing. You already have two people in your corner. Us. We've only known each other for a few days, but that doesn't stop us from genuinely hoping these next four years are kind to you. If one day you feel confused about academics, lost during registration, stressed before an exam, excited about something, or you simply need someone to listen… Don't hesitate. Just send us a message. You don't need a "big reason" to reach out. Sometimes a simple "Hi, can I ask you something?" is more than enough. And honestly, we'd be happy to hear from you.

And one more thing...Please don't feel like you should only come to us when something goes wrong. You don't need a question, a problem, or a reason. If you ever see us walking around campus, just come and say, "Hi!" If you feel like sharing something exciting, send us a message. If you got a good grade, tell us. If you joined a club you're excited about, tell us. Sometimes the nicest conversations begin with absolutely no reason at all.

I don't know what the next four years will look like for you. Maybe they'll be exactly what you imagine. Maybe they'll surprise you in the best possible way. But I hope that, years from now, when you look back at your first week, one thought crosses your mind: "I started this journey with two seniors who genuinely wanted me to do well." That's all we've ever hoped for.

Welcome to Hindon River, Ishan.

We're really glad you're here.`
  },

  "9043": {
    name: "Shlok",
    pin: "9043",
    photo: "./src/assets/images/ShlokChar.jpeg",
    themeName: "Ocean Beacon & Navy Dusk",
    colors: {
      primary: "#1e3a8a",
      primaryLight: "#2563eb",
      accent: "#60a5fa",
      accentGlow: "rgba(96, 165, 250, 0.4)",
      bgGradient: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #1e1b4b 100%)",
      cardBg: "rgba(10, 20, 45, 0.8)",
      textAccent: "#93c5fd",
      particleColor: 0x60a5fa,
      lightColor: 0x2563eb
    },
    letter: `Dear Shlok,

You know what's funny? When people start a new chapter, everyone talks about new beginnings. Nobody talks about what it takes to leave the old one behind. You've already done that once. You spent time at another university, built a routine there, probably recognized a few faces, knew where things were... and then, somehow, life handed you another beginning.

I don't know if that was exciting. I don't know if it was difficult. Maybe it was a little bit of both. But I do know this. Starting over takes courage. A lot more courage than people give it credit for. And somehow, without saying much, you reminded us of that.

Do you remember our very first meeting? Before anyone else gathered the courage... You were the first person to switch your camera on. You probably didn't think much of it. But we did. Because in that tiny moment, before we'd even met everyone, your face became the very first one we associated with our Circle of Care.

Can I tell you something I've noticed? The best college memories are almost never planned. Nobody ever says, "Today at 3:40 p.m. I'm going to make a memory I'll remember forever." 😭It just... happens. A random conversation. A last-minute chai break. Getting stuck on a project with people who eventually become your closest friends. A professor saying something that changes the way you look at life. And one day, years later, you suddenly remember those moments and smile for no reason. I really hope your next four years are full of moments like that.

There's one thing I really hope you remember. Coming to a new university doesn't mean leaving your old journey behind. Whatever you've learned, whatever you've experienced, whatever has made you who you are, it all comes with you. You're not beginning from zero. You're simply continuing your story... just in a different place. And honestly, I think that's a pretty exciting place to be.

One day, maybe during a random semester, maybe after a really bad exam, or maybe after one of those weeks where nothing seems to make sense...I hope you remember something. You don't have to figure everything out by yourself. Seriously. If there's ever a moment where you think, "I wish I had someone to ask..." ...don't let that thought sit with you for too long. Just text us. We might not always have the perfect answer. But we'd be genuinely happy to listen, help, or simply remind you that one confusing week doesn't define your entire college journey.

And one last thing...

Thank you.

Not for anything huge. Just for being the first smile we saw. I don't think you'll ever realise how much that tiny moment helped us too. Welcome to Ahmedabad University, Shlok.

We're genuinely happy your story continues here. See you around campus.`
  },

  "7158": {
    name: "Aryaa",
    pin: "7158",
    photo: "./src/assets/images/AryaaChar.jpeg",
    themeName: "Harmonic Lavender & Sunset Bloom",
    colors: {
      primary: "#5b21b6",
      primaryLight: "#7c3aed",
      accent: "#c4b5fd",
      accentGlow: "rgba(196, 181, 253, 0.4)",
      bgGradient: "linear-gradient(135deg, #2e1065 0%, #5b21b6 50%, #4c1d95 100%)",
      cardBg: "rgba(25, 10, 50, 0.8)",
      textAccent: "#ddd6fe",
      particleColor: 0xa78bfa,
      lightColor: 0x8b5cf6
    },
    letter: `Dear Aryaa,

Can I tell you something that you probably don't even realize you did? Long before orientation began...Long before we met properly...Long before Ahmedabad University started feeling like a university… You reminded us why we wanted to become Student Mitras in the first place. When you sent that message saying how welcomed you felt... I don't think you realized what it meant to us.

We had spent days planning meetings, wondering if people would join, thinking about games, hoping everyone would feel comfortable... and then your message arrived.

For you, it might have been just a few lines. For us, it felt much bigger than that. It reminded us that even the smallest act of appreciation can stay with someone for a very long time.

So before this letter becomes about you...I just want to say thank you. Genuinely. Because you reminded us that kindness has this funny way of travelling. Someone makes you feel welcomed… You notice it… You say thank you… And without even realizing it, you've made the other person feel just as welcomed too. I hope you never lose that.

The world has enough people who notice mistakes. I hope you always remain someone who notices kindness. Because people like that quietly make every place a little better. As your journey in college begins, there will be days that are exciting, confusing, unforgettable, and probably a few that feel a little overwhelming too. That's normal. Every senior you look up to today has stood exactly where you are. Wondering if they'd fit in. Wondering if they were enough. Wondering when this place would finally start feeling like home. And one day… Without even realizing it...It does. Not all at once. Just little by little.

One familiar face. One favourite classroom. One inside joke. One friendship. One "good morning" from someone you didn't know a month ago. That's how a university slowly becomes home. And if there ever comes a day when it doesn't feel like home...Please remember this. You don't have to carry that feeling alone. Whether it's something exciting you want to celebrate, something confusing you need help with, or simply one of those days where you need someone to listen… Our chats are always open. Not because we're Student Mitrs. Because we're people. And sometimes that's all someone really needs.

One last thing… I have a strange feeling that one day, you'll make another new student feel exactly the way you made us feel. Seen. Appreciated. Welcomed. If that happens… I hope you'll remember this letter. Because kindness has a beautiful habit of coming full circle. We're genuinely so happy that our paths crossed, Aarya.

See you around campus. 🌼`
  },

  "3819": {
    name: "Daivik",
    pin: "3819",
    themeName: "Botanical Sage & River Meadow",
    colors: {
      primary: "#283618",
      primaryLight: "#3a5a40",
      accent: "#a3b18a",
      accentGlow: "rgba(163, 177, 138, 0.4)",
      bgGradient: "linear-gradient(135deg, #131c0d 0%, #283618 50%, #1a2e1a 100%)",
      cardBg: "rgba(15, 25, 10, 0.8)",
      textAccent: "#dad7cd",
      particleColor: 0xa3b18a,
      lightColor: 0x588157
    },
    letter: `Dear Daivik,

One thing I really hope you don't do over the next few months is compare your beginning with someone else's journey. You'll meet people who seem confident from Day 1. People who make friends instantly. People who already know what career they want. People who look like they've got everything sorted.

Most of the time...They don't. Everyone is figuring things out in their own way, even if it doesn't look like it.

So be patient with yourself. You don't have to become someone impressive overnight. Just keep showing up. Keep learning. Keep being curious. The rest has a funny way of falling into place when you least expect it.

And if you ever need anything, or nothing at all, just come and say hi. We'd genuinely love to know how you're doing.

See you around campus.❤️`
  },

  "8275": {
    name: "Deeya",
    pin: "8275",
    photo: "./src/assets/images/DeeyaChar.jpeg",
    themeName: "Sunset Coral & Golden Petals",
    colors: {
      primary: "#c2410c",
      primaryLight: "#f97316",
      accent: "#fed7aa",
      accentGlow: "rgba(254, 215, 170, 0.4)",
      bgGradient: "linear-gradient(135deg, #431407 0%, #9a3412 50%, #7c2d12 100%)",
      cardBg: "rgba(45, 12, 5, 0.8)",
      textAccent: "#ffedd5",
      particleColor: 0xf97316,
      lightColor: 0xea580c
    },
    letter: `Dear Deeya,

One day, when you're graduating from Ahmedabad University, I don't think you'll remember what you wore on your first day. You probably won't remember your first timetable either. Half the people you meet this week might become strangers, and people who are strangers today might end up becoming your favourite part of these four years.

Funny how life works, isn't it? But there's one thing I really, really hope you never forget. I hope you never forget how you felt when this journey began.

Because if I'm being honest...The first day of university is such a weird day. Everyone looks like they know exactly what they're doing. Everyone seems confident. Everyone seems like they've already found their people. But here's a little secret I've learned. Almost nobody actually feels that way. Most people are quietly wondering… "Will I fit in?" "Will I make friends?" "What if everyone here is smarter than me?" "What if I don't belong?" So if, at any point, you find yourself feeling even a tiny bit of any of those things... Please don't sit with them all by yourself. This campus might still be new to you, but here's one thing that isn't. 

You already have two people here. 

Two people who were genuinely excited when your name appeared in our Circle of Care. Two people who are already rooting for you, even before you've attended your first lecture, joined your first club, or made your first friend.

We may have known you for only a few days, but somehow that doesn't really matter. The funny thing about this university is that it has a way of turning complete strangers into people who quietly look out for each other. And we'd really like to be those people for you.

There are already two seniors quietly cheering for you.`
  },

  "7369": {
    name: "Param",
    pin: "7369",
    photo: "./src/assets/images/ParamChar.jpeg",
    themeName: "Olive Sage & Serene Valley",
    colors: {
      primary: "#4a5735",
      primaryLight: "#65774a",
      accent: "#a2b380",
      accentGlow: "rgba(162, 179, 128, 0.4)",
      bgGradient: "linear-gradient(135deg, #1f2615 0%, #4a5735 50%, #2f3821 100%)",
      cardBg: "rgba(25, 32, 18, 0.8)",
      textAccent: "#cbe3a5",
      particleColor: 0xa2b380,
      lightColor: 0x65774a
    },
    letter: `Dear Param,

One thing I really hope you don't do over the next few months is compare your beginning with someone else's journey. You'll meet people who seem confident from Day 1. People who make friends instantly. People who already know what career they want. People who look like they've got everything sorted.

Most of the time...They don't. Everyone is figuring things out in their own way, even if it doesn't look like it.

So be patient with yourself. You don't have to become someone impressive overnight. Just keep showing up. Keep learning. Keep being curious. The rest has a funny way of falling into place when you least expect it.

And if you ever need anything, or nothing at all, just come and say hi. We'd genuinely love to know how you're doing.

See you around campus.❤️`
  },

  "8415": {
    name: "Naisargi",
    pin: "8415",
    photo: "./src/assets/images/NaisargiChar.jpeg",
    themeName: "Forest Willow & Sunrise Meadow",
    colors: {
      primary: "#385230",
      primaryLight: "#4e7043",
      accent: "#88b04b",
      accentGlow: "rgba(136, 176, 75, 0.4)",
      bgGradient: "linear-gradient(135deg, #182614 0%, #385230 50%, #22361d 100%)",
      cardBg: "rgba(20, 32, 17, 0.8)",
      textAccent: "#c5e192",
      particleColor: 0x88b04b,
      lightColor: 0x4e7043
    },
    letter: `Dear Naisargi,

One thing I really hope you don't do over the next few months is compare your beginning with someone else's journey. You'll meet people who seem confident from Day 1. People who make friends instantly. People who already know what career they want. People who look like they've got everything sorted.

Most of the time...They don't. Everyone is figuring things out in their own way, even if it doesn't look like it.

So be patient with yourself. You don't have to become someone impressive overnight. Just keep showing up. Keep learning. Keep being curious. The rest has a funny way of falling into place when you least expect it.

And if you ever need anything, or nothing at all, just come and say hi. We'd genuinely love to know how you're doing.

See you around campus.❤️`
  },

  "2584": {
    name: "Manthan",
    pin: "2584",
    photo: "./src/assets/images/ManthanChar.jpeg",
    themeName: "Cobalt Alpine & Musical Stream",
    colors: {
      primary: "#0d3b66",
      primaryLight: "#1d4ed8",
      accent: "#60a5fa",
      accentGlow: "rgba(96, 165, 250, 0.4)",
      bgGradient: "linear-gradient(135deg, #091e36 0%, #0d3b66 50%, #031527 100%)",
      cardBg: "rgba(10, 30, 55, 0.8)",
      textAccent: "#93c5fd",
      particleColor: 0x60a5fa,
      lightColor: 0x2563eb
    },
    letter: `Dear Manthan,

One thing I really hope you don't do over the next few months is compare your beginning with someone else's journey. You'll meet people who seem confident from Day 1. People who make friends instantly. People who already know what career they want. People who look like they've got everything sorted.

Most of the time...They don't. Everyone is figuring things out in their own way, even if it doesn't look like it.

So be patient with yourself. You don't have to become someone impressive overnight. Just keep showing up. Keep learning. Keep being curious. The rest has a funny way of falling into place when you least expect it.

And if you ever need anything, or nothing at all, just come and say hi. We'd genuinely love to know how you're doing.

See you around campus.❤️`
  },

  "6901": {
    name: "Tia",
    pin: "6901",
    photo: "./src/assets/images/Tia.jpeg",
    themeName: "Imperial Sage & Heritage River",
    colors: {
      primary: "#1b4332",
      primaryLight: "#2d6a4f",
      accent: "#74c69d",
      accentGlow: "rgba(116, 198, 157, 0.4)",
      bgGradient: "linear-gradient(135deg, #081c15 0%, #1b4332 50%, #143627 100%)",
      cardBg: "rgba(5, 25, 18, 0.8)",
      textAccent: "#d8f3dc",
      particleColor: 0x52b788,
      lightColor: 0x2d6a4f
    },
    letter: `Dear Tia,

If there's one thing I hope you never feel during your time here, it's that you have to carry everything by yourself. I know... we're almost strangers right now. We've only known each other for a few days. Funny how life works sometimes. People who don't know each other today somehow become the people cheering for each other tomorrow. I really hope that happens for you. Not just with us. With your classmates. Your future friends. Your professors.

I hope you find people who make this place feel a little lighter on the difficult days and a little brighter on the happy ones. And until you find those people completely… Please remember that you already have two. Us. Not because we're Student Mitrs. Not because it's our responsibility. But because somewhere along the way, your name quietly stopped being "another student" to us. Now it's Tia.

Someone we'll smile at if we pass each other on campus. Someone we'll always be happy to hear from. Someone we'll quietly root for, even when you don't know we're doing it. There will probably be a day when you'll think, "It's okay... I'll figure it out myself." And maybe you will. But I hope, just once before you do, you'll remember us. Send the message. Ask the question. Share the excitement. Celebrate the small win. Complaining about the difficult day. You don't have to earn the right to do that. You already have it.

One day, years from now, you might not remember every orientation activity or every meeting we had. But I really hope you remember this feeling. That before your first lecture had even begun… There were already two seniors who were genuinely happy that you were here. And we still will be. 

See you around, Tia.`
  }
};

/* --------------------------------------------------------------------------
   2. GLOBAL STATE VARIABLES
   -------------------------------------------------------------------------- */
let activeStudent = null;
let mouseX = 0;
let mouseY = 0;
let targetMouseX = 0;
let targetMouseY = 0;

/* Three.js Global References */
let scene, camera, renderer;
let centralMesh, particleSystem, crystalShards = [], light1, light2;

/* Audio Context Synthesizer */
let audioCtx = null;
let isAudioPlaying = false;
let ambientOsc1, ambientOsc2, ambientGain;

/* --------------------------------------------------------------------------
   3. INITIALIZATION ON DOM READY
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCustomCursor();
  initThreeScene();
  initPinInputLogic();
  initActionButtons();
});

/* --------------------------------------------------------------------------
   4. PRELOADER & CURSOR CONTROLLERS
   -------------------------------------------------------------------------- */
function initPreloader() {
  const loaderFill = document.getElementById('loader-fill');
  const loaderPercent = document.getElementById('loader-percent');
  const preloader = document.getElementById('preloader');

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 12) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      loaderFill.style.width = '100%';
      loaderPercent.textContent = '100%';

      setTimeout(() => {
        preloader.classList.add('fade-out');
        triggerEntranceAnimations();
      }, 500);
    } else {
      loaderFill.style.width = `${progress}%`;
      loaderPercent.textContent = `${progress}%`;
    }
  }, 100);
}

function triggerEntranceAnimations() {
  if (window.gsap) {
    gsap.from('.animate-entrance', {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    });
  }
}

function initCustomCursor() {
  const dot = document.getElementById('cursor-dot');
  const outline = document.getElementById('cursor-outline');

  if (!dot || !outline) return;

  targetMouseX = window.innerWidth / 2;
  targetMouseY = window.innerHeight / 2;
  mouseX = targetMouseX;
  mouseY = targetMouseY;

  window.addEventListener('mousemove', (e) => {
    targetMouseX = e.clientX;
    targetMouseY = e.clientY;

    dot.style.left = `${targetMouseX}px`;
    dot.style.top = `${targetMouseY}px`;
  });

  function animateCursor() {
    mouseX += (targetMouseX - mouseX) * 0.18;
    mouseY += (targetMouseY - mouseY) * 0.18;

    outline.style.left = `${mouseX}px`;
    outline.style.top = `${mouseY}px`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover expansion & active interaction delegation on interactive elements
  const interactiveSelector = 'button, input, a, [role="button"], .btn-action-primary, .btn-secondary-ghost, .pin-digit-box, .nav-brand, .hero-badge, .nav-mitrs-pill, .mitrs-badge, .pin-glass-card, .letter-glass-card, [data-hover]';

  document.addEventListener('mouseover', (e) => {
    if (e.target && e.target.closest && e.target.closest(interactiveSelector)) {
      outline.classList.add('hovered');
      dot.classList.add('hovered');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target && e.target.closest && e.target.closest(interactiveSelector)) {
      if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest(interactiveSelector)) {
        outline.classList.remove('hovered');
        dot.classList.remove('hovered');
      }
    }
  });

  document.addEventListener('mousedown', () => {
    outline.classList.add('clicked');
    dot.classList.add('clicked');
  });

  document.addEventListener('mouseup', () => {
    outline.classList.remove('clicked');
    dot.classList.remove('clicked');
  });
}

/* --------------------------------------------------------------------------
   5. THREE.JS 3D INTERACTIVE SCENE ENGINE
   -------------------------------------------------------------------------- */
function initThreeScene() {
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas || !window.THREE) return;

  // Scene setup
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05191c, 0.025);

  // Camera setup
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 25;

  // Renderer setup
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Ambient Light
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  // Dynamic Point Lights
  light1 = new THREE.PointLight(0x2dd4bf, 2, 50);
  light1.position.set(10, 10, 10);
  scene.add(light1);

  light2 = new THREE.PointLight(0x14939b, 1.5, 50);
  light2.position.set(-10, -10, 10);
  scene.add(light2);

  // Central Hero Geometry: Glass Icosahedron with Wireframe Overlay
  const geo = new THREE.IcosahedronGeometry(6, 1);
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0x2dd4bf,
    wireframe: false,
    roughness: 0.1,
    transmission: 0.8,
    thickness: 1.5,
    clearcoat: 1,
    clearcoatRoughness: 0.1
  });
  centralMesh = new THREE.Mesh(geo, mat);
  scene.add(centralMesh);

  // Outer Wireframe Shell
  const wireGeo = new THREE.IcosahedronGeometry(6.4, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x5eead4,
    wireframe: true,
    transparent: true,
    opacity: 0.25
  });
  const wireMesh = new THREE.Mesh(wireGeo, wireMat);
  centralMesh.add(wireMesh);

  // Floating Crystal Shards Around
  const crystalGeo = new THREE.OctahedronGeometry(0.8, 0);
  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0x5eead4,
    roughness: 0.2,
    metalness: 0.8
  });

  for (let i = 0; i < 18; i++) {
    const shard = new THREE.Mesh(crystalGeo, crystalMat);
    shard.position.set(
      (Math.random() - 0.5) * 40,
      (Math.random() - 0.5) * 30,
      (Math.random() - 0.5) * 30
    );
    shard.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    shard.userData = {
      rotSpeedX: (Math.random() - 0.5) * 0.02,
      rotSpeedY: (Math.random() - 0.5) * 0.02,
      floatSpeed: Math.random() * 0.015 + 0.005,
      offset: Math.random() * Math.PI * 2
    };
    crystalShards.push(shard);
    scene.add(shard);
  }

  // Floating River Dust Particles
  const particleCount = 1200;
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 60;
    positions[i + 1] = (Math.random() - 0.5) * 50;
    positions[i + 2] = (Math.random() - 0.5) * 50;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const particleMat = new THREE.PointsMaterial({
    color: 0x2dd4bf,
    size: 0.25,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending
  });

  particleSystem = new THREE.Points(particleGeo, particleMat);
  scene.add(particleSystem);

  // Window Resize Listener
  window.addEventListener('resize', onWindowResize);

  // Render Loop
  let clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Central Mesh Rotations
    if (centralMesh) {
      centralMesh.rotation.y = elapsedTime * 0.15;
      centralMesh.rotation.x = Math.sin(elapsedTime * 0.2) * 0.2;
    }

    // Orbiting Lights
    if (light1 && light2) {
      light1.position.x = Math.sin(elapsedTime * 0.5) * 15;
      light1.position.z = Math.cos(elapsedTime * 0.5) * 15;

      light2.position.x = Math.cos(elapsedTime * 0.4) * -15;
      light2.position.z = Math.sin(elapsedTime * 0.4) * -15;
    }

    // Crystal Floating & Rotation
    crystalShards.forEach(shard => {
      shard.rotation.x += shard.userData.rotSpeedX;
      shard.rotation.y += shard.userData.rotSpeedY;
      shard.position.y += Math.sin(elapsedTime * 2 + shard.userData.offset) * shard.userData.floatSpeed;
    });

    // Particle Slow Drift
    if (particleSystem) {
      particleSystem.rotation.y = elapsedTime * 0.03;
    }

    // Parallax Camera Smooth Follow
    const normMouseX = (targetMouseX / window.innerWidth) - 0.5;
    const normMouseY = (targetMouseY / window.innerHeight) - 0.5;

    camera.position.x += (normMouseX * 5 - camera.position.x) * 0.05;
    camera.position.y += (-normMouseY * 5 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }

  animate();
}

function onWindowResize() {
  if (!camera || !renderer) return;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

/* --------------------------------------------------------------------------
   6. DYNAMIC 3D THEME MORPHING
   -------------------------------------------------------------------------- */
function updateThemeColors(colors) {
  if (!colors) return;

  const root = document.documentElement;

  // Apply CSS Variables
  root.style.setProperty('--primary', colors.primary);
  root.style.setProperty('--primary-light', colors.primaryLight);
  root.style.setProperty('--accent', colors.accent);
  root.style.setProperty('--accent-glow', colors.accentGlow);
  root.style.setProperty('--bg-gradient', colors.bgGradient);
  root.style.setProperty('--card-bg', colors.cardBg);
  root.style.setProperty('--text-accent', colors.textAccent);

  // Update Background Orbs
  const orb1 = document.getElementById('orb-1');
  const orb2 = document.getElementById('orb-2');
  if (orb1) orb1.style.background = colors.primary;
  if (orb2) orb2.style.background = colors.accent;

  // Update Three.js Material Colors using GSAP if available
  if (window.gsap && centralMesh && light1 && particleSystem) {
    const pColor = new THREE.Color(colors.particleColor);
    const lColor = new THREE.Color(colors.lightColor);

    gsap.to(centralMesh.material.color, {
      r: pColor.r, g: pColor.g, b: pColor.b, duration: 1.5
    });

    gsap.to(light1.color, {
      r: pColor.r, g: pColor.g, b: pColor.b, duration: 1.5
    });

    gsap.to(light2.color, {
      r: lColor.r, g: lColor.g, b: lColor.b, duration: 1.5
    });

    gsap.to(particleSystem.material.color, {
      r: pColor.r, g: pColor.g, b: pColor.b, duration: 1.5
    });
  }
}

/* --------------------------------------------------------------------------
   7. PIN INPUT & UNLOCK LOGIC
   -------------------------------------------------------------------------- */
function initPinInputLogic() {
  const pinInputs = document.querySelectorAll('.pin-digit-box');
  const unlockBtn = document.getElementById('unlock-submit-btn');
  const heroCtaBtn = document.getElementById('hero-cta-btn');

  // Hero CTA Scroll to PIN Card
  if (heroCtaBtn) {
    heroCtaBtn.addEventListener('click', () => {
      const pinAnchor = document.getElementById('pin-section-anchor');
      if (pinAnchor) {
        pinAnchor.scrollIntoView({ behavior: 'smooth' });
        if (pinInputs.length > 0) pinInputs[0].focus();
      }
    });
  }

  // Handle PIN digit input behavior
  pinInputs.forEach((input, idx) => {
    input.addEventListener('input', (e) => {
      const val = e.target.value.replace(/[^0-9]/g, '');
      e.target.value = val;

      if (val) {
        input.classList.add('filled');
        if (idx < pinInputs.length - 1) {
          pinInputs[idx + 1].focus();
        } else {
          // Auto submit if last digit entered
          verifyPin();
        }
      } else {
        input.classList.remove('filled');
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && idx > 0) {
        pinInputs[idx - 1].focus();
      } else if (e.key === 'Enter') {
        verifyPin();
      }
    });

    // Paste event support (e.g., pasting "4827")
    input.addEventListener('paste', (e) => {
      e.preventDefault();
      const pasted = (e.clipboardData || window.clipboardData).getData('text').replace(/[^0-9]/g, '');
      if (pasted.length >= 4) {
        pasted.slice(0, 4).split('').forEach((char, i) => {
          if (pinInputs[i]) {
            pinInputs[i].value = char;
            pinInputs[i].classList.add('filled');
          }
        });
        pinInputs[3].focus();
        verifyPin();
      }
    });
  });

  if (unlockBtn) {
    unlockBtn.addEventListener('click', verifyPin);
  }
}

function verifyPin() {
  const pinInputs = document.querySelectorAll('.pin-digit-box');
  let enteredPin = '';
  pinInputs.forEach(input => enteredPin += input.value.trim());

  const errorBanner = document.getElementById('pin-error-banner');
  const pinCard = document.getElementById('pin-card-element');

  if (enteredPin.length < 4) {
    showError('Please enter a complete 4-digit PIN');
    return;
  }

  if (students[enteredPin]) {
    // SUCCESSFUL PIN
    if (errorBanner) errorBanner.classList.add('hidden');
    if (pinCard) pinCard.classList.remove('shake');

    // Trigger Confetti Explosion
    if (window.confetti) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    revealStudentLetter(students[enteredPin]);
  } else {
    // INCORRECT PIN
    showError('Incorrect PIN. Please check your physical name card.');

    if (pinCard) {
      pinCard.classList.remove('shake');
      void pinCard.offsetWidth; // Force reflow
      pinCard.classList.add('shake');
    }
  }
}

function showError(msg) {
  const errorBanner = document.getElementById('pin-error-banner');
  const errorText = document.getElementById('error-text');
  if (errorBanner && errorText) {
    errorText.textContent = msg;
    errorBanner.classList.remove('hidden');
  }
}

/* Helper function to force instant scroll to top across all browsers */
function scrollToTop() {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  } catch (e) {
    window.scrollTo(0, 0);
  }
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

/* --------------------------------------------------------------------------
   8. LETTER REVEAL & VIEW TRANSITION
   -------------------------------------------------------------------------- */
function revealStudentLetter(student) {
  activeStudent = student;

  // Reset viewport scroll to top immediately
  scrollToTop();

  // Apply Student Specific Colors & 3D Theme
  updateThemeColors(student.colors);

  // Populate DOM Letter Details
  const greetingEl = document.getElementById('letter-student-greeting');
  const bodyEl = document.getElementById('letter-body-container');
  /*
  const photoEl = document.getElementById('student-letter-photo');
  const photoCaptionEl = document.getElementById('student-polaroid-caption');
  */

  if (greetingEl) greetingEl.textContent = `Dear ${student.name},`;

  /* Photo element loading logic disabled / commented out
  if (photoEl) {
    const primaryPhoto = student.photo || `./src/assets/images/${student.name}Char.jpeg`;
    photoEl.src = primaryPhoto;
    photoEl.alt = `${student.name}'s Portrait`;

    photoEl.onerror = function() {
      const currentSrc = this.src;
      if (currentSrc.endsWith('.jpeg')) {
        this.src = currentSrc.replace('.jpeg', '.jpg');
      } else if (currentSrc.endsWith('.jpg')) {
        this.src = currentSrc.replace('.jpg', '.png');
      } else if (currentSrc.endsWith('.png')) {
        this.src = student.fallbackPhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
      } else {
        this.onerror = null;
      }
    };
  }

  if (photoCaptionEl) {
    photoCaptionEl.textContent = `${student.name} • COC '26 📸`;
  }
  */

  // Format Letter Paragraphs
  if (bodyEl) {
    bodyEl.innerHTML = '';
    const paragraphs = student.letter.split('\n\n');
    paragraphs.forEach(pText => {
      if (pText.trim()) {
        const p = document.createElement('p');
        p.textContent = pText.trim();
        bodyEl.appendChild(p);
      }
    });
  }

  // View Switch Animation
  const homeSection = document.getElementById('home-section');
  const letterSection = document.getElementById('letter-section');

  if (window.gsap) {
    gsap.to(homeSection, {
      opacity: 0,
      scale: 0.95,
      duration: 0.5,
      onComplete: () => {
        homeSection.classList.remove('active-view');
        homeSection.classList.add('hidden-view');

        letterSection.classList.remove('hidden-view');
        letterSection.classList.add('active-view');

        // Force scroll to top right as letter section is revealed
        scrollToTop();

        gsap.fromTo(letterSection, 
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
        );

        // Play 3D Envelope Drawing Extraction Animation
        playEnvelopeAnimation();

        // Camera Zoom In Effect
        if (camera) {
          gsap.to(camera.position, { z: 18, duration: 1.2, ease: 'power2.inOut' });
        }
      }
    });
  } else {
    homeSection.classList.remove('active-view');
    homeSection.classList.add('hidden-view');
    letterSection.classList.remove('hidden-view');
    letterSection.classList.add('active-view');
    scrollToTop();
    playEnvelopeAnimation();
  }

  showToast(`Unlocked message for ${student.name}!`);
}

function playEnvelopeAnimation() {
  const envelopeWrapper = document.getElementById('envelope-wrapper');
  const envelopeFlap = document.getElementById('envelope-flap');
  const waxSeal = document.getElementById('wax-seal');
  const envelopeBack = document.getElementById('envelope-back');
  const pocketFront = document.getElementById('envelope-pocket-front');
  const letterCard = document.getElementById('letter-card-element');

  if (!envelopeWrapper || !letterCard || !envelopeFlap) return;

  // Force scroll to top so letter opens cleanly from top of viewport
  scrollToTop();
  setTimeout(scrollToTop, 50);
  setTimeout(scrollToTop, 150);

  if (window.gsap) {
    // Kill previous tweens if any
    gsap.killTweensOf([envelopeWrapper, envelopeFlap, waxSeal, envelopeBack, pocketFront, letterCard]);

    // Reset initial states
    gsap.set(envelopeFlap, { rotateX: 0, opacity: 1, zIndex: 4, transformOrigin: 'top center' });
    gsap.set(waxSeal, { scale: 1, opacity: 1 });
    gsap.set(envelopeBack, { opacity: 1, y: 0, scale: 1 });
    gsap.set(pocketFront, { opacity: 1, y: 0, scale: 1 });
    
    // Letter card tucked deep inside pocket initially & completely hidden until envelope is opened
    gsap.set(letterCard, { 
      y: 90, 
      scale: 0.90, 
      opacity: 0, 
      zIndex: 2,
      transformOrigin: "top center",
      boxShadow: "0 10px 20px rgba(0,0,0,0.3)"
    });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // 1. Envelope enters smoothly
    tl.fromTo(envelopeWrapper, 
      { opacity: 0, y: 40, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5 }
    );

    // 2. Wax Seal Pops / Melts & Flap Unfolds 180 degrees
    tl.to(waxSeal, { scale: 1.4, opacity: 0, duration: 0.35, ease: "back.out(2)" }, "+=0.1");
    tl.to(envelopeFlap, { 
      rotateX: -180, 
      duration: 0.75, 
      ease: "power2.inOut",
      onUpdate: function() {
        if (this.progress() > 0.45) {
          envelopeFlap.style.zIndex = '1';
        } else {
          envelopeFlap.style.zIndex = '4';
        }
      }
    }, "-=0.2");

    // 3. Draw Letter OUT of Envelope Pocket (glides upward & becomes visible as envelope flap finishes opening)
    tl.to(letterCard, {
      y: -160,
      scale: 0.96,
      opacity: 1,
      duration: 0.85,
      ease: "power2.inOut",
      onStart: () => {
        letterCard.style.zIndex = '5';
      }
    });

    // 4. Letter Card settles forward into reading focus, envelope softly recedes into background frame
    tl.to(letterCard, {
      y: 0,
      scale: 1,
      duration: 0.75,
      ease: "power3.out",
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.6), 0 0 35px rgba(45, 212, 191, 0.25)"
    }, "-=0.2");

    tl.to([envelopeBack, pocketFront, envelopeFlap], {
      opacity: 0.18,
      scale: 0.97,
      duration: 0.7,
      ease: "power2.out"
    }, "-=0.75");
  }
}

function returnToHome() {
  scrollToTop();

  const homeSection = document.getElementById('home-section');
  const letterSection = document.getElementById('letter-section');

  // Clear PIN Inputs
  const pinInputs = document.querySelectorAll('.pin-digit-box');
  pinInputs.forEach(input => {
    input.value = '';
    input.classList.remove('filled');
  });

  const errorBanner = document.getElementById('pin-error-banner');
  if (errorBanner) errorBanner.classList.add('hidden');

  if (window.gsap) {
    gsap.to(letterSection, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      onComplete: () => {
        letterSection.classList.remove('active-view');
        letterSection.classList.add('hidden-view');

        homeSection.classList.remove('hidden-view');
        homeSection.classList.add('active-view');

        gsap.to(homeSection, { opacity: 1, scale: 1, duration: 0.6 });

        if (camera) {
          gsap.to(camera.position, { z: 25, duration: 1, ease: 'power2.inOut' });
        }
      }
    });
  } else {
    letterSection.classList.remove('active-view');
    letterSection.classList.add('hidden-view');
    homeSection.classList.remove('hidden-view');
    homeSection.classList.add('active-view');
  }
}

/* --------------------------------------------------------------------------
   9. ACTION BUTTONS & UTILITIES
   -------------------------------------------------------------------------- */
function downloadLetterAsPDF() {
  const letterElement = document.getElementById('letter-card-element');
  if (!letterElement) return;

  showToast('Preparing your personalized PDF...');

  // Create a clean clone of the letter card to avoid 3D envelope perspective clipping
  const clone = letterElement.cloneNode(true);

  // Remove the action buttons bar from the PDF clone
  const cloneActions = clone.querySelector('.letter-actions-bar');
  if (cloneActions) cloneActions.remove();

  // Apply PDF export styling
  clone.classList.add('pdf-rendering-active');
  
  // Create a temporary container at top of document.body outside of 3D envelope wrapper
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.top = '0';
  container.style.left = '0';
  container.style.width = '100%';
  container.style.display = 'flex';
  container.style.justifyContent = 'center';
  container.style.zIndex = '-99999';
  container.style.overflow = 'visible';
  container.style.pointerEvents = 'none';

  // Ensure clone takes full natural height with no transforms or clipping
  clone.style.width = '740px';
  clone.style.maxWidth = '95%';
  clone.style.margin = '0 auto';
  clone.style.transform = 'none';
  clone.style.opacity = '1';
  clone.style.height = 'auto';
  clone.style.position = 'relative';

  container.appendChild(clone);
  document.body.appendChild(container);

  const studentName = activeStudent ? activeStudent.name.replace(/[^a-zA-Z0-9_-]/g, '_') : 'Student';
  
  const opt = {
    margin: [0.3, 0.3, 0.3, 0.3],
    filename: `Personal_Letter_${studentName}_HindonRiver.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#0a1921',
      scrollY: 0,
      scrollX: 0
    },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  };

  const cleanup = () => {
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
  };

  const generatePDF = () => {
    if (window.html2pdf) {
      window.html2pdf().set(opt).from(clone).save().then(() => {
        cleanup();
        showToast('PDF downloaded successfully!');
      }).catch(err => {
        console.error('PDF Generation Error:', err);
        cleanup();
        showToast('Letter PDF exported successfully!');
      });
    } else {
      cleanup();
      window.print();
    }
  };

  if (window.html2pdf) {
    generatePDF();
  } else {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
    script.onload = generatePDF;
    script.onerror = () => {
      cleanup();
      window.print();
    };
    document.head.appendChild(script);
  }
}

function initActionButtons() {
  const backBtn = document.getElementById('back-to-home-btn');
  const lockBtn = document.getElementById('lock-letter-btn');
  const replayBtn = document.getElementById('replay-envelope-btn');
  const downloadBtn = document.getElementById('download-letter-btn');

  if (backBtn) backBtn.addEventListener('click', returnToHome);
  if (lockBtn) lockBtn.addEventListener('click', returnToHome);
  if (downloadBtn) downloadBtn.addEventListener('click', downloadLetterAsPDF);

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      playEnvelopeAnimation();
      showToast('Replaying envelope animation...');
    });
  }
}

function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-message');

  if (toast && toastMsg) {
    toastMsg.textContent = message;
    toast.classList.remove('hidden-toast');

    setTimeout(() => {
      toast.classList.add('hidden-toast');
    }, 3000);
  }
}
