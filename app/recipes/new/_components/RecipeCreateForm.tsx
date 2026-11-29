"use client";

import {useActionState, useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import FilterCombobox from "@/app/_components/FilterCombobox";
import {createRecipe} from "@/app/recipes/_lib/actions";
import type {
  RecipeCreateFormProps,
  RecipeCreateFormState,
  RecipeFormInitialValues,
} from "@/app/recipes/_lib/types";
import {
  emeralInputClass,
  labelEmeralClass,
  primaryButton,
  secondaryButton,
  emeraldButton,
} from "@/app/_lib/tailwind";
import ListBox from "@/app/_components/ListBox";
import Image from "next/image";
import useImagePreview from "@/app/_hooks/useImagePreview";

type IngredientRow = {
  id: string;
  name: string;
  amount: string;
  unit: string;
  notes: string;
};

const initialState: RecipeCreateFormState = {};

function createIngredientRows(
  initialValues?: RecipeFormInitialValues,
): IngredientRow[] {
  if (initialValues?.ingredients.length) {
    return initialValues.ingredients.map((ingredient, index) => ({
      id: `ingredient-row-${index + 1}`,
      name: ingredient.name,
      amount: ingredient.amount?.toString() ?? "",
      unit: ingredient.unit,
      notes: ingredient.notes,
    }));
  }

  return [
    {
      id: "ingredient-row-1",
      name: "",
      amount: "",
      unit: "",
      notes: "",
    },
  ];
}

function ErrorText({messages}: {messages?: string[]}) {
  if (!messages?.length) {
    return null;
  }

  return (
    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
      {messages.join(", ")}
    </p>
  );
}

export default function RecipeCreateForm({
  categories,
  ingredientNames,
  unitNames,
  initialValues,
}: RecipeCreateFormProps) {
  const router = useRouter();
  const [comboboxResetKey, setComboboxResetKey] = useState(0);
  const [state, formAction, pending] = useActionState(
    createRecipe,
    initialState,
  );
  const {previewUrl, inputRef, handleFileChange, resetPreview} =
    useImagePreview();

  const [ingredientRows, setIngredientRows] = useState<IngredientRow[]>(() =>
    createIngredientRows(initialValues),
  );

  const [nextRowNumber, setNextRowNumber] = useState(
    () => ingredientRows.length + 1,
  );

  const [listBoxResetKey, setListBoxResetKey] = useState(0);

  useEffect(() => {
    if (!state.success || !state.recipeId) {
      return;
    }

    router.push(`/recipes/${state.recipeId}`);
  }, [router, state.recipeId, state.success]);

  useEffect(() => {
    if (!state.submittedIngredients) {
      return;
    }

    setIngredientRows(
      state.submittedIngredients.map((ingredient, index) => ({
        id: `ingredient-row-${index + 1}`,
        ...ingredient,
      })),
    );

    setNextRowNumber(state.submittedIngredients.length + 1);

    // Headless-UI-Comboboxen mit den wiederhergestellten Werten neu mounten
    setComboboxResetKey((current) => current + 1);
  }, [state.submittedIngredients]);

  const addIngredientRow = () => {
    setIngredientRows((prevRows) => [
      {
        id: `ingredient-row-${nextRowNumber}`,
        name: "",
        amount: "",
        unit: "",
        notes: "",
      },
      ...prevRows,
    ]);

    setNextRowNumber((current) => current + 1);
  };

  const removeIngredientRow = (rowId: string) => {
    setIngredientRows((prevRows) => {
      if (prevRows.length === 1) {
        return prevRows;
      }

      return prevRows.filter((row) => row.id !== rowId);
    });
  };

  const updateIngredientName = (rowId: string, value: string) => {
    setIngredientRows((prevRows) =>
      prevRows.map((row) => (row.id === rowId ? {...row, name: value} : row)),
    );
  };

  const updateIngredientUnit = (rowId: string, value: string) => {
    setIngredientRows((prevRows) =>
      prevRows.map((row) => (row.id === rowId ? {...row, unit: value} : row)),
    );
  };

  const updateIngredientAmount = (rowId: string, value: string) => {
    setIngredientRows((prevRows) =>
      prevRows.map((row) => (row.id === rowId ? {...row, amount: value} : row)),
    );
  };

  const updateIngredientNotes = (rowId: string, value: string) => {
    setIngredientRows((prevRows) =>
      prevRows.map((row) => (row.id === rowId ? {...row, notes: value} : row)),
    );
  };

  const resetIngredientRows = () => {
    setIngredientRows(createIngredientRows(initialValues));
    setNextRowNumber(createIngredientRows(initialValues).length + 1);
    setListBoxResetKey((current) => current + 1);
  };

  const handleFormReset = () => {
    resetIngredientRows();
    resetPreview();
  };

  return (
    <form action={formAction} onReset={handleFormReset} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="title" className={labelEmeralClass}>
            Rezepttitel*
          </label>
          <input
            id="title"
            name="title"
            required
            maxLength={120}
            defaultValue={initialValues?.title ?? ""}
            className={emeralInputClass}
            placeholder="z. B. Cremige Tomatenpasta"
          />
          <ErrorText messages={state.errors?.title} />
        </div>

        <div>
          <ListBox
            key={`category-${listBoxResetKey}`}
            name="categoryId"
            data={categories}
            label="Kategorie*"
            placeholder="Bitte wählen"
            required={true}
          />
          <ErrorText messages={state.errors?.categoryId} />
        </div>

        <div>
          <ListBox
            key={`difficulty-${listBoxResetKey}`}
            name="difficulty"
            data={[
              {id: "EASY", name: "Einfach"},
              {id: "MEDIUM", name: "Mittel"},
              {id: "HARD", name: "Anspruchsvoll"},
            ]}
            label="Schwierigkeit*"
            defaultValue="EASY"
            required={true}
          />
          <ErrorText messages={state.errors?.difficulty} />
        </div>

        <div>
          <label htmlFor="prepTime" className={labelEmeralClass}>
            Vorbereitungszeit (Minuten)*
          </label>
          <input
            id="prepTime"
            name="prepTime"
            type="number"
            min="1"
            step="1"
            required
            defaultValue={initialValues?.prepTime ?? ""}
            placeholder="30"
            className={emeralInputClass}
          />
          <ErrorText messages={state.errors?.prepTime} />
        </div>

        <div>
          <label htmlFor="servings" className={labelEmeralClass}>
            Portionen*
          </label>
          <input
            id="servings"
            name="servings"
            type="number"
            min="1"
            step="1"
            required
            defaultValue={initialValues?.servings ?? 2}
            className={emeralInputClass}
          />
          <ErrorText messages={state.errors?.servings} />
        </div>
      </div>

      <div>
        <label htmlFor="description" className={labelEmeralClass}>
          Beschreibung
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          maxLength={500}
          defaultValue={initialValues?.description ?? ""}
          className={`${emeralInputClass} resize-none`}
          placeholder="Optional: Kurze Beschreibung des Rezepts"
        />
        <ErrorText messages={state.errors?.description} />
      </div>

      <div>
        <label htmlFor="instructions" className={labelEmeralClass}>
          Zubereitung*
        </label>
        <textarea
          id="instructions"
          name="instructions"
          rows={6}
          required
          maxLength={5000}
          defaultValue={initialValues?.instructions ?? ""}
          className={`${emeralInputClass} resize-y`}
          placeholder="Beschreibe die Schritte für die Zubereitung."
        />
        <ErrorText messages={state.errors?.instructions} />
      </div>

      <div className="space-y-3 rounded-xl border border-neutral-200 p-4 dark:border-neutral-700">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Zutaten*
          </h3>
          <button
            type="button"
            onClick={addIngredientRow}
            className={primaryButton}
          >
            Zutat hinzufügen
          </button>
        </div>

        <div className="space-y-3">
          {ingredientRows.map((row, index) => (
            <div
              key={row.id}
              className="grid gap-3 rounded-lg bg-neutral-50 p-3 dark:bg-neutral-800/50"
            >
              <div className="grid gap-3 sm:grid-cols-[1.2fr_0.6fr_0.6fr_auto]">
                <div>
                  <label
                    htmlFor={`ingredient-name-${row.id}`}
                    className={labelEmeralClass}
                  >
                    Zutat {index + 1}
                  </label>
                  <FilterCombobox
                    key={`ingredient-name-${row.id}-${comboboxResetKey}`}
                    options={ingredientNames}
                    value={row.name}
                    onChange={(value) => updateIngredientName(row.id, value)}
                    onAdd={(value) => updateIngredientName(row.id, value)}
                    name="ingredientName"
                    inputId={`ingredient-name-${row.id}`}
                    placeholder="z. B. Tomate"
                    selectOnFocus={true}
                  />
                  {state.ingredientRowErrors?.[index]?.name ? (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {state.ingredientRowErrors[index]?.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor={`ingredient-amount-${row.id}`}
                    className={labelEmeralClass}
                  >
                    Menge*
                  </label>
                  <input
                    id={`ingredient-amount-${row.id}`}
                    name="ingredientAmount"
                    type="number"
                    min="0"
                    step="0.1"
                    value={row.amount}
                    onChange={(event) =>
                      updateIngredientAmount(row.id, event.target.value)
                    }
                    className={emeralInputClass}
                    placeholder="2"
                  />
                  {state.ingredientRowErrors?.[index]?.amount ? (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {state.ingredientRowErrors[index]?.amount}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor={`ingredient-unit-${row.id}`}
                    className={labelEmeralClass}
                  >
                    Einheit*
                  </label>
                  <FilterCombobox
                    key={`ingredient-unit-${row.id}-${comboboxResetKey}`}
                    options={unitNames}
                    value={row.unit}
                    onChange={(value) => updateIngredientUnit(row.id, value)}
                    onAdd={(value) => updateIngredientUnit(row.id, value)}
                    name="ingredientUnit"
                    inputId={`ingredient-unit-${row.id}`}
                    placeholder="Einheit auswählen"
                    allowCustomValue={false}
                    editable={true}
                    clearOnFocus={true}
                  />
                  {state.ingredientRowErrors?.[index]?.unit ? (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {state.ingredientRowErrors[index]?.unit}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => removeIngredientRow(row.id)}
                    disabled={ingredientRows.length === 1}
                    className={secondaryButton}
                  >
                    Entfernen
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor={`ingredient-notes-${row.id}`}
                  className={labelEmeralClass}
                >
                  Notiz (optional)
                </label>
                <input
                  id={`ingredient-notes-${row.id}`}
                  name="ingredientNotes"
                  value={row.notes}
                  onChange={(event) =>
                    updateIngredientNotes(row.id, event.target.value)
                  }
                  className={emeralInputClass}
                  maxLength={120}
                  placeholder='z. B. "fein gehackt"'
                />
                {state.ingredientRowErrors?.[index]?.notes ? (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {state.ingredientRowErrors[index]?.notes}
                  </p>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        <ErrorText messages={state.errors?.ingredients} />
      </div>

      <label className="inline-flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
        <input
          type="checkbox"
          name="isPublic"
          className="size-4 rounded border-neutral-300"
        />
        Rezept öffentlich sichtbar machen
      </label>

      <div className="space-y-3">
        <div>
          <span className={labelEmeralClass}>Rezeptbild (optional)</span>

          <input
            ref={inputRef}
            id="image"
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />
        </div>

        {previewUrl ? (
          <div className="space-y-2">
            <Image
              src={previewUrl}
              alt="Vorschau des Rezeptbildes"
              width={800}
              height={450}
              unoptimized
              className="h-56 w-full rounded-xl object-cover"
            />

            <p className="text-xs text-neutral-500">
              Vorschau des ausgewählten Bildes
            </p>
          </div>
        ) : (
          <label htmlFor="image" className={`cursor-pointer`}>
            <div className="flex h-40 items-center justify-center rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 text-sm text-neutral-500 dark:border-neutral-700 dark:bg-neutral-800/50 text-center">
              Noch kein Rezeptbild ausgewählt<br />Hier klicken, um ein Bild auszuwählen
            </div>
          </label>
        )}

        <div className="flex flex-wrap gap-2">
          <label
            htmlFor="image"
            className={`${secondaryButton} cursor-pointer mt-2`}
          >
            {previewUrl ? "Bild ändern" : "Bild auswählen"}
          </label>

          {previewUrl && (
            <button
              type="button"
              onClick={resetPreview}
              className={secondaryButton + " cursor-pointer mt-2"}
            >
              Bild entfernen
            </button>
          )}
        </div>

        <p className="text-xs text-neutral-500">
          JPG, PNG oder WebP, maximal 2 MB.
        </p>
      </div>

      {state.message ? (
        <p
          role="status"
          className={
            state.success
              ? "text-sm text-emerald-700 dark:text-emerald-400"
              : "text-sm text-red-600 dark:text-red-400"
          }
        >
          {state.message}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button type="reset" className={secondaryButton} disabled={pending}>
          Zurücksetzen
        </button>
        <button type="submit" className={emeraldButton} disabled={pending}>
          {pending ? "Rezept wird gespeichert…" : "Rezept speichern"}
        </button>
      </div>
    </form>
  );
}
