import Link from "next/link";
import Emblem from "@/components/Emblem";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-5 py-28 text-center">
      <Emblem uid="nf" compact className="h-24 w-24" />
      <h1 className="display lit mt-8 text-4xl sm:text-5xl">This road doesn’t go anywhere</h1>
      <p className="mt-4 leading-relaxed text-dim">
        The page you were looking for isn’t here.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-flame text-sm">
          Back to the start
        </Link>
        <Link href="/gather" className="btn btn-ghost text-sm">
          Bible Study
        </Link>
      </div>
    </section>
  );
}
