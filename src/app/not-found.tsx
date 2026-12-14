import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="font-mono text-sm text-brand-600">404</p>
      <h1 className="mt-2 text-2xl font-bold">This vehicle has driven off</h1>
      <p className="mt-2 text-slate-600">It may have been sold or the link is wrong.</p>
      <Link href="/vehicles" className="btn-primary mt-6">Browse available vehicles</Link>
    </div>
  );
}
