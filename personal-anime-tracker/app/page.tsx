import { AnimeCard } from "@/components/anime-card";
import { Play, CheckCircle2 } from "lucide-react";

// Mock data for the dashboard until Supabase is connected
const mockWatching = [
  {
    id: 52991,
    title: "Sousou no Frieren",
    imageUrl: "https://cdn.myanimelist.net/images/anime/1015/138006.jpg",
    episodes: 28,
    score: 9.14,
    year: 2023,
    status: "watching" as const,
    progress: 12,
  },
  {
    id: 5114,
    title: "Fullmetal Alchemist: Brotherhood",
    imageUrl: "https://cdn.myanimelist.net/images/anime/1208/94745.jpg",
    episodes: 64,
    score: 9.1,
    year: 2009,
    status: "watching" as const,
    progress: 45,
  }
];

const mockCompleted = [
  {
    id: 9253,
    title: "Steins;Gate",
    imageUrl: "https://cdn.myanimelist.net/images/anime/1935/127974.jpg",
    episodes: 24,
    score: 9.07,
    year: 2011,
    status: "completed" as const,
    progress: 24,
  }
];

export default function Dashboard() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">My Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500">Track your anime progress and manage your lists.</p>
      </div>

      <section>
        <div className="mb-4 flex items-center gap-2">
          <Play className="h-5 w-5 text-zinc-900" />
          <h2 className="text-lg font-medium text-zinc-900">Currently Watching</h2>
          <span className="ml-2 rounded-full bg-zinc-200 px-2 py-0.5 text-xs font-medium text-zinc-700">
            {mockWatching.length}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {mockWatching.map((anime) => (
            <AnimeCard key={anime.id} {...anime} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-zinc-900" />
          <h2 className="text-lg font-medium text-zinc-900">Completed</h2>
          <span className="ml-2 rounded-full bg-zinc-200 px-2 py-0.5 text-xs font-medium text-zinc-700">
            {mockCompleted.length}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {mockCompleted.map((anime) => (
            <AnimeCard key={anime.id} {...anime} />
          ))}
        </div>
      </section>
    </div>
  );
}
