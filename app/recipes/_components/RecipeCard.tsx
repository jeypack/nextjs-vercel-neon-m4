"use client";

import {
  CalendarPlus,
  Clock3,
  Eye,
  Globe2,
  Lock,
  Pencil,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type {RecipeListItem} from "@/app/recipes/_lib/types";
import {useModal} from "@/app/_context/ModalContext";
import AddToMealPlanDialog from "@/app/meal-plan/_components/AddToMealPlanDialog";

interface RecipeCardProps {
  recipe: RecipeListItem;
}

const iconButtonClass =
  "inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-emerald-700 transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:text-emerald-400 dark:hover:bg-emerald-950";

function getDifficultyLabel(difficulty: RecipeListItem["difficulty"]) {
  if (difficulty === "EASY") {
    return "Einfach";
  }

  if (difficulty === "HARD") {
    return "Anspruchsvoll";
  }

  return "Mittel";
}

export default function RecipeCard({recipe}: RecipeCardProps) {
  const {open, close} = useModal();

  return (
    <article className="overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:border-emerald-300 hover:shadow-sm dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-emerald-800">
      <div className="relative h-30 bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
        {recipe.imageUrl ? (
          <Link
            href={`/recipes/${recipe.id}`}
            title="Details ansehen"
            aria-label="Details ansehen"
            scroll={false}
          >
            <Image
              src={recipe.imageUrl}
              alt=""
              fill
              sizes="(min-width: 1280px) 320px, (min-width: 640px) 45vw, 100vw"
              className="object-cover overflow-hidden"
            />
          </Link>
        ) : (
          <div className="flex h-full items-center justify-center bg-linear-to-br from-emerald-50 to-neutral-100 text-emerald-700 dark:from-emerald-950 dark:to-neutral-900 dark:text-emerald-300">
            <UtensilsCrossed className="size-6" />
          </div>
        )}

        <span className="absolute top-2 left-2 inline-flex max-w-[75%] items-center gap-1 truncate rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 backdrop-blur-sm dark:bg-neutral-950/80 dark:text-emerald-300">
          {recipe.isPublic ? (
            <Globe2 className="size-3 shrink-0" />
          ) : (
            <Lock className="size-3 shrink-0" />
          )}
          <span className="truncate">{recipe.categoryName}</span>
        </span>
      </div>

      <div className="flex items-center gap-2 px-3 py-2">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-neutral-950 dark:text-white">
            {recipe.title}
          </h3>
          <p className="mt-0.5 flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
            <span className="inline-flex items-center gap-1">
              <Clock3 className="size-3.5" />
              {recipe.prepTime} Min.
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="size-3.5" />
              {recipe.servings}
            </span>
            <span className="truncate">
              {getDifficultyLabel(recipe.difficulty)}
            </span>
          </p>
        </div>

        <div className="flex shrink-0 items-center">
          <Link
            href={`/recipes/${recipe.id}`}
            title="Ansehen"
            aria-label="Ansehen"
            className={iconButtonClass}
          >
            <Eye className="size-4" />
          </Link>
          {recipe.canEdit && (
            <Link
              href={`/recipes/${recipe.id}/edit`}
              title="Bearbeiten"
              aria-label="Bearbeiten"
              scroll={false}
              className={iconButtonClass}
            >
              <Pencil className="size-4" />
            </Link>
          )}
          <button
            type="button"
            title="Meal-Plan"
            aria-label="Meal-Plan"
            className={`${iconButtonClass} cursor-pointer`}
            onClick={() => {
              open(
                `${recipe.title} zum Wochenplan hinzufügen`,
                <AddToMealPlanDialog recipeId={recipe.id} onCancel={close} />,
              );
            }}
          >
            <CalendarPlus className="size-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
