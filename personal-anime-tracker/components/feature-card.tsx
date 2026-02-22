import Link from "next/link";

type FeatureCardProps = {
    title: string;
    description: string;
    href: string;
    cta: string;
};

export function FeatureCard({ title, description, href, cta }: FeatureCardProps) {
    return (
        <article className="rounded-[5px] border border-zinc-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-zinc-900">{title}</h3>
            <p className="mt-2 text-sm text-zinc-600">{description}</p>
            <Link
                href={href}
                className="mt-4 inline-flex rounded-[5px] border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100"
            >
                {cta}
            </Link>
        </article>
    );
}