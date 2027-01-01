---
name: chiaroscuro
description: "Design, build, polish or critique web UI in Tailwind v4. Use when an interface should look gorgeous, looks generic or unfinished, or feels off. Not for design options (`maquette`), app shells (`armature`), screen sizes (`reflow`), Paper (`paste-up`) or QA (`fieldtest`)."
---

# Chiaroscuro

Take a web interface from request to finished, working UI with a specific point of view: the product's own language, real content and behaviour, no furniture, and nothing of the system showing through. It builds one design, whether a component, a region or a page, or rescues one that looks messy, generic or unfinished.

When someone asks only for a critique of a screenshot, page, frame, code or change, read [references/critique.md](references/critique.md) first, follow it and change nothing until they ask. Read each reference file with its own command.

Deeper passes live in `zoetrope` (motion), `deslop` (wording), `typecase` (type ramp) and `componentize` (duplication); use them when installed. This skill works without them, and they never carry the hard rules for you.

## Hard rules

These hold everywhere, including work handed to a helper. Styling the product already has is not an exception: fix it inside the scope and mention it outside. Only an explicit instruction from the user overrides a rule.

1. **No small caps, tracked uppercase or decorative mono.** No eyebrows, kickers, section labels, chips or table headings in capitals. Mono is for literal code, identifiers and values whose characters need inspecting, never for labels or headings. Proper acronyms keep their capitals.
2. **No numbered items, and no dot or stripe as ornament.** Options, categories, features, cards, sections and steps go by name alone: no `01`, `1.`, `#1`, `Step 1` or numbered circle in front, beside or above. A numeral appears only as data (a rank, a count, a position such as `2 of 4`) or in an ordered list inside running text. A label, heading or list item starts with its own words, with no coloured dot or bullet before it; a dot marks real live state. A card or tile shows selection, status or category with a fill, a ring or an icon, never a stripe down one side.
3. **Too much writing is a defect.** Start with no supporting text and add a line only where someone would get stuck or make a mistake without it. No sentence under a heading, no sublabel under a field, option, row or setting, no caption for what is already visible, and each fact once per screen. A paragraph explaining a screen means the screen has failed: replace it with a label, a control, a value or nothing. In product UI, headings name things; they don't headline them or introduce a section. Keep only consent, constraints people can't guess, and error recovery. On a marketing page the copy is the content, but the same cut applies to every line of it.
4. **Four to six type styles, in chosen faces.** Use the product's named roles. A new size or weight needs a job no existing role does. Serif is for content people read, such as article titles and body; labels, controls and screen headings are sans. Never use Instrument Serif, Playfair Display, Poppins, Montserrat, Roboto or Arial for a new face. Before choosing one, read [references/font-guidance.md](references/font-guidance.md) and choose from its recommendations.
5. **Reuse before you build.** Find the existing component, shell, header or control that does the job, in this product and in any package or project the user pointed to, and use it. A second version of an existing control is a defect. A change to one screen goes to its sibling screens inside the scope too.
6. **One of each.** One corner-radius scale with concentric nesting, one icon family at one stroke weight, one control height per density.
7. **Touch targets at least 44 by 44 CSS pixels**, reached with invisible padding rather than bulky visuals.
8. **Look at it before calling it done**, in a real browser at desktop width and at 390px (step 4).

## Machine-made tells

These tells make an interface look generated rather than designed. Leave them out unless the brief genuinely asks for one. Clearing them is half the job: a page with no tells and nothing to look at is boring, and boring is as much a defect as busy (step 2).

