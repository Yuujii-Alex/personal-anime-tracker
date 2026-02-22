export function Hero() {
    return (
        <section className="rounded-[5px] border border-zinc-200 bg-white p-6 shadow-sm sm:p-7">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
                Personal Anime Tracker
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
                Keep your anime progress clean and organized
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-zinc-600 sm:text-base">
                Search titles, save what you are currently watching, and update episodes in a few clicks.
                Built for a fast personal workflow with minimal UI noise.
            </p>
        </section>
    );
}