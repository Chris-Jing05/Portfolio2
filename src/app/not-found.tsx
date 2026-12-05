import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col justify-center pt-28">
      <p className="eyebrow text-muted">Error 404</p>
      <h1 className="text-display mt-4 text-[clamp(3rem,10vw,9rem)]">Page not found.</h1>
      <p className="mt-6 max-w-md text-lg text-muted">The page you&apos;re looking for has moved or never existed.</p>
      <div className="mt-10">
        <ButtonLink href="/">Back home</ButtonLink>
      </div>
    </section>
  );
}
