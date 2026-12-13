/**
 * Dog groomers listed in the "Coat care" section of breed pages (groomer listings, M6-G01).
 *
 * Pilot: a hand-kept list of at most 10 salons (spec GROOMER_LISTINGS_SPEC.md §12, pet-prep repo).
 * Add a salon only after PetPrep has reviewed its entry (spec §4) and it has agreed to the terms;
 * remove it (or set `until`) when it stops. Contact lists of salons we have not signed never go here —
 * they stay in the private project files. Every listing is labelled "Partner · advertisement".
 *
 * While this list is empty, breed pages show only the coat advice and the "Are you a dog groomer?" link.
 */
import type { Groomer } from "../lib/groomers.ts";

export const groomers: Groomer[] = [];
