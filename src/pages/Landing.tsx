import { Button } from "@/components/ui/button";
import { Feather, Scroll, ArrowRight, Upload, Edit3 } from "lucide-react";
import { Link } from "react-router-dom";
import { VerseMark } from "@/components/VerseMark";

const Landing = () => {
  return (
    <div className="min-h-screen bg-background font-literary overflow-hidden">
      {/* Header */}
      <header className="px-5 sm:px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between py-5 border-b">
          <div className="flex items-center gap-3">
            <VerseMark />
            <div>
              <h1 className="text-3xl leading-none font-semibold text-foreground">Verse</h1>
              <p className="text-sm leading-tight text-muted-foreground">A companion for poets</p>
            </div>
          </div>
          <span className="text-xs tracking-[0.18em] uppercase text-muted-foreground">Beta</span>
        </div>
      </header>

      {/* Hero Section */}
      <main className="px-5 pt-12 sm:pt-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Headline */}
          <div className="mb-8">
            <h2 className="text-[clamp(3.2rem,7.4vw,5.75rem)] font-normal tracking-[-0.04em] mb-6 leading-[0.94]">
              Refine Your
              <span className="block text-literary-sage">Poetic Voice</span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-lg mx-auto leading-snug text-balance">
              A gentle companion that helps you explore the edges of your style,
              guided by the masters of language
            </p>
          </div>

          {/* Poetic Quote */}
          <div className="mb-9 mx-auto before:block before:mx-auto before:w-12 before:mb-6 before:border-t before:border-literary-sage/50">
            <blockquote className="text-xl sm:text-2xl text-literary-ink leading-snug">
              “The best words in the best order”
            </blockquote>
            <cite className="text-[0.75rem] tracking-[0.14em] uppercase not-italic text-muted-foreground mt-2 block">
              Samuel Taylor Coleridge
            </cite>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-7">
            <Button asChild size="lg" className="text-lg w-52 h-12 group">
              <Link to="/write">
                Begin Writing
                <ArrowRight className="ml-2 motion-safe:group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg w-52 h-12 group">
              <Link to="/write?upload=true">
                <Upload className="mr-1 motion-safe:group-hover:-translate-y-0.5 transition-transform" />
                Upload a Poem
              </Link>
            </Button>
          </div>

          <p className="max-w-xl mx-auto mb-14 text-[0.96rem] leading-snug text-pretty text-muted-foreground">
            Your poems stay on this device, in this browser. There are no accounts or cloud backups.
            Save your drafts and regularly export a backup from My Collection. Clearing browser data
            can permanently erase saved work. Anyone using this same browser profile can access your saved poems.
          </p>

          {/* Feature Highlights */}
          <div className="grid md:grid-cols-3 gap-9 border-t pt-10 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Feather className="h-6 w-6 stroke-[1.4] text-literary-sage" />
              </div>
              <h3 className="font-semibold text-xl mb-1">Writing Examples</h3>
              <p className="text-muted-foreground text-balance">
                Explore local writing examples for rhythm, rhyme, and tone
              </p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Scroll className="h-6 w-6 stroke-[1.4] text-literary-sage" />
              </div>
              <h3 className="font-semibold text-xl mb-1">Master Voices</h3>
              <p className="text-muted-foreground text-balance">
                Learn from Dickinson, Rimbaud, Ocean Vuong, and other legendary poets
              </p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Edit3 className="h-6 w-6 stroke-[1.4] text-literary-sage" />
              </div>
              <h3 className="font-semibold text-xl mb-1">Your Voice</h3>
              <p className="text-muted-foreground text-balance">
                Example-based prompts you choose to apply, without automatic changes to your writing
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto mt-14 py-9 border-t">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-lg mb-1">
            “I dwell in Possibility”
          </p>
          <p className="text-sm text-muted-foreground">
            Emily Dickinson
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
