"use client";

import Image from "next/image";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {useModal} from "@/app/_context/ModalContext";
import {useActionState, useEffect} from "react";
import {Clock3, Sparkles, Trash2, UtensilsCrossed} from "lucide-react";
import ChoseRecipeDialog from "@/app/meal-plan/_components/ChoseRecipeDialog";
import {deleteMealPlanEntry} from "@/app/meal-plan/_lib/actions";
import type {
  MealPlanFormState,
  MealPlanCardProps,
} from "@/app/meal-plan/_lib/types";

const initialState: MealPlanFormState = {};

function MessageText({state}: {state: MealPlanFormState}) {
  if (!state.message) {
    return null;
  }

  return (
    <p
      className={
        state.success
          ? "text-xs text-emerald-700 dark:text-emerald-400"
          : "text-xs text-red-600 dark:text-red-400"
      }
      role="status"
    >
      {state.message}
    </p>
  );
}

export default function MealPlanCard({
  slotDate,
  mealType,
  mealTitle,
  entry,
  recipeOptions,
}: MealPlanCardProps) {
  const router = useRouter();
  const {open: openModal, close} = useModal();
  const [deleteState, deleteAction, deletePending] = useActionState(
    deleteMealPlanEntry,
    initialState,
  );

  useEffect(() => {
    if (deleteState.success) {
      router.refresh();
    }
  }, [deleteState.success, router]);

  const isBusy = deletePending;

  return (
    <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950/40">
      <div className="flex items-center justify-between gap-3 px-3 pt-3">
        <div className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-400">
          <Clock3 size={12} aria-hidden="true" />
          {mealTitle}
        </div>
        {entry ? (
          <form action={deleteAction}>
            <input type="hidden" name="id" value={entry.id} />
            <button
              type="submit"
              disabled={isBusy}
              aria-label="Rezept aus dem Wochenplan entfernen"
              className="inline-flex items-center text-xs text-red-400 hover:animate-pulse disabled:opacity-50"
            >
              <Trash2 size={14} aria-hidden="true" />
            </button>
            <MessageText state={deleteState} />
          </form>
        ) : null}
      </div>

      {entry ? (
        <div className="relative mt-2 h-21 w-full overflow-hidden bg-neutral-200 dark:bg-neutral-800">
          <Link
            href={`/recipes/${entry.recipe.id}`}
            aria-label={`Rezept ${entry.recipe.title} ansehen`}
            className="group absolute inset-0"
          >
            {entry.recipe.imageUrl ? (
              <Image
                src={entry.recipe.imageUrl}
                alt=""
                fill
                sizes="(min-width: 1280px) 288px, (min-width: 768px) 32vw, 100vw"
                className="object-cover"
              />
            ) : (
              <span className="flex size-full items-center justify-center text-neutral-400">
                <UtensilsCrossed size={20} aria-hidden="true" />
              </span>
            )}
            <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-3 pb-0.5 pt-6 text-sm/4.5 font-semibold text-white">
              {entry.recipe.title}
            </span>
            {entry.recipe.description ? (
              <span className="pointer-events-none absolute inset-0 flex items-center bg-black/75 px-3 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="line-clamp-3 text-xs leading-4">
                  {entry.recipe.description}
                </span>
              </span>
            ) : null}
          </Link>
        </div>
      ) : (
        <div className="mt-2 h-25 w-full p-2">
          <button
            onClick={() => {
              openModal(
                "Rezept zum Wochenplan hinzufügen",
                <ChoseRecipeDialog
                  slotDate={slotDate}
                  mealType={mealType}
                  recipeOptions={recipeOptions}
                  onCancel={close}
                />,
              );
            }}
            type="button"
            disabled={isBusy}
            className="flex size-full cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-neutral-300 px-3 py-2 text-center dark:border-neutral-700"
          >
            <Sparkles
              size={16}
              className="text-neutral-400"
              aria-hidden="true"
            />
            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              Rezept wählen
            </p>
            <MessageText state={deleteState} />
          </button>
        </div>
      )}
    </div>
  );
}
