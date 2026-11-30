import IngredientInput from "@/app/cook/_components/IngredientInput";
import {
  getIngredientNames,
  getPantryIngredientNamesForUser,
} from "@/app/cook/_lib/queries";
import {
  getRecipeCreateCategoryOptions,
  getUnitNamesForRecipes,
} from "@/app/recipes/_lib/queries";
import {getCurrentUser} from "@/lib/auth/session";

export const metadata = {
  title: "Kochen mit Resten",
  description: "Finde Rezepte basierend auf den Zutaten, die du bereits hast",
};

export default async function CookPage() {
  const user = await getCurrentUser();

  const [
    ingredientNames,
    pantryIngredientNames,
    categories,
    unitNames,
  ] = await Promise.all([
    getIngredientNames(),
    user
      ? getPantryIngredientNamesForUser(user.id)
      : Promise.resolve<string[]>([]),
    getRecipeCreateCategoryOptions(),
    getUnitNamesForRecipes(),
  ]);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:py-16">
      <section className="mb-8 max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Bewusst kochen. <span className="text-emerald-600 block sm:inline">Weniger verschwenden.</span>
        </h1>
      </section>

      <IngredientInput
        ingredientNames={ingredientNames}
        pantryIngredientNames={pantryIngredientNames}
        categories={categories}
        unitNames={unitNames}
        userId={user?.id ?? null}
      />
    </main>
  );
}