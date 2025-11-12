"use client";

import { Search, Home, Compass, Heart, User, Menu } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#1db954]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1db954] to-[#1ed760] flex items-center justify-center">
                <span className="text-black font-bold text-lg">F</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#1db954] to-[#1ed760] bg-clip-text text-transparent">
                FlowSound
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="flex items-center gap-2 text-white hover:text-[#1db954] transition-colors">
                <Home className="w-5 h-5" />
                <span className="font-medium">Início</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-[#1db954] transition-colors">
                <Compass className="w-5 h-5" />
                <span className="font-medium">Descobrir</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-[#1db954] transition-colors">
                <Heart className="w-5 h-5" />
                <span className="font-medium">Favoritos</span>
              </a>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar músicas, artistas ou gêneros..."
                className="w-full bg-[#1a1a1a] text-white pl-10 pr-4 py-2 rounded-full border border-[#2a2a2a] focus:border-[#1db954] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center gap-4">
            <button className="px-6 py-2 rounded-full border border-[#1db954] text-[#1db954] hover:bg-[#1db954] hover:text-black font-medium transition-all">
              Entrar
            </button>
            <button className="px-6 py-2 rounded-full bg-gradient-to-r from-[#1db954] to-[#1ed760] text-black font-medium hover:shadow-lg hover:shadow-[#1db954]/50 transition-all">
              Cadastrar
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#1db954]/20">
            <div className="flex flex-col gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar..."
                  className="w-full bg-[#1a1a1a] text-white pl-10 pr-4 py-2 rounded-full border border-[#2a2a2a] focus:border-[#1db954] focus:outline-none"
                />
              </div>
              <a href="#" className="flex items-center gap-2 text-white hover:text-[#1db954] py-2">
                <Home className="w-5 h-5" />
                <span>Início</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-[#1db954] py-2">
                <Compass className="w-5 h-5" />
                <span>Descobrir</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-[#1db954] py-2">
                <Heart className="w-5 h-5" />
                <span>Favoritos</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-[#1db954] py-2">
                <User className="w-5 h-5" />
                <span>Perfil</span>
              </a>
              <div className="flex flex-col gap-2 pt-2">
                <button className="w-full px-6 py-2 rounded-full border border-[#1db954] text-[#1db954] font-medium">
                  Entrar
                </button>
                <button className="w-full px-6 py-2 rounded-full bg-gradient-to-r from-[#1db954] to-[#1ed760] text-black font-medium">
                  Cadastrar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
