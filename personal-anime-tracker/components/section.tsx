import { ReactNode } from "react";

type SectionProps = {
    title: string;
    description?: string;
    className?: string;
    children: ReactNode;
};

export function Section({ title, description, className, children }: SectionProps) {
    return (
        <section className={className}>
            <div className="mb-3">
                <h2 className="text-lg font-semibold text-zinc-900">{title}</h2>
                {description ? (
                    <p className="mt-1 text-sm text-zinc-600">{description}</p>
                ) : null}
            </div>
            {children}
        </section>
    );
}