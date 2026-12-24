export const portfolioContent = {
  // ── 1. YOUR NAME AND HERO SECTION ──
  hero: {
    nameFirstLine: "SACHIN",
    nameSecondLine: "PRADHAN",
    subtitle: "Public Speaker  |  Content Creator  |  On-Camera Personality",
    quote: "I turn ideas into stories that people actually feel.",
    description: "Helping brands connect, engage, and grow through powerful storytelling."
  },

  // ── 2. ABOUT YOU ──
  about: {
    description1: "I'm Sachin Pradhan — a content creator, public speaker, and on-camera personality. Right now, I handle Gurully's official social media end-to-end: not just Instagram, but YouTube, LinkedIn, strategy, scripting, shooting, and editing.",
    description2: "Every piece of content I create is built to stop the scroll, spark emotion, and drive real action — whether it's a brand campaign, a 60-second story, or a live stage."
  },

  gurully: {
    brand: "GURULLY",
    role: "Social Media & Content — End-to-End",
    summary: "I manage Gurully's official social media end-to-end — strategy, scripting, shooting, editing, and publishing across Instagram, YouTube, and Pinterest.",
    channels: [
      {
        platform: "Instagram",
        handle: "@gurullyofficial",
        note: "Reels, carousels & daily content",
        url: "https://www.instagram.com/gurullyofficial/",
      },
      {
        platform: "YouTube",
        handle: "Gurully Official",
        note: "Long-form videos & YouTube Shorts",
        url: "https://www.youtube.com/@Gurully",
      },
      {
        platform: "Pinterest",
        handle: "@gurullyofficial",
        note: "Infographics, study pins & visuals",
        url: "https://www.pinterest.com/gurullyofficial/",
      },
    ],
  },

  // ── 3. YOUR PHOTOS (For the 3D Gallery) ──
  photos: [
    { src: '/jpg/sachin-1.jpeg', alt: 'Sachin Pradhan' },
    { src: '/jpg/sachin-2.jpeg', alt: 'Sachin Pradhan' },
    { src: '/jpg/sachin-3.jpeg', alt: 'Sachin Pradhan' },
    { src: '/jpg/sachin-4.jpeg', alt: 'Sachin Pradhan' },
    { src: '/jpg/sachin-5.jpeg', alt: 'Sachin Pradhan' },
    { src: '/jpg/sachin-6.jpeg', alt: 'Sachin Pradhan' },
    { src: '/jpg/sachin-7.jpeg', alt: 'Sachin Pradhan' },
    { src: '/jpg/sachin-8.jpeg', alt: 'Sachin Pradhan' }
  ],

  // ── 4. YOUR VIDEOS ──
  videos: [
    // ── 3D ROTATING WHEEL (HIGHLIGHT VIDEOS 1 to 6) ──
    "/videos/newhg1.mp4",                            // New Highlight 1
    "/videos/newhg2.mp4",                            // New Highlight 2
    "/videos/newhg3.mp4",                            // New Highlight 3
    "/videos/snapsave-app_3810606362347264465.mp4",  // Kept Video #2 (On-camera persona)
    "/videos/snapsave-app_3809865079530437731.mp4",  // Kept Video #3 (Brand story)
    "/videos/snapsave-app_3812059778290782180.mp4",  // Kept Video #4 (Audience connection)

    // ── MORE CONTENT COLLECTION ──
    "/videos/snapsave-app_3835978020658097574.mp4",
    "/videos/WhatsApp Video 2026-04-10 at 2.42.49 PM.mp4",
    "/videos/snapsave-app_3823656695277807906.mp4",
    "/videos/snapsave-app_3830180160285694750.mp4",
    "/videos/snapsave-app_3857820818026519614.mp4",
    "/videos/snapsave-app_3824380975166730668.mp4",
    "/videos/snapsave-app_3836702895106897839.mp4",
    "/videos/snapsave-app_3837440263724407025.mp4",
    "/videos/VID-20260317-WA0005.mp4",
    "/videos/WhatsApp Video 2026-04-10 at 2.39.56 PM.mp4",
    "/videos/AQOTUW48lcCR2Ym3rB9wUIBMKO4DsvZwr2T8HYmGAGB44LQkSH08AFAZRA3-1Nr1bKfW1arK35jiAMXXFdyGHm_8j2tONAg8Dy0OkyQ.mp4",
  ],

  // Exactly the 6 videos that appear in the 3D rotating wheel
  featuredVideoIndices: [0, 1, 2, 3, 4, 5],

  // ── STORYTELLING (1, 2, 3, 4) ──
  storytellingWorks: [
    {
      title: "60-Second Story (Feature)",
      video: "/videos/upload_5.mp4",
      image: "/jpg/sachin-3.jpeg",
    },
    {
      title: "On-Camera Storytelling",
      video: "/videos/snapsave-app_3810606362347264465.mp4",
      image: "/videos/thumbnails/snapsave-app_3810606362347264465.jpg",
    },
    {
      title: "Audience Engagement",
      video: "/videos/snapsave-app_3809865079530437731.mp4",
      image: "/videos/thumbnails/snapsave-app_3809865079530437731.jpg",
    },
    {
      title: "Brand Voice & Cut",
      video: "/videos/snapsave-app_3812059778290782180.mp4",
      image: "/videos/thumbnails/snapsave-app_3812059778290782180.jpg",
    },
  ],

  // ── THAT'S HOW I EDIT (5, 6, 7) ──
  editingWorks: [
    {
      title: "IELTS Speaking Mistake",
      video: "/videos/newhg1.mp4",
      image: "/videos/thumbnails/newhg1.jpg",
    },
    {
      title: "Stage Persona & Energy",
      video: "/videos/newhg2.mp4",
      image: "/videos/thumbnails/newhg2.jpg",
    },
    {
      title: "Viral Script & Hook",
      video: "/videos/newhg3.mp4",
      image: "/videos/thumbnails/newhg3.jpg",
    },
  ],

  // ── FEATURED WORKS (for WorksWheel 3D Drum) ──
  featuredWorks: [
    {
      title: "IELTS Speaking Mistake",
      video: "/videos/newhg1.mp4",
      image: "/videos/thumbnails/newhg1.jpg",
      href: "#work",
    },
    {
      title: "Stage Persona & Energy",
      video: "/videos/newhg2.mp4",
      image: "/videos/thumbnails/newhg2.jpg",
      href: "#work",
    },
    {
      title: "Viral Script & Hook",
      video: "/videos/newhg3.mp4",
      image: "/videos/thumbnails/newhg3.jpg",
      href: "#work",
    },
    {
      title: "On-Camera Storytelling",
      video: "/videos/snapsave-app_3810606362347264465.mp4",
      image: "/videos/thumbnails/snapsave-app_3810606362347264465.jpg",
      href: "#work",
    },
    {
      title: "Audience Engagement",
      video: "/videos/snapsave-app_3809865079530437731.mp4",
      image: "/videos/thumbnails/snapsave-app_3809865079530437731.jpg",
      href: "#work",
    },
    {
      title: "Brand Voice & Connection",
      video: "/videos/snapsave-app_3812059778290782180.mp4",
      image: "/videos/thumbnails/snapsave-app_3812059778290782180.jpg",
      href: "#work",
    },
  ],

  // ── 5. YOUTUBE VIDEOS ──
  youtubeVideos: [
    {
      id: "yt-1",
      title: "The IELTS Speaking mistake that kills your score | Gurully",
      url: "https://www.youtube.com/watch?v=jGt5anPsESI",
      description: "The most common IELTS Speaking mistakes that hurt your score, and how to avoid them with real-world examples and speaking tips.",
    },
  ],

  // ── 6. POSTERS & CAROUSELS (Full Artwork, No Headings) ──
  posters: [
    {
      id: "poster-1",
      image: "/posters/poster_01.jpg",
      slides: ["/posters/poster_01.jpg"],
    },
    {
      id: "poster-2",
      image: "/posters/poster_02_1.jpg",
      slides: [
        "/posters/poster_02_1.jpg",
        "/posters/poster_02_2.jpg",
        "/posters/poster_02_3.jpg",
      ],
    },
    {
      id: "poster-3",
      image: "/posters/poster_03.jpg",
      slides: ["/posters/poster_03.jpg"],
    },
    {
      id: "poster-4",
      image: "/posters/poster_04.jpg",
      slides: ["/posters/poster_04.jpg"],
    },
    {
      id: "poster-5",
      image: "/posters/poster_05.jpg",
      slides: ["/posters/poster_05.jpg"],
    },
    {
      id: "poster-6",
      image: "/posters/poster_06_1.jpg",
      slides: [
        "/posters/poster_06_1.jpg",
        "/posters/poster_06_2.jpg",
        "/posters/poster_06_3.jpg",
        "/posters/poster_06_4.jpg",
        "/posters/poster_06_5.jpg",
        "/posters/poster_06_6.jpg",
        "/posters/poster_06_7.jpg",
      ],
    },
    {
      id: "poster-7",
      image: "/posters/poster_07_1.jpg",
      slides: [
        "/posters/poster_07_1.jpg",
        "/posters/poster_07_2.jpg",
        "/posters/poster_07_3.jpg",
      ],
    },
    {
      id: "poster-8",
      image: "/posters/poster_08_1.jpg",
      slides: [
        "/posters/poster_08_1.jpg",
        "/posters/poster_08_2.jpg",
        "/posters/poster_08_3.jpg",
        "/posters/poster_08_4.jpg",
      ],
    },
    {
      id: "poster-9",
      image: "/posters/poster_09.jpg",
      slides: ["/posters/poster_09.jpg"],
    },
    {
      id: "poster-10",
      image: "/posters/poster_10.jpg",
      slides: ["/posters/poster_10.jpg"],
    },
  ],

  // ── 7. CONTACT INFO ──
  contact: {
    phone: "+91 78469 22344",
    phoneLink: "tel:+917846922344",
    email: "sachinpradhan805@gmail.com",
    emailLink: "mailto:sachinpradhan805@gmail.com",
    instagram: "@theunemployedfriend",
    instagramLink: "https://instagram.com/theunemployedfriend",
    linkedin: "Sachinpradhan1",
    linkedinLink: "https://linkedin.com/in/sachinpradhan1"
  }
};
