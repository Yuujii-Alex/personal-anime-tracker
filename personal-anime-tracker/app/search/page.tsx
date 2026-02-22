"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { AnimeCard } from "@/components/anime-card";
import { Search as SearchIcon, Loader2 } from "lucide-react";

interface JikanAnime {
    mal_id: number;
    title: string;
    images: {
        jpg: {
            image_url: string;
        };
    };
    episodes: number | null;
    score: number | null;
    year: number | null;
}

function SearchContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const initialQuery = searchParams.get("query") || "";

    const [query, setQuery] = useState(initialQuery);
    const [results, setResults] = useState<JikanAnime[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const performSearch = async (searchQuery: string) => {
        if (!searchQuery.trim()) return;

        setIsLoading(true);
        setHasSearched(true);
        try {
            const res = await fetch(`/api/search?query=${encodeURIComponent(searchQuery)}`);
            if (!res.ok) throw new Error("Failed to fetch");
            const data = await res.json();
            setResults(data.data || []);
        } catch (error) {
            console.error(error);
            setResults([]);
        } finally {
            setIsLoading(false);
        }
    };

    // Trigger search if URL has query on mount
    useEffect(() => {
        if (initialQuery) {
            performSearch(initialQuery);
        }
    }, [initialQuery]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/search?query=${encodeURIComponent(query)}`);
        }
    };

    return (
        <div className="space-y-10">
            <div className="mx-auto max-w-2xl text-center">
                <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">Find Anime</h1>
                <p className="mt-2 text-sm text-zinc-500">Search the Jikan database to add to your list.</p>

                <form onSubmit={handleSubmit} className="mt-6 relative flex items-center">
                    <SearchIcon className="absolute left-4 h-5 w-5 text-zinc-400" />
                    <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="e.g., Naruto, Attack on Titan..."
                        className="h-14 w-full rounded-[5px] border border-zinc-200 bg-white pl-12 pr-4 text-base shadow-sm outline-none transition-all focus:border-zinc-400 focus:ring-4 focus:ring-zinc-100"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !query.trim()}
                        className="absolute right-2 h-10 rounded-[3px] bg-zinc-900 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-50"
                    >
                        Search
                    </button>
                </form>
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 text-zinc-500">
                    <Loader2 className="h-8 w-8 animate-spin" />
                    <p className="mt-4 text-sm font-medium">Searching Jikan API...</p>
                </div>
            ) : hasSearched ? (
                <div className="space-y-4">
                    <p className="text-sm font-medium text-zinc-700">
                        Found {results.length} results for &quot;{initialQuery}&quot;
                    </p>
                    {results.length > 0 ? (
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                            {results.map((anime) => (
                                <AnimeCard
                                    key={anime.mal_id}
                                    id={anime.mal_id}
                                    title={anime.title}
                                    imageUrl={anime.images?.jpg?.image_url}
                                    episodes={anime.episodes}
                                    score={anime.score}
                                    year={anime.year}
                                    onAdd={() => alert(`Added ${anime.title} to list!`)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-[5px] border border-zinc-200 bg-white p-12 text-center">
                            <p className="text-zinc-500">No anime found. Try a different search term.</p>
                        </div>
                    )}
                </div>
            ) : null}
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="py-20 text-center text-zinc-500">Loading search...</div>}>
            <SearchContent />
        </Suspense>
    );
}
