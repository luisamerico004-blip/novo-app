// Mock data para o FlowSound - Músicas royalty-free de exemplo

export interface Track {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  coverUrl: string;
  audioUrl: string;
  duration: number; // em segundos
  genre: string;
  plays: number;
  likes: number;
  releaseDate: string;
}

export interface Artist {
  id: string;
  name: string;
  avatarUrl: string;
  followers: number;
  verified: boolean;
  bio: string;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  tracks: Track[];
}

// Artistas mockados
export const mockArtists: Artist[] = [
  {
    id: "1",
    name: "Luna Waves",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    followers: 12500,
    verified: true,
    bio: "Produtora de música eletrônica e ambient. Criando paisagens sonoras desde 2019."
  },
  {
    id: "2",
    name: "Neon Pulse",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    followers: 8900,
    verified: true,
    bio: "Synthwave e retrowave. Levando você de volta aos anos 80."
  },
  {
    id: "3",
    name: "Echo Dreams",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    followers: 15200,
    verified: true,
    bio: "Indie pop com toques de dream pop. Melodias que tocam a alma."
  },
  {
    id: "4",
    name: "Bass Nomad",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    followers: 6700,
    verified: false,
    bio: "Beats lo-fi e hip hop instrumental. Música para estudar e relaxar."
  },
  {
    id: "5",
    name: "Stellar Vibes",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
    followers: 9800,
    verified: true,
    bio: "Música chill e downtempo. Vibes espaciais para sua jornada."
  }
];

// Músicas mockadas (usando imagens de capa reais)
export const mockTracks: Track[] = [
  {
    id: "1",
    title: "Midnight Drive",
    artist: "Neon Pulse",
    artistId: "2",
    coverUrl: "https://images.unsplash.com/photo-1614149162883-504ce0b1c1d8?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: 245,
    genre: "Synthwave",
    plays: 45200,
    likes: 3400,
    releaseDate: "2024-01-15"
  },
  {
    id: "2",
    title: "Ocean Breeze",
    artist: "Luna Waves",
    artistId: "1",
    coverUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: 198,
    genre: "Ambient",
    plays: 67800,
    likes: 5200,
    releaseDate: "2024-02-01"
  },
  {
    id: "3",
    title: "Neon Lights",
    artist: "Echo Dreams",
    artistId: "3",
    coverUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: 212,
    genre: "Indie Pop",
    plays: 89100,
    likes: 7800,
    releaseDate: "2024-01-28"
  },
  {
    id: "4",
    title: "Coffee Shop Beats",
    artist: "Bass Nomad",
    artistId: "4",
    coverUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    duration: 178,
    genre: "Lo-Fi",
    plays: 123400,
    likes: 9200,
    releaseDate: "2024-02-10"
  },
  {
    id: "5",
    title: "Cosmic Journey",
    artist: "Stellar Vibes",
    artistId: "5",
    coverUrl: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    duration: 267,
    genre: "Chill",
    plays: 56700,
    likes: 4100,
    releaseDate: "2024-01-20"
  },
  {
    id: "6",
    title: "Summer Nights",
    artist: "Echo Dreams",
    artistId: "3",
    coverUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    duration: 189,
    genre: "Indie Pop",
    plays: 78900,
    likes: 6300,
    releaseDate: "2024-02-05"
  },
  {
    id: "7",
    title: "Retro Wave",
    artist: "Neon Pulse",
    artistId: "2",
    coverUrl: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    duration: 234,
    genre: "Synthwave",
    plays: 92300,
    likes: 8100,
    releaseDate: "2024-01-12"
  },
  {
    id: "8",
    title: "Deep Focus",
    artist: "Bass Nomad",
    artistId: "4",
    coverUrl: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    duration: 201,
    genre: "Lo-Fi",
    plays: 145600,
    likes: 11200,
    releaseDate: "2024-02-15"
  }
];

// Playlists mockadas
export const mockPlaylists: Playlist[] = [
  {
    id: "top-indie",
    name: "Top Indie",
    description: "Os sons independentes mais tocados da semana",
    coverUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop",
    tracks: [mockTracks[2], mockTracks[5], mockTracks[0]]
  },
  {
    id: "novos-sons",
    name: "Novos Sons",
    description: "Descubra os lançamentos mais recentes",
    coverUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
    tracks: [mockTracks[7], mockTracks[3], mockTracks[1]]
  },
  {
    id: "beats-do-dia",
    name: "Beats do Dia",
    description: "Beats perfeitos para produtividade",
    coverUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    tracks: [mockTracks[3], mockTracks[7], mockTracks[4]]
  },
  {
    id: "relax-flow",
    name: "Relax Flow",
    description: "Música ambiente para relaxar e meditar",
    coverUrl: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop",
    tracks: [mockTracks[1], mockTracks[4], mockTracks[2]]
  }
];

// Função helper para formatar duração
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Função helper para formatar número de plays
export function formatPlays(plays: number): string {
  if (plays >= 1000000) {
    return `${(plays / 1000000).toFixed(1)}M`;
  }
  if (plays >= 1000) {
    return `${(plays / 1000).toFixed(1)}K`;
  }
  return plays.toString();
}
