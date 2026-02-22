import Image from "next/image";
import { Plus } from "lucide-react";

export type AnimeStatus = "watching" | "completed" | "dropped" | "plan_to_watch" | null;

interface AnimeCardProps {
    id: number;
    title: string;
    imageUrl: string;
    episodes?: number | null;
    score?: number | null;
    year?: number | null;
    status?: AnimeStatus;
    progress?: number;
    onAdd?: () => void;
    onUpdateProgress?: () => void;
}

export function AnimeCard({
    title,
    imageUrl,
    episodes,
    score,
    year,
    status,
    progress = 0,
    onAdd,
    onUpdateProgress,
}: AnimeCardProps) {
    return (
        <div className="group relative flex flex-col overflow-hidden rounded-[5px] border border-zinc-200 bg-white shadow-sm transition-all hover:shadow-md">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-100">
                <Image
                    src={imageUrl}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {score && (
                    <div className="absolute right-2 top-2 rounded-[3px] bg-black/70 px-1.5 py-0.5 text-xs font-medium text-white backdrop-blur-md">
                        ★ {score}
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col p-3">
                <h3 className="line-clamp-2 text-sm font-semibold leading-tight text-zinc-900" title={title}>
                    {title}
                </h3>
                <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
                    {year && <span>{year}</span>}
                    {year && episodes && <span>•</span>}
                    {episodes ? <span>{episodes} EPS</span> : <span>? EPS</span>}
                </div>

                <div className="mt-auto pt-3">
                    {!status ? (
                        <button
                            onClick={onAdd}
                            className="flex w-full items-center justify-center gap-1.5 rounded-[5px] bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
                        >
                            <Plus className="h-3.5 w-3.5" />
                            Add to List
                        </button>
                    ) : (
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex flex-1 flex-col gap-1">
                                <div className="flex items-center justify-between text-xs font-medium text-zinc-700">
                                    <span>Progress</span>
                                    <span>{progress} / {episodes || "?"}</span>
                                </div>
                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                                    <div
                                        className="h-full bg-zinc-900 transition-all"
                                        style={{ width: `${episodes ? (progress / episodes) * 100 : 0}%` }}
                                    />
                                </div>
                            </div>
                            <button
                                onClick={onUpdateProgress}
                                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[5px] border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
                                title="+1 Episode"
                            >
                                <Plus className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
