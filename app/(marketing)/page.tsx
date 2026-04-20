import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-24">
      <h1
        className="font-display text-5xl leading-tight tracking-tight sm:text-6xl"
        style={{ fontFamily: "var(--font-fraunces)" }}
      >
        Pass CIRO exams on the first attempt.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-white/80 sm:text-xl">
        The judgment gym for Canada&rsquo;s new exam era. Built for the
        scenario-based format the CSC never prepared you for.
      </p>
      <div className="mt-10">
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center rounded-md px-6 py-3 text-base font-semibold text-black transition hover:opacity-90"
          style={{ backgroundColor: "#00C853" }}
        >
          Take the free diagnostic
        </Link>
      </div>
      <p className="mt-8 text-sm text-white/60">
        Launching soon. CIRE first. RSE, IFC, LLQP, and BC Mortgage Broker to
        follow.
      </p>
    </main>
  );
}
