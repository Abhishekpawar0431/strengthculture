import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col justify-center pt-24">
      <p className="label">Page not found</p>
      <h1 className="display h-xl mt-6 max-w-[12ch]">This page didn&apos;t make the cut.</h1>
      <p className="mt-6 max-w-md text-mute">The link may be old or mistyped. Everything else is on the home page.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Back to home</Link>
        <Link href="/#membership" className="btn btn-outline">See memberships</Link>
      </div>
    </section>
  );
}
