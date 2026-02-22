"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Search, Tv } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface AnimeResult {
    mal_id: number;
    title: string;
    year?: number;
    type: string;
    images?: {
        jpg?: {
            image_url: string;
        };
    };
}

export function Navbar() {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [searchState, setSearchState] = useState<{ results: AnimeResult[]; showDropdown: boolean }>({ results: [], showDropdown: false });
    const [user, setUser] = useState<any>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Check auth state
    useEffect(() => {
        const supabase = createClient();

        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
        };

        checkUser();

        // Listen for login/logout events to update the UI instantly
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        return () => subscription.unsubscribe();
    }, []);

    // Debounced search effect
    useEffect(() => {
        if (!query.trim()) {
            return;
        }

        const delayDebounceFn = setTimeout(async () => {
            try {
                const res = await fetch(`/api/search?query=${encodeURIComponent(query)}`);
                if (res.ok) {
                    const data = await res.json();
                    // Only show top 5 results in the dropdown
                    setSearchState({ results: data.data?.slice(0, 5) || [], showDropdown: true });
                }
            } catch (error) {
                console.error("Search failed:", error);
            }
        }, 400); // Wait 400ms after user stops typing

        return () => {
            clearTimeout(delayDebounceFn);
            setSearchState({ results: [], showDropdown: false });
        };
    }, [query]);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setSearchState((prev) => ({ ...prev, showDropdown: false }));
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            setSearchState((prev) => ({ ...prev, showDropdown: false }));
            router.push(`/search?query=${encodeURIComponent(query)}`);
        }
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2 font-semibold text-zinc-900">
                        <Tv className="h-5 w-5" />
                        <span>AnimeTracker</span>
                    </Link>
                    <nav className="hidden md:flex items-center gap-4 text-sm font-medium text-zinc-600">
                        <Link href="/" className="hover:text-zinc-900">Dashboard</Link>
                        <Link href="/search" className="hover:text-zinc-900">Search</Link>
                    </nav>
                </div>

                <div className="flex flex-1 items-center justify-end gap-4">
                    <div className="relative w-full max-w-sm" ref={dropdownRef}>
                        <form onSubmit={handleSearch} className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-400" />
                            <input
                                type="text"
                                placeholder="Search anime..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onFocus={() => query.trim() && setSearchState((prev) => ({ ...prev, showDropdown: true }))}
                                className="h-9 w-full rounded-[5px] border border-zinc-200 bg-zinc-50 pl-9 pr-4 text-sm text-zinc-900 placeholder:text-zinc-500 focus:border-zinc-300 focus:bg-white focus:outline-none focus:ring-0"
                            />
                        </form>

                        {/* Live Search Dropdown */}
                        {searchState.showDropdown && searchState.results.length > 0 && (
                            <div className="absolute top-full mt-2 w-full overflow-hidden rounded-[5px] border border-zinc-200 bg-white shadow-lg">
                                {searchState.results.map((anime) => (
                                    <button
                                        key={anime.mal_id}
                                        onClick={() => {
                                            setSearchState({ results: [], showDropdown: false });
                                            setQuery("");
                                            router.push(`/search?query=${encodeURIComponent(anime.title)}`);
                                        }}
                                        className="flex w-full items-center gap-3 border-b border-zinc-100 px-3 py-2 text-left last:border-0 hover:bg-zinc-50"
                                    >
                                        {anime.images?.jpg?.image_url ? (
                                            <img
                                                src={anime.images.jpg.image_url}
                                                alt={anime.title}
                                                className="h-10 w-8 rounded-[3px] object-cover"
                                            />
                                        ) : (
                                            <div className="h-10 w-8 rounded-[3px] bg-zinc-200" />
                                        )}
                                        <div className="flex-1 truncate">
                                            <p className="truncate text-sm font-medium text-zinc-900">
                                                {anime.title}
                                            </p>
                                            <p className="text-xs text-zinc-500">
                                                {anime.year || "N/A"} • {anime.type}
                                            </p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Auth Button / Avatar */}
                    {user ? (
                        <div className="h-8 w-8 rounded-full bg-zinc-200 border border-zinc-300 overflow-hidden">
                            {user.user_metadata?.avatar_url ? (
                                <img
                                    src={user.user_metadata.avatar_url}
                                    alt="Avatar"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-xs font-medium text-white">
                                    {user.email?.charAt(0).toUpperCase() || "U"}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="h-8 w-8 rounded-full bg-zinc-200 border border-zinc-300 overflow-hidden">
                            <Link href="/login" className="flex h-full w-full items-center justify-center text-xs font-medium text-zinc-600 hover:bg-zinc-300 transition-colors">
                                In
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
