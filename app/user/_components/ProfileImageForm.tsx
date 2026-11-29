"use client";

import {uploadProfileImage} from "../_lib/actions";
import type {UserItem} from "@/app/user/_lib/types";
import {primaryButton} from "@/app/_lib/tailwind";
import useImagePreview from "@/app/_hooks/useImagePreview";
import Avatar from "./Avatar";
import ThemeSwitch from "@/app/_components/ThemeSwitch";

export default function ProfileImageForm({user}: {user: UserItem}) {
  const {previewUrl, inputRef, handleFileChange, resetPreview} =
    useImagePreview();

  const previewUser = previewUrl ? {...user, image: previewUrl} : user;

  async function handleSubmit(formData: FormData) {
    await uploadProfileImage(formData);
    resetPreview();
  }

  return (
    <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-900 sm:p-8">
      <form action={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col">
          <label
            htmlFor="image"
            className="mb-2 block text-lg font-semibold text-neutral-700 dark:text-neutral-100"
          >
            Profilbild auswählen
          </label>

          <div className="flex justify-start items-end gap-4">
            <div>
              <label htmlFor="image" className="cursor-pointer hidden sm:block">
                <Avatar user={previewUser} size="lg" />
              </label>

              <label
                htmlFor="image"
                className="block ml-1 mt-1 cursor-pointer sm:hidden"
              >
                <Avatar user={previewUser} size="sm" />
              </label>

              <input
                ref={inputRef}
                id="image"
                name="image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleFileChange}
              />

              <p className="mt-2 text-xs text-neutral-500">
                JPG, PNG oder WebP, maximal 2 MB.
              </p>

              {previewUrl && (
                <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
                  Neue Bildvorschau – noch nicht gespeichert.
                </p>
              )}
            </div>
            {previewUrl && (
              <button
                type="submit"
                className={"w-full sm:w-auto " + primaryButton}
              >
                Bild hochladen
              </button>
            )}

            <ThemeSwitch />
          </div>
        </div>
      </form>
    </section>
  );
}
