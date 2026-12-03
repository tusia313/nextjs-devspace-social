import { NextResponse } from "next/server";
//route.ts zamiast page.tsx: Plik route.ts obsługuje czyste zapytania HTTP i zwraca dane (np. JSON), a nie widok HTML. Nie możesz mieć page.tsx i route.ts w tym samym folderze.
export interface Post {
    title: string;
    slug: string;
    content: string;
}

const posts: Post[] = [
    {
    title: "Why Server Components Changed How I Build React Apps",
    slug: "server-components-react",
    content:
      "Moving data fetching to the server means less JavaScript shipped to the browser and faster initial page loads.",
  },
  {
    title: "Tailwind CSS Without the Headache",
    slug: "tailwind-css-tips",
    content:
      "Once you learn spacing, flex, and design tokens in globals.css, utility classes read like plain English.",
  },
  {
    title: "Coffee, TypeScript & Late-Night Debugging",
    slug: "coffee-typescript-debugging",
    content:
      "Strict types catch half of your bugs before you even hit save. The other half just need a good cup of coffee.",
  },
]
//Nazwa funkcji = metoda HTTP: Eksportujesz funkcję o nazwie GET, POST, PUT lub DELETE — Next.js sam rozpoznaje, jak obsłużyć dany typ zapytania.
//NextResponse.json(posts): Zamienia tablicę na JSON, automatycznie ustawia nagłówek Content-Type: application/json i zwraca status 200 OK.
export async function GET() {
    return NextResponse.json(posts);
}