import Image from "next/image";

const docsUrl = "https://andrewx24.github.io/Docassay/";
const quickstartUrl = "https://andrewx24.github.io/Docassay/guides/quickstart";
const repoUrl = "https://github.com/Andrewx24/Docassay";

const steps = [
  {
    title: "Label",
    body: "Label 10–30 of your own documents in YAML. docassay label drafts the file for you.",
  },
  {
    title: "Run",
    body: "Run any parser through an adapter and get a scorecard.",
  },
  {
    title: "Check",
    body: "Baseline today's scores and check them on every pull request.",
  },
  {
    title: "Verify",
    body: "Verify extracted values against their cited source spans in production.",
  },
] as const;

const metrics = [
  {
    name: "Tables",
    detail: "The header, the shape, or a labeled cell does not match.",
  },
  {
    name: "Text",
    detail: "A text_contains string is missing.",
  },
  {
    name: "Reading order",
    detail: "A reading-order pair is reversed or one side is missing.",
  },
  {
    name: "Fields",
    detail: "An extracted field is missing or not equal to the label.",
  },
  {
    name: "Chunks",
    detail:
      "A chunk breaks a token bound, splits a protected table, or loses a heading path.",
  },
] as const;

/**
 * Marketing homepage. Static copy only; the page does not call either package.
 *
 * Example:
 *   The route renders the label, run, check, and verify loop.
 */
export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <a className="font-serif text-xl tracking-tight" href="#content">
            docassay
          </a>
          <nav aria-label="Primary" className="flex gap-5 text-sm">
            <a className="underline decoration-line underline-offset-4 hover:decoration-ink" href={docsUrl}>
              Docs
            </a>
            <a className="underline decoration-line underline-offset-4 hover:decoration-ink" href={repoUrl}>
              GitHub
            </a>
          </nav>
        </div>
      </header>
      <main id="content" className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-pine">
          Pre-alpha
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-6xl">
          pytest for document ingestion
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">
          Score any document parser against your own labeled documents, catch
          regressions in CI, and verify that extracted values match their
          sources.
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          docassay never parses documents itself. It judges the parsers you
          already use.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            className="inline-flex items-center justify-center bg-pine px-5 py-3 text-paper hover:bg-ink"
            href={docsUrl}
          >
            Read the docs
          </a>
          <a
            className="inline-flex items-center justify-center border border-ink px-5 py-3 hover:bg-ink hover:text-paper"
            href={repoUrl}
          >
            View on GitHub
          </a>
        </div>

        <section aria-labelledby="install-heading" className="mt-12">
          <h2 id="install-heading" className="font-serif text-2xl">
            Install
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Nothing is published to PyPI or npm yet. These are the commands
            those packages will use.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="border border-line bg-white p-4">
              <h3 className="text-sm font-medium">Python 3.10+</h3>
              <pre className="mt-3 overflow-x-auto bg-ink px-3 py-2 text-sm text-paper">
                <code>pip install docassay</code>
              </pre>
            </div>
            <div className="border border-line bg-white p-4">
              <h3 className="text-sm font-medium">Node 18+</h3>
              <pre className="mt-3 overflow-x-auto bg-ink px-3 py-2 text-sm text-paper">
                <code>npm install docassay</code>
              </pre>
            </div>
          </div>
        </section>

        <section aria-labelledby="why-heading" className="mt-16 border-t border-line pt-12">
          <h2 id="why-heading" className="font-serif text-3xl">
            Parser quality is usually a guess
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed">
            Teams pick a PDF parser by eyeballing a few files, then ship and
            hope. When a vendor updates a model or someone tweaks a chunker,
            tables quietly turn into digit soup and retrieval gets worse with
            no error. docassay makes ingestion quality measurable and testable.
          </p>
        </section>

        <section aria-labelledby="loop-heading" className="mt-16">
          <h2 id="loop-heading" className="font-serif text-3xl">
            Label, run, check, verify
          </h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-line pt-4">
                <p className="font-mono text-sm text-pine">0{index + 1}</p>
                <h3 className="mt-1 font-serif text-2xl">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="scorecard-heading" className="mt-16">
          <h2 id="scorecard-heading" className="font-serif text-3xl">
            What a scorecard covers
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed">
            Each metric is a number from 0 to 1: the share of labeled checks
            that passed. A metric that no golden file labels is a dash.
          </p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {metrics.map((metric) => (
              <div key={metric.name} className="border border-line bg-white p-4">
                <dt className="font-serif text-xl">{metric.name}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">
                  {metric.detail}
                </dd>
              </div>
            ))}
          </dl>
          <figure className="mt-8">
            <Image
              src="/golden-scorecard.png"
              alt="Terminal scorecard from docassay 0.0.0 on 20 documents. The file parser scores tables 0.88, text 0.98, order 1.00, and overall 0.96. Fields and chunks are dashes."
              width={1720}
              height={640}
              className="h-auto w-full border border-line"
              priority
            />
            <figcaption className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              Scorecard from the public golden set, scored by the file adapter
              on the committed parses. Docling, LlamaParse, and Reducto are
              not in this result.
            </figcaption>
          </figure>
          <p className="mt-6">
            <a
              className="underline decoration-line underline-offset-4 hover:decoration-ink"
              href={quickstartUrl}
            >
              Read the quickstart
            </a>
          </p>
        </section>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-wrap gap-x-6 gap-y-2 px-5 py-6 text-sm text-muted">
          <p>docassay</p>
          <p>Apache-2.0</p>
          <a className="underline decoration-line underline-offset-4 hover:decoration-ink" href={repoUrl}>
            GitHub
          </a>
          <a className="underline decoration-line underline-offset-4 hover:decoration-ink" href={docsUrl}>
            Docs
          </a>
        </div>
      </footer>
    </>
  );
}
