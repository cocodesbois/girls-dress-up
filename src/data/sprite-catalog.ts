/**
 * Default Girls Dress Up catalog; the sprite importer adds scene and wardrobe entries.
 * @module data/sprite-catalog
 */

import type { Catalog } from "../types";
import projectConfig from "./project-config.json";

const sharedSpritePlacement = {
  x: 0,
  y: 0,
  scale: 1,
  regX: 0,
  regY: 0,
};

const catalog: Catalog = {
  backgrounds: [{ id: "background", label: "Background", source: "assets/sprites/background.png" }],
  bases: [
    {
      id: "body",
      label: "Woman",
      source: "assets/sprites/body.png",
      placement: sharedSpritePlacement,
    },
  ],
  categories: projectConfig.categories,
  requiredCategories: projectConfig.requiredCategories,
  requiredCategoryGroups: projectConfig.requiredCategoryGroups,
  incompatibleCategories: projectConfig.incompatibleCategories.map(
    (pair: string[]): [string, string] => [pair[0], pair[1]],
  ),
  items: [],
  outfits: [],
};

export default catalog;
