<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Conventions AUCTA

- Utiliser TypeScript pour tous les nouveaux composants.
- Privilégier les composants réutilisables et une séparation claire des responsabilités.
- Éviter les composants monolithiques.
- Respecter les conventions de nommage React et TypeScript.
- Éviter les dépendances inutiles.
- Ne jamais mélanger la logique de scène 3D avec les composants d'interface classiques.
- Utiliser les animations GSAP avec un nettoyage correct (`useGSAP` / `context.revert()`).
- Privilégier les performances, l'accessibilité et le responsive design.
- Ne pas installer de ressources locales lorsqu'une ressource externe fiable suffit (polices via URL, icônes Papicons).
- Ne pas remplacer une technologie de la stack sans justification et autorisation.
