"use client";

import React, { useState, useMemo } from "react";
import { Search, X, Gamepad } from "lucide-react";
import { CatalogGameItem } from "@/types/game";
import { matchesSearchQuery } from "@/lib/search";
import { GameCard } from "./GameCard";

interface CatalogSectionProps {
  games: CatalogGameItem[];
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({ games }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredGames = useMemo(() => {
    if (searchQuery.trim() === "") return games;
    return games.filter((game) =>
      matchesSearchQuery(game.searchIndex, searchQuery)
    );
  }, [games, searchQuery]);

  return (
    <section id="catalog" className="relative py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill-2 text-[11px] font-bold uppercase tracking-wider text-slate-200 mb-2.5">
              <Gamepad className="w-3.5 h-3.5 text-blue-400" />
              <span>Thư Viện Game</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 font-gaming tracking-tight">
              DANH SÁCH NHỮNG GAME MOD
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto text-xs font-mono text-slate-400 px-3.5 py-2 rounded-full glass-pill-2">
            <span>Hiển thị:</span>
            <span className="text-blue-400 font-bold">{filteredGames.length}</span>
            <span>trên</span>
            <span className="text-white font-bold">{games.length} Tựa Game</span>
          </div>
        </div>

        {/* Smoked Crystal Search Bar (Supports Accented & Unaccented Vietnamese, Locked 16px on Mobile) */}
        <div className="mb-7 sm:mb-8">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-xl bg-gradient-to-b from-white/[0.1] to-white/[0.02] border border-white/[0.15] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] flex items-center justify-center pointer-events-none">
              <Search className="w-4 h-4 text-blue-400" />
            </span>
            <input
              id="game-search-input"
              type="text"
              inputMode="search"
              autoComplete="off"
              spellCheck={false}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm tựa game..."
              className="w-full pl-14 pr-11 py-3.5 sm:py-4 rounded-2xl glass-input-2 text-white placeholder-slate-400 text-base sm:text-sm focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-xl glass-pill-2 text-slate-300 hover:text-white transition-colors"
                aria-label="Xóa tìm kiếm"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Vertical Frosted Glass Game List */}
        {filteredGames.length > 0 ? (
          <div className="space-y-4 sm:space-y-5">
            {filteredGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-4 rounded-3xl glass-panel-2">
            <div className="w-12 h-12 rounded-2xl glass-pill-2 flex items-center justify-center mx-auto mb-3 text-blue-400">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">
              Không tìm thấy tựa game phù hợp
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-sm mx-auto">
              Không có kết quả nào khớp với &quot;{searchQuery}&quot;. Thử tìm kiếm với tên game khác.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mt-4 px-5 py-2.5 rounded-xl text-xs font-bold text-white glass-btn-primary"
            >
              Xem Toàn Bộ Game
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
