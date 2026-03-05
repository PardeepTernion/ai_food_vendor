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
        <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 rounded-2xl opacity-30 group-hover:opacity-50 blur-sm transition-opacity duration-300" />
        <div className="relative flex items-center bg-white rounded-2xl shadow-lg border border-amber-100 overflow-hidden">
          <div className="flex items-center justify-center pl-5 pr-2">
            {isSearching ? (
              <div className="animate-spin">
                <Sparkles className="w-5 h-5 text-amber-500" />
              </div>
            ) : (
              <Search className="w-5 h-5 text-amber-500" />
            )}
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => onSearch(e.target.value)}
            placeholder={displayedPlaceholder}
            className="flex-1 py-4 px-2 text-gray-800 placeholder-gray-400 bg-transparent outline-none text-lg"
          />
          {query && (
            <button
              type="button"
              onClick={() => onSearch("")}
              className="p-2 mr-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
          <button
            type="submit"
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-6 py-4 font-medium transition-all duration-200"
          >
            <Sparkles className="w-4 h-4" />
            <span className="hidden sm:inline">Discover</span>
          </button>
        </div>
      </div>
      {isSearching && (
        <div className="mt-3 text-center">
          <span className="inline-flex items-center gap-2 text-sm text-amber-600 animate-pulse">
            <Sparkles className="w-3 h-3" />
            AI is finding the best spots for you...
          </span>
        </div>
      )}
    </form>
  );
}