- Stacked rounded cards; notched or protruding "fingernail" pill tabs on card edges; the same padding, radius and shadow on every container; cards inside cards; uniform auto-fit card grids where one primary subject should lead; white cards on a white or `gray-50` ground.
- Decorative gradients, purple or multicolour gradients, glows, blurs beyond `blur-xl`, grain or noise laid over the page.
- Second-order "tasteful AI" overcorrection: dodging generic indigo/purple by reaching for warm oatmeal or cream paper (`#FBF9F5`), a high-contrast editorial serif paired with mono, terracotta, clay or sage accents, and `//` heading prefixes—or its "technical" twin, tinted near-black with an acid-green or neon accent. Indigo as the accent by reflex. Match the design language to the actual medium and domain; an inventory tracker is not a 19th-century apothecary catalogue.
- A headline where a name belongs ("Your week, at a glance"), one word of it picked out in colour or italic, a filler sentence under every heading, performative startup copy ("Elevate", "Supercharge", "Unleash", "It's not just X — it's Y"), or slogan-stuffed sign-in screens.
- Words joined by a separator: word-dash labels (`Fast - built for teams`), dotted or piped metadata (`Design · 4 min · Updated today`, `Draft | Private`). Use columns, spacing or separate lines, and drop what nobody needs. `→` appended to links and buttons.
- Data nobody acts on: KPI tiles, share bars, counts and timestamps added to fill a header or a row.
- Ornamental pills, fake telemetry (`ACTIVE`, `LIVE`, `SYNCED`, `VERIFIED` on normal or static states), pulsing status dots with no in-flight process, version stamps, city and local-time strips, scroll prompts, hairlines and grid lines drawn for atmosphere.
- A fake product preview built from styled divs, a hero built around one oversized metric, emoji as icons or heading, nav and bullet prefixes, placeholder copy. A sparkles or magic-wand icon for anything AI; use an icon for what the action does.
- Hero, features, testimonials, CTA by reflex; everything centred.
- Emphasis everywhere: most things bold, coloured, badged or raised, so nothing leads. Emphasis nowhere: everything about the same size on a pale ground, so nothing leads either.
- Tilted cards, pictures or type.
- A sheet over a modal over a scrim.

## Work end to end

### 1. Inspect the product and the task

Read the project instructions, brand documents, the route, its components and tokens, and run the interface. Know the user's job and core path, the real content and states, the established shell, components and vocabulary, and what must not change. Don't invent a visual theme in isolation.

For a flow, walk one concrete scenario before drawing screens: what the person supplies, what stays unchanged, what they choose, what they leave with. Keep inputs with different meanings distinct. For a contained edit, check its place in the existing path rather than reopening the whole product.

### 2. Find the look

For anything new, or anything that should stop looking generic, read [references/direction.md](references/direction.md) and settle these before writing code:

- **Examples.** Open real interfaces as images, keep three, and name the one thing borrowed from each. A look made up from memory comes out as the average of everything.
- **The lead.** Name the one thing that gets the size: a picture, the material itself, words set huge, or something drawn from the real data. If nothing supplied is strong enough, find or make it. Everything else goes small and quiet.
- **Site, app or reading page.** They are designed differently; follow that section of the file.
- **Three openings.** Build three first screens, each led by a different kind of thing, show them to the user and wait for their choice before building the page.

This step is done when one opening is chosen and the others are deleted. When a product is keeping its look, stay inside it and choose only the lead.

Settle the shape before the styling. A focused, single-purpose experience, such as a picker, a checkout or a viewer, puts its subject on screen with no header, navigation or title by default. A persistent shell earns its place only when people move between places or work across panes.

Test each choice by swapping it: if the alternative wouldn't change the meaning (the same grey-with-blue SaaS default, or the same oatmeal-serif-terracotta "tasteful" counter-template), it is a default, not a choice. With the product name removed, the design should still say what it's for.

Compose the phone as its own design, not the desktop squeezed down: the primary action within thumb reach, sheets rather than centred modals, media full-bleed, fewer controls at once and a smaller display size.

Carry the defining decisions of a supplied design or accepted review into the code: what leads, what stays quiet, what remains visible, how actions relate to supporting information. A convenient component variant is not a reason to change the composition. When borrowing another interface's aesthetic, name the features borrowed (type, texture, density, control treatment) and keep the target product's tasks and state transitions intact.

Hide the machinery and the brief. Labels, navigation, statuses, empty states and errors describe the user's work: `sync failed` becomes `Updates are paused`, `agent step running` becomes `Checking the next section`. Implementation details, tech stack, database field names, prompt scaffolds, client-brief slogans ("100% client-side", "One campus. One app."), agent steps, model names, queue states and raw diagnostics stay out of the primary UI unless they are the product's own objects; put diagnostics behind "View details" or "Copy error".

