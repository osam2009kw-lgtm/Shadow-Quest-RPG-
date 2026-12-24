# Shadow Quest — Upgrade and QA acceptance checklist

This checklist records the requested target behavior for the next implementation passes. It is not a claim that these features are already implemented.

## Visual direction and world
- [ ] Establish a consistent stylized low-poly art direction across terrain, props, UI, player, animals, and enemies.
- [ ] Improve terrain materials and biome transitions; add distinct soil, rock, sand, snow, vegetation, and harvestable resource variants.
- [ ] Add reusable tree and resource prefabs with LOD/visibility-distance controls suitable for Android.
- [ ] Generate medium-sized lakes, rivers, and caves with deterministic seeds and collision/navigation validation.
- [ ] Add a configurable circular minimap size.

## Gameplay and progression
- [ ] Add world naming and difficulty selection: Easy, Normal, Hard, Hardcore.
- [ ] Difficulty must consistently tune enemy respawn, hunger drain, and health/damage pressure.
- [ ] Add a day/night cycle with 15-minute day and 15-minute night, with pause/save behavior defined.
- [ ] Ensure hostile creatures spawn only in darkness and are suppressed by sufficiently lit safe areas.
- [ ] Make torches/candles emit light and persist their placement/state in saves.
- [ ] Simplify crafting discovery and recipe presentation without removing resource requirements.

## Characters, creatures, and audio
- [ ] Replace placeholder player/enemy/animal visuals with properly licensed, optimized, reusable 3D assets.
- [ ] Verify asset license and attribution requirements before bundling.
- [ ] Improve animal group behavior so small herds/flocks move together without jitter or crowding.
- [ ] Add licensed ambient, interaction, creature, and environment audio with distance/volume controls.

## Interface and controls
- [ ] Replace text-heavy rectangular touch controls with clear, consistent icon buttons.
- [ ] Put the settings entry at the upper center as requested.
- [ ] Use a coherent, readable cartoon-style HUD and menus.
- [ ] Keep minimap size, graphics quality, sensitivity, and audio levels configurable.

## Multiplayer
- [ ] Support up to four players over the local network, with the host device authoritative for the world.
- [ ] Provide simple host/join discovery and clear connection/error states.
- [ ] Define owner permissions and safe disconnect behavior when the host leaves.
- [ ] Test save ownership, reconnects, and synchronization under poor mobile Wi-Fi.

## Release gates
- [ ] Godot 4.3 headless editor import completes without parse/import errors.
- [ ] Headless startup smoke test completes.
- [ ] Android export and on-device smoke test pass on a mid-range device.
- [ ] No placeholder or empty files are added merely to inflate package size.
- [ ] Keep changes on a feature branch and review the pull request before merging to main.

## Current repository limitation
The current repository stores the main project inside a ZIP archive. The GitHub connector can list the archive and its size, but it cannot retrieve the 87 MB binary archive for local extraction in this session. Therefore, source-level inspection and actual Godot runtime testing have not yet been completed here. The added GitHub Actions workflow is intended to extract the archive and run the Godot 4.3 validation automatically when triggered.
