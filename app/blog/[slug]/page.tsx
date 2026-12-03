import Link from "next/link";
import { notFound } from "next/navigation";
import { Post } from "@/app/api/content/route";

// Next.js wywołuje tę funkcję podczas budowania aplikacji, żeby z góry wygenerować
// gotowe pliki HTML dla każdego sluga zwróconego z API
export async function generateStaticParams() {
    const posts: Post[] = await fetch("http://localhost:3000/api/content").then((res) => res.json())
    return posts.map((post) => ({
        slug: post.slug,
    }))
}
// 7. Interfejs opisujący propsy, które Next.js przekazuje do komponentu strony.
//    W nowym Next.js "params" (parametry z adresu URL) przychodzą jako Promise (obietnica).
interface Props {
    params: Promise<{
        slug: string;
    }>;
}
// 8. Główny komponent strony (musi być "export default"). Jest "async", bo to Server Component,
//    w którym możemy bezpośrednio używać "await". Od razu wyciąga "params" z obiektu propsów.
export default async function BlockPostPage({ params }: Props) {
    const { slug } = await params;
    const posts: Post[] = await fetch(`http://localhost:3000/api/content`)
        .then((res) => res.json())
    const post = posts.find((post) => post.slug === slug);

    if (!post) {
        notFound();
    }

    return (
        <section className="mx-auto max-w-2xl">
      <Link href="/blog"
        className="mb-6 inline-block text-sm font-medium text-ink-muted transition-colors hover:text-brand"
      >← Back to all posts</Link>
      <article className="coffee-card items-start p-8 text-left">
        <span className="card-badge">Blog Post</span>
        <h1 className="mt-6 text-3xl font-bold">{post.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          {post.content}
        </p>
      </article>
    </section>
    );
}