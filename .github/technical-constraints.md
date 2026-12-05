# Starter project constraints

- `src/data/project-config.json` owns application identity, the selected
  appearance palette, PWA metadata, defaults, category IDs, wardrobe rules,
  draw order, optional floor shadow and the icon artwork path. Artwork
  replacement does not change application identity, branding, deployment
  settings or icons.
- The primary artwork workflow copies a complete set to project-root `.tmp`
  and runs `npm run import:project`. Include `body.png` and `background.png`;
  optional numbered variants use `body002.png` and `background002.png`. Wearables use
  `<prefix>_<category><number>.png`. Categories are discovered from filenames,
  so no catalog edits or category declarations are needed first.
- Prefixes are discarded: generated item IDs and filenames use the category
  and normalized number, such as `shoes001`. Identical category/number pairs
  collide even when their prefixes differ.
- Every image must be a valid, nontransparent PNG with the same canvas size and
  pose. Keep a separate backup; successful imports remove their PNGs from
  `.tmp`, but dry runs and successfully rolled-back replacements retain them.
- Review and edit `composition.layers` in `src/data/project-config.json` after
  the first replacement. Its generated order is only a starting point and
  does not infer garment overlap. Later replacements preserve retained layer
  order, remove obsolete categories and append newly discovered categories.
- The current `.tmp` set is authoritative, including removals and changed
  dimensions; refill it with the complete set for each full replacement.
  Body/background-only input creates an empty look with no
  categories or presets and sets both startup defaults to `null`.
- This project starts with its starter body and background, but no sample
  outfits. Replace them with your own artwork when ready.
- Commit `src/data/project-import-state.json` with imported data and artwork;
  later replacements use it to verify ownership and preserve retained layer
  order.
- Keep `.tmp/`, `.import-project-*`, `.import-project.lock` and
  `.prepare-sprites-*` out of Git and scaffold copies. They are also outside
  Vite's build inputs; keep retained backups and recovery evidence until
  recovery or verification is complete.
- For additions that should not replace the complete artwork set,
  `scripts/prepare-sprites.py` remains the advanced incremental alternative.
  Wearables require configured categories and use `numberedImport` filename
  aliases, optional trigger categories and defaults. Project-root `.tmp` imports
  update the catalog and group wearables with matching numeric suffixes into
  presets automatically. An empty or omitted trigger list groups all numbered
  wearables; a nonempty list requires a matching category. Other source folders
  need `--update-catalog` or `--outfit` for catalog updates.
  Scene variants use `body` or
  `background` followed by optional ASCII digits, such as `body002.png` and
  `background002.png`; they need no wardrobe categories. When updating the
  catalog, bodies enter `bases` using shared placement and
  backgrounds enter `backgrounds`. They produce no presets or thumbnails, and
  background WebPs retain the full canvas. Incremental imports do not remove
  existing items. Successfully imported PNGs are removed only from project-root
  `.tmp`.
- Choose a built-in palette with `appearance.paletteId`; its colors are
  compiled into the page and are not changed by visitors at runtime.
- Keep PWA metadata in `pwa`, separately from the page palette.
  `pwa.themeColor` updates browser theme metadata and the web manifest on build.
  After changing `pwa.backgroundColor` or `identity.iconSource`, run
  `python scripts/generate-icons.py` (dependencies in
  `scripts/requirements-icons.txt`). Edit `assets/branding/starter-icon.svg`
  for the eye artwork; its sibling PNG and all public icons are generated
  without added padding. Do not hand-edit generated icons,
  optimized images or the sprite manifest.
- The scaffold omits tests that assert Ranma's specific catalog, preset IDs and
  exclusion rules; shared UI, rendering, loading, catalog-validation and
  configuration tests remain. Add focused tests for each new project's rules.
- Keep the starter body and background separate from any artwork you add.
  Third-party artwork, characters and trademarks may have separate rights.
