import type { Metadata } from "next";
//

export const metadata: Metadata = {
    title: "About DevSpace Social",
    description: "Learn more about DevSpace Social, a full-stack social networking app built with Next.js.",
};

export default function AboutPage() {
    return (
        <section className="mx-auto flex min-h-[65vh] max-w-2xl items-center justify-center">
            <article className="coffee-card items-start text-left">
                <span className="card-badge">Static Page</span>
                <h1 className="mt-6 text-3xl font-bold py-4">About DevSpace Social</h1>

                <p className="mt-4 text-base text-ink-muted">
                    We are a community-driven social platform built to bring developers
                    together — share ideas, follow fellow builders, and grow your network
                    over a good cup of coffee.
                </p>
            </article>
        </section>
    );
}