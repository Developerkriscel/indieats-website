import { createFileRoute } from "@tanstack/react-router";
import { RECIPES } from "@/data/indiato";
import { RecipeVideoSection } from "@/components/RecipeVideoSection";

export const Route = createFileRoute("/recipes")({
  head: () => ({
    meta: [
      { title: "Recipes — IndiEats Cookbook" },
      { name: "description", content: "Quick, authentic Indian recipes made with IndiEats Punjabi samosas, garlic naan, aloo tikki, parathas, and cut vegetables." },
      { property: "og:title", content: "Recipes — IndiEats Cookbook" },
      { property: "og:description", content: "15-minute restaurant-style recipes using IndiEats frozen snacks, breads, and cut vegetables." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RecipesPage,
});

function RecipesPage() {
  return (
    <div>
      <RecipeVideoSection />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            IndiEats Recipe Book
          </h1>
          <p className="mt-3 text-muted-foreground">
            Fast, crowd-pleasing dishes built around our frozen samosas, tikkis, breads, and cut vegetables.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {RECIPES.map((recipe) => (
          <article key={recipe.id} className="rounded-2xl border border-border bg-card p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {recipe.prepTime} · {recipe.servings}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
              {recipe.title}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">{recipe.summary}</p>
            <p className="mt-3 text-xs font-medium text-foreground">
              Featured Product: <span className="text-primary">{recipe.productUsed}</span>
            </p>

            <div className="mt-5 grid gap-5 border-t border-border pt-5 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Ingredients
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-foreground">
                  {recipe.ingredients.map((ing) => (
                    <li key={ing}>• {ing}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Method
                </h3>
                <ol className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                  {recipe.steps.map((step, i) => (
                    <li key={step}>
                      {i + 1}. {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </article>
        ))}
        </div>
      </div>
    </div>
  );
}
