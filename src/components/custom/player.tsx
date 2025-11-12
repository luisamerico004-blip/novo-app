"use client";

import { Play, Pause, SkipBack, SkipForward, Heart, Volume2, Repeat, Shuffle } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Track, formatDuration } from "@/lib/mock-data";

interface PlayerProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onTrackEnd: () => void;
}

export function Player({ 
  currentTrack, 
  isPlaying, 
  onPlayPause, 
  onNext, 
  onPrevious,
  onTrackEnd 
}: PlayerProps) {
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isLiked, setIsLiked] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const playPromiseRef = useRef<Promise<void> | null>(null);
  const isTransitioningRef = useRef(false);

  // Controlar reprodução com tratamento robusto de Promise
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || isTransitioningRef.current) return;

    const handlePlayPause = async () => {
      try {
        // Aguarda qualquer operação anterior completar
        if (playPromiseRef.current) {
          await playPromiseRef.current.catch(() => {
            // Ignora erros de operações anteriores
          });
          playPromiseRef.current = null;
        }

        if (isPlaying) {
          // Pequeno delay para garantir que pause() completou
          await new Promise(resolve => setTimeout(resolve, 50));
          playPromiseRef.current = audio.play();
          await playPromiseRef.current;
        } else {
          audio.pause();
        }
      } catch (error) {
        // Ignora todos os erros de interrupção
        playPromiseRef.current = null;
      }
    };

    handlePlayPause();
  }, [isPlaying]);

  // Atualizar volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Atualizar tempo atual
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const handleEnded = async () => {
      if (isRepeat) {
        audio.currentTime = 0;
        try {
          playPromiseRef.current = audio.play();
          await playPromiseRef.current;
        } catch (error) {
          // Ignora erros
        }
      } else {
        onTrackEnd();
      }
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [isRepeat, onTrackEnd]);

  // Mudar faixa com tratamento robusto
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    const loadTrack = async () => {
      isTransitioningRef.current = true;
      
      try {
        // Aguarda e cancela qualquer reprodução anterior
        if (playPromiseRef.current) {
          await playPromiseRef.current.catch(() => {});
          playPromiseRef.current = null;
        }

        // Pausa o áudio atual
        audio.pause();
        
        // Aguarda um frame para garantir que pause() foi processado
        await new Promise(resolve => requestAnimationFrame(resolve));

        // Carrega nova faixa
        audio.src = currentTrack.audioUrl;
        audio.load();
        setCurrentTime(0);

        // Aguarda o áudio estar pronto
        await new Promise(resolve => {
          audio.addEventListener('canplay', resolve, { once: true });
        });

        // Reproduz se necessário
        if (isPlaying) {
          await new Promise(resolve => setTimeout(resolve, 100));
          playPromiseRef.current = audio.play();
          await playPromiseRef.current;
        }
      } catch (error) {
        // Ignora todos os erros de transição
      } finally {
        isTransitioningRef.current = false;
      }
    };

    loadTrack();
  }, [currentTrack]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  if (!currentTrack) {
    return null;
  }

  const progress = currentTrack.duration > 0 ? (currentTime / currentTrack.duration) * 100 : 0;

  return (
    <>
      <audio ref={audioRef} />
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-[#0a0a0a] to-[#121212] border-t border-[#1db954]/20 backdrop-blur-xl">
        {/* Progress Bar */}
        <div className="relative h-1 bg-[#2a2a2a] group cursor-pointer">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#1db954] to-[#1ed760] transition-all"
            style={{ width: `${progress}%` }}
          />
          <input
            type="range"
            min="0"
            max={currentTrack.duration}
            value={currentTime}
            onChange={handleSeek}
            className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Track Info */}
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="relative group">
                <img
                  src={currentTrack.coverUrl}
                  alt={currentTrack.title}
                  className="w-14 h-14 rounded-lg object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-white font-medium truncate">{currentTrack.title}</h4>
                <p className="text-gray-400 text-sm truncate">{currentTrack.artist}</p>
              </div>
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`p-2 rounded-full transition-colors ${
                  isLiked ? "text-[#1db954]" : "text-gray-400 hover:text-white"
                }`}
              >
                <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Player Controls */}
            <div className="flex flex-col items-center gap-2 flex-1 max-w-2xl">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsShuffle(!isShuffle)}
                  className={`p-2 rounded-full transition-colors ${
                    isShuffle ? "text-[#1db954]" : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Shuffle className="w-4 h-4" />
                </button>
                <button
                  onClick={onPrevious}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  <SkipBack className="w-5 h-5" />
                </button>
                <button
                  onClick={onPlayPause}
                  className="w-10 h-10 rounded-full bg-white hover:bg-[#1db954] flex items-center justify-center transition-all hover:scale-105"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 text-black" />
                  ) : (
                    <Play className="w-5 h-5 text-black ml-0.5" />
                  )}
                </button>
                <button
                  onClick={onNext}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setIsRepeat(!isRepeat)}
                  className={`p-2 rounded-full transition-colors ${
                    isRepeat ? "text-[#1db954]" : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Repeat className="w-4 h-4" />
                </button>
              </div>
              <div className="hidden sm:flex items-center gap-2 w-full text-xs text-gray-400">
                <span className="w-10 text-right">{formatDuration(Math.floor(currentTime))}</span>
                <div className="flex-1 h-1 bg-[#2a2a2a] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#1db954] to-[#1ed760]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="w-10">{formatDuration(currentTrack.duration)}</span>
              </div>
            </div>

            {/* Volume Control */}
            <div className="hidden lg:flex items-center gap-2 flex-1 justify-end">
              <Volume2 className="w-5 h-5 text-gray-400" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-24 h-1 bg-[#2a2a2a] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white hover:[&::-webkit-slider-thumb]:bg-[#1db954]"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
