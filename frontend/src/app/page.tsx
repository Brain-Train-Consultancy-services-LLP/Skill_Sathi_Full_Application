import Workspace from "./workspace";
import type { Catalog } from "./catalog";

export const dynamic = "force-dynamic";

export default async function Home() {
  const origin = process.env.API_BASE_URL || "http://127.0.0.1:4000";
  let catalog: Catalog;
  try {
    const response = await fetch(new URL("/api/catalog", origin), {
      cache: "no-store",
      signal: AbortSignal.timeout(60000),
    });
    if (!response.ok) throw new Error(`Catalog API returned ${response.status}`);
    catalog = await response.json();
  } catch (error) {
    console.error("Unable to load SkillSaathi catalog", error);
    return (
      <main className="container">
        <h1>Career tracks are temporarily unavailable</h1>
        <p>Your saved progress is still in this browser.</p>
        <form action="/" method="get"><button type="submit">Try again</button></form>
      </main>
    );
  }
  return <Workspace {...catalog} />;
}
