# AutoDiag Database

Public, versioned data repository for AutoDiag Pro.

## Scope
- Initial manufacturers: Iran Khodro (IKCO) and SAIPA.
- Future-ready manufacturer IDs allow adding Chinese and other brands without changing the app schema.
- Data is served as versioned JSON over GitHub Raw/CDN. The Android app must validate the manifest, schema version, file hashes, and payloads before applying updates.

## Data quality
Never publish guessed vehicle-specific ECU mappings, DTC definitions, pinouts, wiring diagrams, or reference ranges as verified facts. Each technical record must include provenance and verification status. Keep source/licensing notes with imported material.

## Layout
- `manifest.json`: release metadata and file index.
- `schemas/`: JSON Schema contracts.
- `manufacturers/`: manufacturer-specific catalogs.
- `changelog/`: human-readable release notes.

## Publishing
1. Validate JSON against schemas.
2. Run duplicate-ID and reference-integrity checks.
3. Calculate SHA-256 for every published data file.
4. Update manifest last, then commit the release.
5. The app downloads to temporary storage, verifies hashes/schema, and atomically swaps the local dataset.

## License
No blanket license is granted for third-party manuals, diagrams, or proprietary manufacturer content. Add a clear license and source permissions before redistribution.
