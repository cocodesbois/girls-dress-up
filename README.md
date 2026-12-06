# Girls Dress Up

A simple dress-up app for women characters. Create outfits by combining
clothing and accessories, then save a preview as a PNG.

The app includes a character, backgrounds, outfits and clothing. Add your own
artwork or update the existing images.

The application code and documentation use the MIT License in `LICENSE`.
Artwork and other third-party materials may have separate rights.

# Make your own dress-up app

This guide walks you through setting up this app, adding your own artwork,
creating outfits, updating images, and adding bodies or backgrounds. You do
not need to write a script.

## 1. Set up your project

1. Install [Git](https://git-scm.com/downloads),
   [Node.js](https://nodejs.org/) 22.18 or newer in the 22.x series, or 24.11
   or newer, and [Python](https://www.python.org/downloads/). On Windows,
   allow the Python installer to add Python to PATH. Close and reopen your
   terminal after installing the tools.
2. In File Explorer, open the folder where you want to keep your project.
   Right-click an empty area and choose **Open in Terminal**. The commands in
   this guide are for PowerShell on Windows. Type each command, press Enter,
   and wait for it to finish successfully before running the next one.
3. Download this app and enter its folder:

   ```powershell
   git clone https://github.com/cocodesbois/girls-dress-up.git
   Set-Location .\girls-dress-up
   ```

   If you already have this repository, open a terminal in its folder instead.

4. Install the project tools:

   ```powershell
   npm ci
   python -m pip install -r scripts/requirements-icons.txt
   ```

5. Start the app:

   ```powershell
   npm run dev
   ```

   Open the local address printed in the terminal. The app starts with an
   existing character, backgrounds and outfits. Press **Ctrl+C** in the
   terminal to stop it. Before importing, stop the app and any build process;
   start it again afterward.

## 2. Prepare your images

1. Keep a separate backup folder for your original PNGs outside the project.
   Keep the **complete set**, even after an import succeeds.
2. Export each piece as a separate, nontransparent PNG. Use the same canvas
   width, height and character position for every image, even if most of the
   canvas is transparent.
3. Give the images lowercase names with no spaces:

   | What it is       | Example filename         |
   | ---------------- | ------------------------ |
   | Default body     | `body.png`               |
   | Default scene    | `background.png`         |
   | Dress, outfit 10 | `character_dress010.png` |
   | Shoes, outfit 10 | `character_shoes010.png` |
   | Another body     | `body002.png`            |
   | Another scene    | `background003.png`      |

   `character` is an example prefix; you can change it. The word after `_`
   identifies the clothing category, and the number groups pieces into an
   outfit. Dress and shoes ending in `010` make outfit `010`. Use only one
   item per category in each outfit. The prefix is not part of the saved
   item's ID: `character_dress001.png` becomes `dress001`.

   The same category and number cannot be used twice, even with different
   prefixes. Numbers such as `1`, `01` and `001` count as the same number.
   Use a new number for a new outfit.

4. In your project folder, create a folder named `.tmp` if it does not exist.
   This is a temporary staging folder for images you want to import.

## 3. Back up the existing artwork

This app already has outfits and settings that refer to its artwork. To update
images while keeping them, first make a complete backup in a **new** folder
next to the project. From the project terminal, run these commands once:

```powershell
New-Item -ItemType Directory -Path ..\girls-dress-up-artwork-backup
Copy-Item .\assets\sprites\*.png ..\girls-dress-up-artwork-backup\
Get-ChildItem ..\girls-dress-up-artwork-backup\*.png | Where-Object { $_.Name -notmatch '^(body|background)[0-9]*\.png$' } | Rename-Item -NewName { 'character_' + $_.Name }
```

The last command renames **copies** such as `dress006.png` to
`character_dress006.png`, which the importer recognizes. Body and background
names stay unchanged. Do not run these commands into an existing backup
folder or rename the files in `assets\sprites`. Keep this backup up to date
as you add artwork.

## 4. Add a new outfit

Use this method to **add** images without removing existing artwork. Clothing
categories must already exist in your project. To add a new category, use
[Replace or update existing images](#5-replace-or-update-existing-images)
instead, adding the new files to the complete set.

1. Back up the new images alongside your other originals. Check their canvas
   matches the existing artwork. Give each piece the same **new** outfit
   number, for example `character_dress010.png` and `character_shoes010.png`.
   Do not reuse the number or filenames of an existing item or outfit.
2. Stop the app. Make sure `.tmp` contains no leftover PNGs, then copy **only
   the new images** into it.
3. Check the planned additions:

   ```powershell
   python scripts/prepare-sprites.py .\.tmp --outfit 010:hair=hair002,pub=pub002 --dry-run
   ```

4. If the plan is correct, add the images:

   ```powershell
   python scripts/prepare-sprites.py .\.tmp --outfit 010:hair=hair002,pub=pub002
   ```

5. Run `npm run dev` and check the outfit. The import removes successfully
   imported copies from `.tmp`; keep your originals.

The example reuses existing `hair002` and `pub002`: this project's outfits
require both a `hair` and a `pub` item. Replace `010` with your new outfit
number in both commands, and choose existing item IDs if needed. Alternatively,
include new `character_hair010.png` and `character_pub010.png` in `.tmp` with
the other pieces and omit `--outfit`. A preset cannot combine `top` and
`dress`. Review the dry run for missing required or incompatible categories.

## 5. Replace or update existing images

The add command above does **not** overwrite existing images. To change one
or more images, replace the complete artwork set instead:

1. In the backup created in step 3, update the desired PNGs while keeping their
   filenames and category and outfit numbers. Include every unchanged image,
   including `body.png` and `background.png`. To introduce a new category,
   add its files to this complete set; each new numbered outfit must include
   the required `hair` and `pub` items and cannot combine `top` with `dress`.
2. Stop the app. Make sure `.tmp` contains no leftover PNGs, then copy the
   **entire updated set** from your backup into `.tmp`.
3. Run the check, review `inputFiles`, `presets` and `removed` in the plan,
   and apply it only if it is correct:

   ```powershell
   npm run import:project -- --dry-run
   npm run import:project
   ```

4. Start the app with `npm run dev` and check the changes.

**Important:** this is a complete replacement. An existing image omitted from
`.tmp` is removed from the active artwork, not kept automatically. The importer
can stop if a saved outfit or setting still refers to an omitted image, or if
an existing outfit conflicts with the new set. Restore the missing image or
correct the affected setting before trying again. Do not edit generated images
directly or delete `src/data/project-import-state.json` to bypass an error. If
recovery instructions are reported, keep the named recovery folder and
follow them before retrying.

If clothing overlaps incorrectly, open `src/data/project-config.json` and
find `composition.layers`. Move a category later in the list to draw it in
front of earlier categories, keeping the base before clothing. Move existing
entries rather than replacing the list, and keep commas between entries but
not after the last one. Hair can have its own front/back setting; see the
advanced reference below.

## 6. Add another body or background

1. Export a nontransparent PNG using the same canvas size and alignment as
   your existing artwork. Save it in your backup as, for example,
   `body002.png` or `background003.png`. Choose a number and filename not
   already in use.
2. Stop the app. Make sure `.tmp` contains no leftover PNGs, then copy only
   the new body or background into it.
3. Run the incremental check and, if correct, the import:

   ```powershell
   python scripts/prepare-sprites.py .\.tmp --dry-run
   python scripts/prepare-sprites.py .\.tmp
   ```

4. Start the app with `npm run dev`. When there is more than one body or
   background, the wardrobe offers a selector for it. To **change an
   existing** body or background instead, use the complete replacement in
   [step 5](#5-replace-or-update-existing-images).

## If something goes wrong

- **A command is not recognized:** check that Git, Node.js or Python is
  installed, then reopen the terminal. Make sure it is in the project folder.
- **The import reports a problem:** read the message, check filenames, canvas
  sizes, duplicate numbers and outfit rules, then run the same dry run again. Do not apply
  until the plan is correct.
- **An import reports incomplete recovery:** keep the named recovery folder
  and follow its `RECOVERY.txt` instructions. Do not delete the folder or
  rerun the import first.

For app naming, colors, more import options and recovery details, open the
reference below. Importing artwork does not change the app's name or icon.

<details>
<summary>Advanced reference: customization, import options and recovery</summary>

## Install and run

Use Node.js 22.18+ in the 22.x line, or 24.11+, and Python with Pillow and resvg-py
for artwork and icon tooling. From this app's root directory, install dependencies and start
the development server:

```powershell
npm ci
python -m pip install -r scripts/requirements-icons.txt
npm run dev
```

Open the local URL printed by Vite. Configure the app's identity and artwork
using the sections below.

## Replace the starter artwork

Copy the **complete** artwork set into the project-root `.tmp` directory.
Create the directory first if it does not exist:

- `body.png` and `background.png` are required defaults. Add optional numbered
  variants such as `body002.png` and `background002.png`; the wardrobe offers
  a selector when more than one exists.
- Zero or more wearables named `<prefix>_<category><number>.png`, such as
  `character_top001.png`, `character_pants001.png`, and
  `character_cape001.png`. Category IDs are discovered from the names, so
  unfamiliar categories are fine. Use one item per category in each numbered
  outfit; `1`, `01` and `001` identify the same outfit.
- Alternatively use `<category-id>__<item-id>.png`, such as
  `shoes__boots002.png`, to retain an exact item ID. An ID without a trailing
  ASCII number is imported as an item but not grouped into a preset. If no
  numbered items exist, the app starts with an empty look and the wardrobe
  remains usable.
- Prefixes may start with a lowercase letter or digit and contain lowercase
  letters, digits, and internal hyphens or underscores. The prefix is discarded:
  `anything_shoes001.png` becomes `shoes001.png` and item `shoes001`. Two
  files with the same category and normalized number collide, regardless of
  prefix.
- Every image must be a valid, nontransparent PNG with the same canvas size and
  pose. Keep a separate original-artwork backup outside the project.

To retain an older prefixed item ID, use the explicit filename form. To switch
to a canonical ID instead, update presets and other references before replacing.

Review the read-only plan. When it is correct, apply the full replacement and
review the generated composition:

```powershell
npm run import:project -- --dry-run
npm run import:project
```

The replacement creates categories, items, presets, thumbnails, optimized
images and the manifest from the filenames and artwork; it also preserves
existing settings and presets where possible.
Categories and wardrobe rules live in `src/data/project-config.json`; the
catalog reads them directly from that file.
Open `src/data/project-config.json` and edit `composition.layers` to fix garment
overlap before running the app:

Hair items in `src/data/sprite-catalog.ts` default to `hairPosition: "back"`,
which draws them immediately after the body. Set `hairPosition: "front"` on a
hair item to use its position in `composition.layers`; place hair after the
clothes it should cover. The position follows the selected hair, whether chosen
manually or as part of an outfit.

For an older catalog, move outfit-level `hairPosition` values to the
corresponding hair items. Importers migrate unambiguous values when updating
the catalog; if outfits sharing a hair item have different positions (including
the default `"back"`), choose one position before retrying.

```powershell
npm run dev
```

Commit `src/data/project-import-state.json` with the imported catalog and
artwork assets. Later complete replacements use it to protect owned files and
preserve the relative order of retained layers.

Successful imports remove the imported PNGs from `.tmp`; other files are left
alone. Dry runs and replacements rolled back successfully leave inputs in place.
Keep your originals and the retained `.import-project-*` backups until the
replacement is verified; follow any reported `RECOVERY.txt` instructions if
rollback is incomplete.

Replacements preserve configured
category labels and order, item labels and placements, presets, startup
defaults, wardrobe rules and numbered-import settings, including settings made
before the first import. They add new numbered groups and missing preset categories; if an
existing selection conflicts or a setting or preset refers to removed artwork,
the import stops. Restore the missing artwork or deliberately edit the affected
settings or preset before retrying.
If new categories need an initial category, an unset one is filled. A null
preferred preset keeps the initial look empty even when presets exist.

For each later full replacement, refill `.tmp` with the **complete** artwork
set from your backup, including files you want to retain. The current set is
authoritative: omitted wearables are removed. Changed dimensions are supported.
The importer keeps your relative order for retained layers, removes obsolete
categories and appends newly discovered ones. Stop dev/build processes during
apply.

To intentionally remove existing artwork, first update any presets and
settings that depend on it.

## Customize the app

Artwork replacement does not rename the app or replace its branding. Set the
app name, accessible labels, download filename and deployment path separately
in `src/data/project-config.json`. Choose a built-in page palette using
`appearance.paletteId`; the choice is compiled into the page and cannot be
changed by visitors at runtime.

| Palette ID          | Color pairing              |
| ------------------- | -------------------------- |
| `ranma-classic`     | Sky blue and red           |
| `terracotta-studio` | Sage green and warm orange |
| `botanical-garden`  | Sage green and coral       |
| `lavender-bloom`    | Mauve, sage and misty blue |
| `coastal-teal`      | Aqua and orange            |
| `sunset-coral`      | Peach and slate            |
| `citrus-grove`      | Lemon yellow and rose      |
| `berry-rose`        | Dusty blue and berry       |
| `glacier-blue`      | Rose and soft yellow       |
| `plum-saffron`      | Blush, navy and teal       |
| `aqua-depth`        | Turquoise, teal and navy   |

Some reference palettes use white text below the recommended 4.5:1 contrast
ratio: `terracotta-studio`, `botanical-garden`, `coastal-teal`, `citrus-grove`,
`glacier-blue` and `aqua-depth`.

Keep the PWA-only `pwa.themeColor` and `pwa.backgroundColor` separate from the
page palette. Vite includes `themeColor` in browser metadata and the web
manifest on build. After changing `backgroundColor` or `identity.iconSource`,
regenerate icons with `python scripts/generate-icons.py`, then rebuild and
deploy to publish the updated metadata and icons.

The eye icon's editable source is `assets/branding/starter-icon.svg`. Install
its raster tooling with `python -m pip install -r scripts/requirements-icons.txt`,
then run the icon generator. SVG artwork is rendered directly at each output
size without added padding; the generator also updates its 256px sibling PNG
preview and preserves a vector favicon. The ICO contains 16px, 32px and 48px
frames; the PNG favicon is 32px, and app icons are 180px, 192px and 512px.
The approved eye artwork includes a white background, independent of the PWA
background color (which supplies the backdrop for transparent artwork).

## Add a new outfit

There are two ways to add artwork:

- **Replace the complete set:** copy every existing and new layer, including
  `body.png` and `background.png`, in `.tmp`, then follow
  [Replace the starter artwork](#replace-the-starter-artwork). Files omitted
  from `.tmp` are removed from the active artwork set.
- **Add incrementally:** use the steps below to add new items to an existing
  catalog without removing its current items. Wearables require categories
  already declared in `src/data/project-config.json`; scene variants do not.

### Add a new outfit manually (end-to-end)

1. Export each new layer as a separate nontransparent PNG on the same canvas
   and pose as the existing artwork. Copy the exports to project-root `.tmp`
   and keep a separate backup. Successfully imported `.tmp` PNGs are removed;
   dry runs and imports rolled back successfully leave them in place. If you
   use another staging folder instead, the importer leaves its files untouched.
2. Name each wearable `<prefix>_<category><number>.png`, using a declared
   category. For example, `anything_dress002.png` becomes `dress002.png`.
   Incremental imports do not discover new categories. Alternatively, use
   `<category-id>__<item-id>.png`, such as `dress__dress002.png`, to specify an
   exact, unique lowercase item ID. Name scene variants `body002.png` or
   `background002.png`: use lowercase `body` or `background` followed by
   optional ASCII digits. Their filenames and IDs remain exact. Scene variants
   can be imported alone, even with an empty wardrobe, or with wearables.
3. From the project root, run a dry run:

```powershell
python scripts/prepare-sprites.py .\.tmp --dry-run
```

Review the listed items, scene collections, presets, skipped groups and
generated files. Imports from project-root `.tmp` update the catalog automatically.
Item IDs ending in the same ASCII number are grouped into a preset:
`xxx_top005.png` and `xxx_shoes005.png` create outfit `005` when `top` and
`shoes` are declared categories. Numbers are normalized, so `5`, `005` and
`0005` all refer to outfit `005`. No explicit outfit mapping is needed.
The project config also defines optional filename aliases and default items. Presets must satisfy
the project's required and incompatible category rules; preset IDs and all
selected item IDs must use ASCII digits: preset IDs contain digits only, while
selected item IDs must end in digits. Items without a numeric suffix can be
added, but cannot be selected in a preset.

Configured filename aliases take precedence over generic export names and can
choose a different item ID prefix.

The current configuration has no trigger categories, so every numbered wearable
group creates a preset subject to the required and incompatible category rules.
Optionally, set a nonempty
`numberedImport.triggerCategories` list to restrict grouping to groups containing
one of those categories; other numbered groups are reported as skipped.

Use `--outfit ID:CATEGORY=ITEM,...` to add existing shared items to a triggered
group, override configured defaults or create a standalone numeric preset. For
example, append `--outfit 010:hair=hair002,pub=pub002` to reuse existing
`hair002` and `pub002` for a new group instead of importing those items. Do
not select a different item for a
category already imported into that group. Repeat `--outfit` for other presets.
To add selections to an existing preset, explicitly pass its ID with `--outfit`.
Existing selections and its label are preserved; conflicting selections are
rejected. Automatic grouping alone never modifies an existing preset.

4. If the plan is correct, repeat the same command and any `--outfit` options
   without `--dry-run`:

```powershell
python scripts/prepare-sprites.py .\.tmp
```

The importer adds bodies to `bases` with shared placement and backgrounds to
`backgrounds`; neither creates presets or thumbnails, and background WebPs
retain the full canvas. It also generates wearable catalog entries, eligible
presets, wearable thumbnails, optimized images and the manifest. For a source
folder other than project-root `.tmp`, add `--update-catalog` to update the
catalog; without it or `--outfit`, only snippets and assets are generated.
Review the labels and preset mappings in
`src/data/sprite-catalog.ts`. New item records are inserted in category
declaration order and sorted by item ID; existing records must already follow
that order. If publication fails, preserve any reported `.prepare-sprites-*`
recovery directory and follow its instructions.
If cleanup fails after publication, the import has already succeeded. Do not
repeat it; inspect and remove the remaining temporary files manually.

5. Run `python scripts/optimize-sprites.py --check` and
   `npm run validate:catalog`, then use `npm run dev` to check the new outfit
   and its alignment. Commit the source PNGs, catalog, generated thumbnails,
   optimized images, manifest and, when present, `project-import-state.json` together.
   Incremental imports update that ownership state transactionally.

   For imports made before ownership tracking was updated, a later replacement
   may report untracked active assets. Keep backups of your artwork and project
   data, refill `.tmp` with the complete desired set, then run:

   ```powershell
   npm run import:project -- --dry-run --reconcile-ownership
   ```

   Review `adoptedAssetFiles`, `replacedAssetFiles` and `removed.assetFiles` in
   the plan. Adoption authorizes the importer to replace or remove those active
   files; never approve files you do not own. If the plan is correct, run
   `npm run import:project -- --reconcile-ownership`. This does not bypass changed
   or missing tracked assets: restore those from a trusted backup first. Do not
   delete the state file to bypass a conflict.

## Validate and run

The replacement command generates runtime assets. Check the project and build
it with:

```powershell
npm run validate:catalog
npm run build
npm run dev
```

`npm run preview` serves the production build. Configure Pages separately
before deployment, then review alignment, responsive layout, reset, PNG export
and offline behavior in a browser.

</details>
