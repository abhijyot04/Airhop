"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { MapPin, Navigation, Search } from "lucide-react";
import { useAuth } from "./auth-context";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";

interface SearchBarProps {
  onSearch?: (source: string, destination: string) => void;
  className?: string;
}

export default function SearchBar({ onSearch, className = "" }: SearchBarProps) {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  // 🔹 Autocomplete state
  const [sourceSuggestions, setSourceSuggestions] = useState<string[]>([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState<string[]>([]);
  const [activeField, setActiveField] = useState<"source" | "destination" | null>(null);

  // 🔹 Fetch location suggestions from OpenStreetMap
  const fetchSuggestions = async (query: string, type: "source" | "destination") => {
    if (query.length < 3) return; // wait for 3+ chars
    try {
      const response = await axios.get("https://nominatim.openstreetmap.org/search", {
        params: {
          q: query,
          format: "json",
          addressdetails: 1,
          limit: 5,
        },
      });
      const names = response.data.map((item: any) => item.display_name);
      if (type === "source") setSourceSuggestions(names);
      else setDestinationSuggestions(names);
    } catch (error) {
      console.error("Autocomplete fetch failed:", error);
    }
  };

  // 🔹 Handle search submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!source || !destination) return;

    setIsLoading(true);
    onSearch?.(source, destination);

    if (user?.id) {
      try {
        const response = await fetch("/api/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ source, destination }),
        });

        if (response.ok) {
          const data = await response.json();
          toast({
            title: "Search saved",
            description: "Your search has been added to history",
          });
          console.log("Saved search:", data.search._id);
        } else {
          console.error("Failed to save search");
        }
      } catch (err) {
        console.error("Error saving search:", err);
      }
    }
    setIsLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-card border border-border rounded-xl shadow-lg p-4 ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 relative">
        {/* ✅ Source Input with Autocomplete */}
        <div className="relative">
          <label
            htmlFor="source"
            className="block text-sm font-medium text-foreground mb-2"
          >
            Starting Point
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
            <input
              type="text"
              id="source"
              value={source}
              onFocus={() => setActiveField("source")}
              onChange={(e) => {
                setSource(e.target.value);
                fetchSuggestions(e.target.value, "source");
              }}
              placeholder="Enter your location"
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 text-black dark:text-white border-2 border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-gray-500 dark:placeholder:text-gray-400"
            />
            {activeField === "source" && sourceSuggestions.length > 0 && (
              <ul className="absolute z-50 w-full mt-1 bg-white dark:bg-slate-800 border border-border rounded-lg shadow-lg max-h-48 overflow-y-auto">
                {sourceSuggestions.map((s, i) => (
                  <li
                    key={i}
                    onClick={() => {
                      setSource(s);
                      setSourceSuggestions([]);
                      setActiveField(null);
                    }}
                    className="px-3 py-2 hover:bg-primary/10 cursor-pointer text-sm"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* ✅ Destination Input with Autocomplete */}
        <div className="relative">
          <label
            htmlFor="destination"
            className="block text-sm font-medium text-foreground mb-2"
          >
            Destination
          </label>
          <div className="relative">
            <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
            <input
              type="text"
              id="destination"
              value={destination}
              onFocus={() => setActiveField("destination")}
              onChange={(e) => {
                setDestination(e.target.value);
                fetchSuggestions(e.target.value, "destination");
              }}
              placeholder="Where are you going?"
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 text-black dark:text-white border-2 border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-gray-500 dark:placeholder:text-gray-400"
            />
            {activeField === "destination" && destinationSuggestions.length > 0 && (
              <ul className="absolute z-50 w-full mt-1 bg-white dark:bg-slate-800 border border-border rounded-lg shadow-lg max-h-48 overflow-y-auto">
                {destinationSuggestions.map((s, i) => (
                  <li
                    key={i}
                    onClick={() => {
                      setDestination(s);
                      setDestinationSuggestions([]);
                      setActiveField(null);
                    }}
                    className="px-3 py-2 hover:bg-primary/10 cursor-pointer text-sm"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Search Button */}
      <button
        type="submit"
        disabled={!source || !destination || isLoading}
        className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <Search className="w-5 h-5" />
        {isLoading ? "Saving..." : "Find Clean Routes"}
      </button>
    </form>
  );
}

