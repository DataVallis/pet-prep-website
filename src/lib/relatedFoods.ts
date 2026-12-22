/**
 * "Related foods" on a food page (Search Console 2026-12-22, M6-S16). The export's own `related` list comes first; the rest
 * is filled so that link weight reaches every page: 38 of 284 foods had no link from any other food page.
 *
 * Order after the curated list: foods that list this one (least-linked first), then foods that share a neighbour with it
 * (most shared first). No unrelated filler: a food without neighbours keeps a short list.
 */
type FoodNode = { slug: string; related: string[] };

export const MAX_RELATED = 8;

/** `foods` = the published foods of one species in one language, `food` included. */
export function relatedFoods<F extends FoodNode>(food: F, foods: F[], max = MAX_RELATED): F[] {
  const bySlug = new Map(foods.map((f) => [f.slug, f]));
  const inbound = new Map<string, number>();
  for (const f of foods) for (const s of f.related) inbound.set(s, (inbound.get(s) ?? 0) + 1);

  const picked = new Set(food.related.filter((s) => s !== food.slug && bySlug.has(s)));
  const add = (slugs: string[]) => {
    for (const s of slugs) if (picked.size < max && s !== food.slug) picked.add(s);
  };

  add(
    foods
      .filter((f) => f.related.includes(food.slug))
      .sort((a, b) => (inbound.get(a.slug) ?? 0) - (inbound.get(b.slug) ?? 0) || a.slug.localeCompare(b.slug))
      .map((f) => f.slug),
  );

  const neighbours = new Set(food.related);
  const shared = foods
    .map((f) => ({ slug: f.slug, n: f.related.filter((s) => neighbours.has(s)).length }))
    .filter((f) => f.n > 0)
    .sort((a, b) => b.n - a.n || (inbound.get(a.slug) ?? 0) - (inbound.get(b.slug) ?? 0) || a.slug.localeCompare(b.slug));
  add(shared.map((f) => f.slug));

  return [...picked].map((s) => bySlug.get(s)!);
}
