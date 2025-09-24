// Mock data for the application
export const mockBooks = [
  {
    bookId: 1,
    title: "The Ocean of Time",
    author: "Sarah Chen",
    genre: "Fiction",
    summary: "A sweeping tale of love and loss across generations, set against the backdrop of a changing world.",
    textContent: "The waves crashed against the shore with an eternal rhythm, each surge carrying memories of times long past..."
  },
  {
    bookId: 2,
    title: "Neon Dreams",
    author: "Marcus Rodriguez",
    genre: "Sci-Fi",
    summary: "In a cyberpunk future, a hacker discovers a conspiracy that threatens the fabric of reality.",
    textContent: "The city pulsed with electric life, neon signs casting their glow on rain-slicked streets..."
  },
  {
    bookId: 3,
    title: "Whispers in the Forest",
    author: "Elena Blackwood",
    genre: "Fantasy",
    summary: "A young druid must navigate ancient magic and modern challenges to save her homeland.",
    textContent: "Ancient trees whispered secrets of old magic, their leaves rustling with power..."
  },
  {
    bookId: 4,
    title: "The Art of Letting Go",
    author: "David Kim",
    genre: "Non-Fiction",
    summary: "A practical guide to mindfulness and emotional healing in the modern world.",
    textContent: "Sometimes the greatest strength lies not in holding on, but in knowing when to let go..."
  },
  {
    bookId: 5,
    title: "Midnight in Paris",
    author: "Sophie Laurent",
    genre: "Romance",
    summary: "Two strangers meet in a Parisian café, beginning a love story that spans continents.",
    textContent: "The café lights dimmed as midnight approached, but their conversation had just begun..."
  },
  {
    bookId: 6,
    title: "The Detective's Last Case",
    author: "James Patterson Jr.",
    genre: "Mystery",
    summary: "A veteran detective faces his most challenging case as he prepares for retirement.",
    textContent: "The evidence didn't add up, and Detective Morrison knew this case would haunt him..."
  }
]

export const mockSoundtracks = [
  {
    soundtrackId: 1,
    userId: 'creator1',
    bookId: 1,
    bookTitle: "The Ocean of Time",
    playlistName: "Tidal Memories",
    moodTags: ["Contemplative", "Melancholic", "Ethereal"],
    sceneTags: ["Ocean", "Memory", "Romance"],
    plays: 1247,
    tracks: [
      { title: "Eternal Waves", artist: "Ocean Symphony", duration: "4:32" },
      { title: "Memory Lane", artist: "Nostalgia Collective", duration: "3:45" },
      { title: "Distant Shore", artist: "Ambient Dreams", duration: "5:12" },
      { title: "Time's Embrace", artist: "Ethereal Sounds", duration: "4:08" },
      { title: "Gentle Tides", artist: "Peaceful Waters", duration: "6:23" }
    ]
  },
  {
    soundtrackId: 2,
    userId: 'creator2',
    bookId: 2,
    bookTitle: "Neon Dreams",
    playlistName: "Cyberpunk Nights",
    moodTags: ["Dark", "Electronic", "Futuristic"],
    sceneTags: ["City", "Technology", "Tension"],
    plays: 892,
    tracks: [
      { title: "Digital Rain", artist: "Synth Runners", duration: "3:28" },
      { title: "Neon Pulse", artist: "Cyber Collective", duration: "4:15" },
      { title: "Code Breaker", artist: "Digital Shadows", duration: "3:52" },
      { title: "Electric Dreams", artist: "Future Sound", duration: "5:03" },
      { title: "System Override", artist: "Tech Noir", duration: "4:37" }
    ]
  },
  {
    soundtrackId: 3,
    userId: 'creator3',
    bookId: 3,
    bookTitle: "Whispers in the Forest",
    playlistName: "Mystical Woods",
    moodTags: ["Mystical", "Nature", "Magical"],
    sceneTags: ["Forest", "Magic", "Adventure"],
    plays: 2156,
    tracks: [
      { title: "Ancient Whispers", artist: "Forest Spirits", duration: "4:45" },
      { title: "Druid's Song", artist: "Nature's Voice", duration: "3:33" },
      { title: "Enchanted Grove", artist: "Mystical Sounds", duration: "5:21" },
      { title: "Magic Within", artist: "Celtic Dreams", duration: "4:12" },
      { title: "Woodland Dance", artist: "Earth Harmony", duration: "3:58" }
    ]
  }
]

export const mockCreators = [
  {
    creatorId: 1,
    userId: 'creator1',
    type: 'musician',
    profile: {
      name: 'Ocean Symphony',
      bio: 'Creating ambient soundscapes for literary journeys',
      followers: 1423,
      totalPlays: 15678
    }
  },
  {
    creatorId: 2,
    userId: 'creator2',
    type: 'author',
    profile: {
      name: 'Marcus Rodriguez',
      bio: 'Sci-fi author and soundtrack curator',
      followers: 892,
      totalPlays: 7431
    }
  }
]