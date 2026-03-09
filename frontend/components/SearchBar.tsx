"use client";

import { useState, useEffect } from "react";
import { Search, Sparkles, X } from "lucide-react";
import { searchPlaceholders } from "@/data/mockData";

interface SearchBarProps {
  query: string;
  onSearch: (query: string) => void;
  isSearching: boolean;
}

export default function SearchBar({ query, onSearch, isSearching }: SearchBarProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [displayedPlaceholder, setDisplayedPlaceholder] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  useEffect(() => {
    const target = searchPlaceholders[placeholderIndex];
    let charIndex = 0;
    let timeout: ReturnType<typeof setTimeout>;

    if (isTyping) {
      const typeChar = () => {
        if (charIndex <= target.length) {
          setDisplayedPlaceholder(target.slice(0, charIndex));
          charIndex++;
          timeout = setTimeout(typeChar, 50);
        } else {
          timeout = setTimeout(() => setIsTyping(false), 2000);
        }
      };
      typeChar();
    } else {
      const eraseChar = () => {
        if (charIndex < target.length) {
          setDisplayedPlaceholder(target.slice(0, target.length - charIndex));
          charIndex++;
          timeout = setTimeout(eraseChar, 30);
        } else {
          setPlaceholderIndex((prev) => (prev + 1) % searchPlaceholders.length);
          setIsTyping(true);
        }
      };
      eraseChar();
    }

    return () => clearTimeout(timeout);
  }, [placeholderIndex, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 rounded-2xl opacity-40 group-hover:opacity-70 blur-md transition-opacity duration-500" />
        <div className="relative flex items-center bg-white rounded-2xl shadow-xl border border-amber-100 overflow-hidden">
          <div className="flex items-center justify-center pl-5 pr-2">
            {isSearching ? (
              <div className="animate-spin">
                <Sparkles className="w-6 h-6 text-amber-500" />
              </div>
            ) : (
              <Search className="w-6 h-6 text-amber-500" />
            )}
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => onSearch(e.target.value)}
            placeholder={displayedPlaceholder}
            className="flex-1 py-5 px-2 text-gray-800 placeholder-gray-400 bg-transparent outline-none text-xl font-bold tracking-tight"
          />
          {query && (
            <button
              type="button"
              onClick={() => onSearch("")}
              className="p-2 mr-2 rounded-full hover:bg-red-50 hover:text-red-500 text-gray-400 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <button
            type="submit"
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white px-8 py-5 font-black uppercase tracking-wider text-sm transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
          >
            <Sparkles className="w-4 h-4" />
            <span className="hidden sm:inline">Discover</span>
          </button>
        </div>
      </div>
      {isSearching && (
        <div className="mt-4 text-center">
          <span className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 animate-pulse drop-shadow-sm bg-amber-50 px-4 py-1.5 rounded-full border border-amber-100">
            <Sparkles className="w-4 h-4" />
            AI is finding the best spots for you...
          </span>
        </div>
      )}
    </form>
  );
}
