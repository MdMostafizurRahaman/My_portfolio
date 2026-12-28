import { Link } from "wouter";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-start justify-center px-5">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 text-lg text-muted-foreground">This address does not match any page on the site.</p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center rounded-md bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Go to the home page
      </Link>
    </main>
  );
}
