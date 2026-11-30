import RecipeFiltersForm from "@/app/recipes/_components/RecipeFiltersForm";
import CategoryFilter from "@/app/recipes/_components/CategoryFilter";
import type {
  RecipeFilters,
  RecipeCategoryOption,
} from "@/app/recipes/_lib/types";

export default function FilterSection({
  filters,
  categoryFilterItems,
  canViewPrivateRecipes,
  makeFilterHref,
}: {
  filters: RecipeFilters;
  categoryFilterItems: RecipeCategoryOption[];
  canViewPrivateRecipes: boolean;
  makeFilterHref: (nextFilters: Partial<RecipeFilters>) => string;
}) {
  return (
    <section className="flex justify-start items-center gap-4 mt-10">
      <RecipeFiltersForm
        filters={filters}
        canViewPrivateRecipes={canViewPrivateRecipes}
      />

      <CategoryFilter
        categoryFilterItems={categoryFilterItems}
        filters={filters}
        makeFilterHref={makeFilterHref}
      />
    </section>
  );
}
