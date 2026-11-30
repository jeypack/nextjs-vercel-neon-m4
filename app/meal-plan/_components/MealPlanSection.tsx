"use client";

import {Disclosure, DisclosureButton, DisclosurePanel} from "@headlessui/react";
import {ChevronDown} from "lucide-react";
import type {MealType} from "@/lib/generated/prisma/client";
import type {VisibleDaysSectionProps} from "@/app/meal-plan/_lib/types";
import MealPlanCard from "@/app/meal-plan/_components/MealPlanCard";
import {panelClass} from "@/app/_lib/tailwind";

const mealTypes: Array<{key: MealType; title: string}> = [
  {key: "BREAKFAST", title: "Frühstück"},
  {key: "LUNCH", title: "Mittagessen"},
  {key: "DINNER", title: "Abendessen"},
];

export default function MealPlanSection({
  visibleDays,
  mealMap,
  recipeOptions,
}: VisibleDaysSectionProps) {
  return (
    <section className="space-y-4 p-2">
      {visibleDays.map(({date, isoKey, isToday}) => (
        <Disclosure
          as="article"
          key={isoKey}
          defaultOpen
          className={`${panelClass} overflow-hidden`}
        >
          {({open}) => (
            <>
              <DisclosureButton
                className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left ${
                  isToday
                    ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200"
                    : "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200"
                } ${open ? "rounded-t-2xl" : "rounded-2xl"}`}
              >
                <span>
                  <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.08em]">
                    {new Intl.DateTimeFormat("de-DE", {weekday: "short"}).format(
                      date,
                    )}
                  </span>
                  <span className="mt-1 block text-lg font-bold leading-none">
                    {new Intl.DateTimeFormat("de-DE", {day: "numeric"}).format(
                      date,
                    )}
                  </span>
                </span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 transition-transform ${
                    open ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </DisclosureButton>

              <DisclosurePanel className="p-3">
                <div className="space-y-3">
                  {mealTypes.map((meal) => {
                    const entry = mealMap.get(`${isoKey}:${meal.key}`);

                    return (
                      <MealPlanCard
                        key={`${isoKey}-${meal.key}`}
                        slotDate={isoKey}
                        mealType={meal.key}
                        mealTitle={meal.title}
                        entry={entry ?? null}
                        recipeOptions={recipeOptions}
                      />
                    );
                  })}
                </div>
              </DisclosurePanel>
            </>
          )}
        </Disclosure>
      ))}
    </section>
  );
}
