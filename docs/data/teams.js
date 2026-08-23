// F1 Team definitions — single source of truth for dynamic theming.
// Each team has colors, a Mixkit fallback video, a logo, and a real YouTube highlight reel video ID.

const teams = [
  {
    id: 'ferrari',
    name: 'Ferrari',
    color: '#E8002D',
    colorRgb: '232, 0, 45',
    secondaryColor: '#FFF200',
    emoji: '🔴',
    logo: 'https://media.formula1.com/content/dam/fom-website/teams/2024/ferrari-logo.png',
    videoUrl: 'https://assets.mixkit.co/videos/615/615-360.mp4',
    youtubeId: 'tCNasxRGbqE', // POV F1 24 Gameplay – Leclerc at Austin
  },
  {
    id: 'redbull',
    name: 'Red Bull Racing',
    color: '#3671C6',
    colorRgb: '54, 113, 198',
    secondaryColor: '#E8002D',
    emoji: '🔵',
    logo: 'https://media.formula1.com/content/dam/fom-website/teams/2024/red-bull-racing-logo.png',
    videoUrl: 'https://assets.mixkit.co/videos/45165/45165-360.mp4',
    youtubeId: 'sb6A-H4j3LU', // Max Verstappen’s Red Bull Racing RB20
  },
  {
    id: 'mercedes',
    name: 'Mercedes',
    color: '#27F4D2',
    colorRgb: '39, 244, 210',
    secondaryColor: '#000000',
    emoji: '🩵',
    logo: 'https://media.formula1.com/content/dam/fom-website/teams/2024/mercedes-logo.png',
    videoUrl: 'https://assets.mixkit.co/videos/35596/35596-360.mp4',
    youtubeId: 'WVfq1jwnzK8', // Lewis Hamilton's Last Race for Mercedes AMG F1 W15
  },
  {
    id: 'mclaren',
    name: 'McLaren',
    color: '#FF8000',
    colorRgb: '255, 128, 0',
    secondaryColor: '#0000FF',
    emoji: '🟠',
    logo: 'https://media.formula1.com/content/dam/fom-website/teams/2024/mclaren-logo.png',
    videoUrl: 'https://assets.mixkit.co/videos/28780/28780-360.mp4',
    youtubeId: 'yu2BYq_obUY', // Lando Norris’s McLaren MCL38
  },
  {
    id: 'astonmartin',
    name: 'Aston Martin',
    color: '#229971',
    colorRgb: '34, 153, 113',
    secondaryColor: '#FFFFFF',
    emoji: '🟢',
    logo: 'https://media.formula1.com/content/dam/fom-website/teams/2024/aston-martin-logo.png',
    videoUrl: 'https://assets.mixkit.co/videos/35164/35164-360.mp4',
    youtubeId: 'J0Wcejmldqo', // Fernando Alonso's Aston Martin AMR24
  },
  {
    id: 'alpine',
    name: 'Alpine',
    color: '#FF87BC',
    colorRgb: '255, 135, 188',
    secondaryColor: '#0093CC',
    emoji: '🩷',
    logo: 'https://media.formula1.com/content/dam/fom-website/teams/2024/alpine-logo.png',
    videoUrl: 'https://assets.mixkit.co/videos/28781/28781-360.mp4',
    youtubeId: '-4z7JmVNsqA', // PIERRE GASLY | ALPINE
  },
  {
    id: 'williams',
    name: 'Williams',
    color: '#64C4FF',
    colorRgb: '100, 196, 255',
    secondaryColor: '#FFFFFF',
    emoji: '🔵',
    logo: 'https://media.formula1.com/content/dam/fom-website/teams/2024/williams-logo.png',
    videoUrl: 'https://assets.mixkit.co/videos/48271/48271-360.mp4',
    youtubeId: '9Bzkx6X5q_U', // ALEX ALBON | WILLIAMS
  },
  {
    id: 'rb',
    name: 'RB',
    color: '#6692FF',
    colorRgb: '102, 146, 255',
    secondaryColor: '#FFFFFF',
    emoji: '💜',
    logo: 'https://media.formula1.com/content/dam/fom-website/teams/2024/rb-logo.png',
    videoUrl: 'https://assets.mixkit.co/videos/45166/45166-360.mp4',
    youtubeId: '8qz1Mu7Fi5k', // Visa Cash App RB | Yuki Tsunoda
  },
  {
    id: 'sauber',
    name: 'Kick Sauber',
    color: '#52E252',
    colorRgb: '82, 226, 82',
    secondaryColor: '#000000',
    emoji: '🟢',
    logo: 'https://media.formula1.com/content/dam/fom-website/teams/2024/kick-sauber-logo.png',
    videoUrl: 'https://assets.mixkit.co/videos/44653/44653-360.mp4',
    youtubeId: 'lNKWX8ZSt7s', // Valtteri Bottas's Kick Sauber C44
  },
  {
    id: 'haas',
    name: 'Haas',
    color: '#B6BABD',
    colorRgb: '182, 186, 189',
    secondaryColor: '#E6002D',
    emoji: '⚪',
    logo: 'https://media.formula1.com/content/dam/fom-website/teams/2024/haas-f1-team-logo.png',
    videoUrl: 'https://assets.mixkit.co/videos/47480/47480-360.mp4',
    youtubeId: 'xP0iK9414fo', // NICO HÜLKENBERG | HAAS
  },
]

export const DEFAULT_TEAM = teams[0] // Ferrari by default

export default teams