Emphasise by quietening the rest: there is a ceiling on how loud something can get and no floor on how quiet the rest can go. Use imagery as one coherent set, consistent in light, ratio and crop, and never stock filler or the wrong object.

Before building, read the reference file for each part the work touches:

- Layout, spacing, alignment, surfaces, depth, app states and navigation: [layout](references/layout.md).
- Palettes, tokens, contrast and dark mode: [color](references/color.md).
- Text in use, rich text, custom fonts, numbers and dates: [type](references/type.md).
- Interactive states, overlays, menus, focus, keyboard, touch and accessibility: [interaction](references/interaction.md).
- Forms, settings and native control markup: [forms](references/forms.md).
- Buttons, tables, dashboards, navigation, badges, avatars, icons, images, SVG and charts: [components](references/components.md).
- A marketing or landing page: [marketing](references/marketing.md).
- Any motion: [motion](references/motion.md).
- Tailwind class authoring: [tailwind](references/tailwind.md).

### 3. Build in Tailwind v4

Use the project's components and conventions before new primitives, and express decisions as utilities, variants and `@theme` tokens rather than scattered arbitrary values. In a project on another styling system or Tailwind version, build in what it has; the rules hold and the class names translate. A UI request never becomes a styling migration.

When the project has nothing for the job, default to these rather than hand-rolling: Base UI for accessible primitives (dialogs, popovers, menus, selects), cmdk for command menus, Sonner for toasts, input-otp for code inputs, Motion for springs, layout and exit animation, NumberFlow for animated numbers, Recharts for charts, dnd kit for drag and drop, Virtuoso for long lists, clsx for conditional classes and cva for typed variants, next-themes for flash-free theming. Never mix component libraries.

Build stable states, not just a stable first frame. Reserve room for labels and controls that arrive late, draw state-dependent edges as rings or inset shadows rather than borders, keep controls in a row at one height, and give images a fixed ratio. Keep native form semantics; focus stays visible and moves into view; clipping never creates an accidental scroll container.

When navigation comes before `<main>`, make a skip link the first thing Tab reaches: hidden until focused, pointing at `<main>`. If the shared shell has none, add it there.

### 4. Look, then refine

Run the real app at the exact route and exercise the changed path on desktop and phone, including the states, content and input methods the change affects. Search the changed files for `uppercase`, `tracking-`, `font-mono`, `font-serif`, `border-l-`, `border-s-`, `rounded-full`, `list-decimal`, `padStart` and `index + 1`, and clear every hit against rules 1, 2 and 4.

For a table or list, compare the busiest real row with a single-line row at both widths. Include the state that adds the most text. Check the gap above the first line and below the last in every column. If either gap disappears when text wraps, fix it before shipping.

At 390px, check every changed screen for sideways overflow, edges that should align and don't, cropped subjects, and display type that dominates the screen. Fix what you find before anyone sees it, then show the screenshots with the result.

Measure shared left edges in the browser at both widths: text in trays against the heading above, control shapes on the line, borderless labels and icons on the line. Fix anything a few pixels off with the existing spacing tokens ([layout](references/layout.md)).

Then cut the words. Read every string on the screen as a list, take each one away, and put it back only if someone would get stuck without it. Expect to delete some; a first draft always says too much.

Then zoom out, after the first full composition and after any material change. Look at the whole viewport and successive states together. What draws the eye first: the lead, or the controls around it? Is the next action apparent? Put your screenshot beside the three examples at the same size. If yours is the one nobody would open, the lead is too weak: go back to step 2 and recompose. Fix the biggest compositional problem before polishing details. Before refining, read [references/critique.md](references/critique.md) and run its lenses against your own screen.

### 5. Clean up and report

Remove temporary wrappers, hidden branches, suppressions and unused imports the work introduced. When you delete interface, delete the props, state, queries and strings that only fed it. Report what changed, what you exercised and what you looked at, and any limitation. Never claim the browser pass when only static checks ran.
