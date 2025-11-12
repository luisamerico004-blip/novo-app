"use client";

import { useState } from "react";
import { Navbar } from "@/components/custom/navbar";
import { Player } from "@/components/custom/player";
import { mockTracks, mockPlaylists, formatPlays, Track } from "@/lib/mock-data";
import { Play, TrendingUp, Sparkles, Coffee, Wind } from "lucide-react";

export default function Home() {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(mockTracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPlaylist, setCurrentPlaylist] = useState<Track[]>(mockTracks);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePlayTrack = (track: Track, playlist: Track[] = mockTracks) => {
    setCurrentTrack(track);
    setCurrentPlaylist(playlist);
    setCurrentIndex(playlist.findIndex(t => t.id === track.id));
    setIsPlaying(true);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % currentPlaylist.length;
    setCurrentIndex(nextIndex);
    setCurrentTrack(currentPlaylist[nextIndex]);
    setIsPlaying(true);
  };

  const handlePrevious = () => {
    const prevIndex = currentIndex === 0 ? currentPlaylist.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setCurrentTrack(currentPlaylist[prevIndex]);
    setIsPlaying(true);
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-32">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1db954]/20 via-[#1a1a1a] to-[#0a0a0a] border border-[#1db954]/30 p-8 sm:p-12">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#1db954]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1ed760]/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1db954]/20 border border-[#1db954]/30 mb-6">
                <Sparkles className="w-4 h-4 text-[#1db954]" />
                <span className="text-sm font-medium text-[#1db954]">100% Gratuito e Legal</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
                Descubra Novos Sons
                <br />
                <span className="bg-gradient-to-r from-[#1db954] to-[#1ed760] bg-clip-text text-transparent">
                  Artistas Independentes
                </span>
              </h1>
              
              <p className="text-lg text-gray-400 mb-8 max-w-2xl">
                Ouça músicas royalty-free de artistas do mundo todo. Sem anúncios, sem limites, sem pegadinhas.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-3 rounded-full bg-gradient-to-r from-[#1db954] to-[#1ed760] text-black font-bold hover:shadow-lg hover:shadow-[#1db954]/50 transition-all hover:scale-105">
                  Começar a Ouvir
                </button>
                <button className="px-8 py-3 rounded-full border-2 border-[#1db954] text-[#1db954] font-bold hover:bg-[#1db954] hover:text-black transition-all">
                  Sou Artista
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Indie Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-[#1db954]" />
            <h2 className="text-2xl font-bold text-white">Top Indie</h2>
            <span className="text-sm text-gray-400">Os sons independentes mais tocados</span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {mockPlaylists[0].tracks.map((track) => (
              <div
                key={track.id}
                className="flowsound-card rounded-xl p-4 cursor-pointer group"
                onClick={() => handlePlayTrack(track, mockPlaylists[0].tracks)}
              >
                <div className="relative mb-4">
                  <img
                    src={track.coverUrl}
                    alt={track.title}
                    className="w-full aspect-square object-cover rounded-lg"
                  />
                  <button className="absolute bottom-2 right-2 w-12 h-12 rounded-full bg-[#1db954] flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-lg">
                    <Play className="w-5 h-5 text-black ml-0.5" />
                  </button>
                </div>
                <h3 className="text-white font-medium truncate mb-1">{track.title}</h3>
                <p className="text-gray-400 text-sm truncate">{track.artist}</p>
                <p className="text-gray-500 text-xs mt-1">{formatPlays(track.plays)} plays</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Novos Sons Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-[#1db954]" />
            <h2 className="text-2xl font-bold text-white">Novos Sons</h2>
            <span className="text-sm text-gray-400">Lançamentos recentes</span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {mockPlaylists[1].tracks.map((track) => (
              <div
                key={track.id}
                className="flowsound-card rounded-xl p-4 cursor-pointer group"
                onClick={() => handlePlayTrack(track, mockPlaylists[1].tracks)}
              >
                <div className="relative mb-4">
                  <img
                    src={track.coverUrl}
                    alt={track.title}
                    className="w-full aspect-square object-cover rounded-lg"
                  />
                  <button className="absolute bottom-2 right-2 w-12 h-12 rounded-full bg-[#1db954] flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-lg">
                    <Play className="w-5 h-5 text-black ml-0.5" />
                  </button>
                </div>
                <h3 className="text-white font-medium truncate mb-1">{track.title}</h3>
                <p className="text-gray-400 text-sm truncate">{track.artist}</p>
                <p className="text-gray-500 text-xs mt-1">{formatPlays(track.plays)} plays</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beats do Dia Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Coffee className="w-6 h-6 text-[#1db954]" />
            <h2 className="text-2xl font-bold text-white">Beats do Dia</h2>
            <span className="text-sm text-gray-400">Perfeito para produtividade</span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {mockPlaylists[2].tracks.map((track) => (
              <div
                key={track.id}
                className="flowsound-card rounded-xl p-4 cursor-pointer group"
                onClick={() => handlePlayTrack(track, mockPlaylists[2].tracks)}
              >
                <div className="relative mb-4">
                  <img
                    src={track.coverUrl}
                    alt={track.title}
                    className="w-full aspect-square object-cover rounded-lg"
                  />
                  <button className="absolute bottom-2 right-2 w-12 h-12 rounded-full bg-[#1db954] flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-lg">
                    <Play className="w-5 h-5 text-black ml-0.5" />
                  </button>
                </div>
                <h3 className="text-white font-medium truncate mb-1">{track.title}</h3>
                <p className="text-gray-400 text-sm truncate">{track.artist}</p>
                <p className="text-gray-500 text-xs mt-1">{formatPlays(track.plays)} plays</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relax Flow Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Wind className="w-6 h-6 text-[#1db954]" />
            <h2 className="text-2xl font-bold text-white">Relax Flow</h2>
            <span className="text-sm text-gray-400">Música ambiente para relaxar</span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {mockPlaylists[3].tracks.map((track) => (
              <div
                key={track.id}
                className="flowsound-card rounded-xl p-4 cursor-pointer group"
                onClick={() => handlePlayTrack(track, mockPlaylists[3].tracks)}
              >
                <div className="relative mb-4">
                  <img
                    src={track.coverUrl}
                    alt={track.title}
                    className="w-full aspect-square object-cover rounded-lg"
                  />
                  <button className="absolute bottom-2 right-2 w-12 h-12 rounded-full bg-[#1db954] flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-lg">
                    <Play className="w-5 h-5 text-black ml-0.5" />
                  </button>
                </div>
                <h3 className="text-white font-medium truncate mb-1">{track.title}</h3>
                <p className="text-gray-400 text-sm truncate">{track.artist}</p>
                <p className="text-gray-500 text-xs mt-1">{formatPlays(track.plays)} plays</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Player fixo */}
      <Player
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onTrackEnd={handleTrackEnd}
      />
    </div>
  );
}
