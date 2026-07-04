import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] bg-hero-gradient flex items-center justify-center px-6 text-center">
      <div>
        <div className="font-script text-7xl text-gradient-gold">Oops</div>
        <h1 className="mt-4 font-display text-4xl text-foreground">This scoop melted away</h1>
        <p className="mt-3 text-muted-foreground max-w-sm mx-auto">
          The page you’re looking for doesn’t exist. Let’s get you back to something delicious.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-primary text-primary-foreground px-7 py-3 font-medium hover:opacity-90 transition"
          >
            Back home
          </Link>
          <Link
            href="/menu"
            className="rounded-full border border-caramel/40 px-7 py-3 text-foreground hover:bg-cream/60 transition"
          >
            See the menu
          </Link>
        </div>
      </div>
    </main>
  );
}
