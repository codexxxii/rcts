import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { recipes, type Recipe } from "./lib/constants";

export default function RecipeApp() {
  const [search, setSearch] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const filteredRecipes = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return recipes;

    return recipes.filter((recipe) =>
      recipe.name.toLowerCase().includes(query),
    );
  }, [search]);

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10 text-gray-900">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tighter">
              My Recipes
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Browse your favorite recipes
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-80">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recipes..."
              className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
            />
          </div>
        </div>

        {/* Recipe Grid */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredRecipes.map((recipe) => (
              <motion.button
                key={recipe.id}
                type="button"
                onClick={() => setSelectedRecipe(recipe)}
                whileTap={{ scale: 0.98 }}
                className="group relative h-64 overflow-hidden rounded-2xl bg-gray-200 text-left shadow-sm cursor-pointer"
              >
                {/* Image */}
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Gradient */}
                <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent" />

                {/* Recipe name */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h2 className="text-lg font-extrabold text-white tracking-tighter">
                    {recipe.name}
                  </h2>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="flex h-64 items-center justify-center">
            <p className="text-sm text-gray-500">No recipes found.</p>
          </div>
        )}
      </div>

      {/* Recipe Modal */}
      <AnimatePresence>
        {selectedRecipe && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.button
              type="button"
              aria-label="Close recipe"
              onClick={() => setSelectedRecipe(null)}
              className="absolute inset-0 cursor-default bg-black/40 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.05, duration: 0.2 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              {/* Close */}
              <button
                type="button"
                onClick={() => setSelectedRecipe(null)}
                className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-black/70 cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Image */}
              <div className="h-64">
                <img
                  src={selectedRecipe.image}
                  alt={selectedRecipe.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="max-h-[calc(90vh-16rem)] overflow-y-auto p-6">
                <h2 className="text-3xl font-extrabold tracking-tighter">
                  {selectedRecipe.name}
                </h2>

                <div className="mt-7">
                  <h3 className="text-lg font-extrabold tracking-tighter">
                    Ingredients
                  </h3>

                  <ul className="mt-3 space-y-2">
                    {selectedRecipe.ingredients.map((ingredient, index) => (
                      <li
                        key={index}
                        className="flex gap-3 text-sm text-gray-600"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400" />
                        {ingredient}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <h3 className="text-lg font-extrabold tracking-tighter">
                    Instructions
                  </h3>

                  <ol className="mt-3 space-y-4">
                    {selectedRecipe.instructions.map((instruction, index) => (
                      <li
                        key={index}
                        className="flex gap-4 text-sm leading-6 text-gray-600"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-700">
                          {index + 1}
                        </span>

                        <span>{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
