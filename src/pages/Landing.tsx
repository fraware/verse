import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { VerseMark } from "@/components/VerseMark";

export default function Landing() {
  return (
    <main className="min-h-svh flex flex-col items-center justify-center px-6 py-12 text-center">
      <header className="flex flex-col items-center gap-4">
        <VerseMark />
        <h1 className="text-6xl sm:text-7xl leading-none tracking-[-0.04em]">Verse</h1>
      </header>

      <nav aria-label="Writing" className="mt-10 flex flex-col sm:flex-row gap-3">
        <Button asChild size="lg" className="h-12 w-48 text-lg">
          <Link to="/write">Begin Writing</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="h-12 w-48 text-lg">
          <Link to="/write?upload=true">Upload a Poem</Link>
        </Button>
      </nav>

      <p className="mt-10 max-w-md text-base leading-snug text-balance text-muted-foreground">
        Poems are saved only in this browser profile. Anyone using it has access.
        Export a backup from My Collection before clearing browser data.
      </p>
    </main>
  );
}
