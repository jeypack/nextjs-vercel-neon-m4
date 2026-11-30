export default function RecipesLoading() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:py-16">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="hidden h-9 w-56 animate-pulse rounded bg-neutral-200 sm:block dark:bg-neutral-800" />
        <div className="h-11 w-full animate-pulse rounded-xl bg-neutral-200 sm:w-48 dark:bg-neutral-800" />
      </div>

      <section className="mt-10 flex items-center justify-start gap-4">
        <div className="p-3 space-y-4 sm:w-3xs">
          <div className="flex flex-col items-center justify-start gap-4 sm:flex-row">
            {Array.from({length: 3}).map((_, index) => (
              <div
                key={index}
                className="h-12 w-12 animate-pulse rounded-full border border-neutral-200 bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800"
              />
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 pb-2 md:mt-0">
          {Array.from({length: 5}).map((_, index) => (
            <div
              key={index}
              className="h-10 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800"
              style={{width: `${60 + index * 15}px`}}
            />
          ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <div>
            <div className="h-6 w-32 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
            <div className="mt-1 h-4 w-48 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
          </div>
          <div className="h-4 w-20 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({length: 6}).map((_, index) => (
            <article
              key={index}
              className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div className="relative h-30 animate-pulse bg-neutral-200 dark:bg-neutral-800" />

              <div className="flex items-center gap-2 px-3 py-2">
                <div className="min-w-0 flex-1">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-3 w-16 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
                    <div className="h-3 w-10 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
                    <div className="h-3 w-20 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-0">
                  {Array.from({length: 3}).map((__, buttonIndex) => (
                    <div
                      key={buttonIndex}
                      className="size-8 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-800"
                    />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
