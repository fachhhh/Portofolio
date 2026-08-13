# Journey Update Workflow

Journey production content has one source of truth: `src/data/journey.ts`. Source records live in `src/data/journeySources.ts`; selectors, validation, archive presentation, and update planning live beside those files. The planner is advisory and never edits production arrays.

## 1. Add an artifact

Export the real photo, screenshot, poster, document, or video thumbnail into the appropriate `src/assets/journey/<era>/<station>/` folder. Add one `JourneyArtifact` in `journey.ts` with a stable `id`, `stationId` or `subStopId`, deterministic `order`, supported `type`, imported `src`, concise `alt`, public `label` and `caption`, registered `sourceIds`, `assetStatus`, `verification`, and `isPublicReady`. Never copy a PDF screenshot directly into production.

Inspect Station Focus and Chapter District at desktop, mobile, and 200% zoom. Confirm the image fit, aspect ratio, lazy loading outside the hero, alt text, and caption.

## 2. Add a sub-stop

Add one `JourneySubStop`, link it to an existing `stationId`, assign a unique order within that station, and add its ID to the station's `subStopIds` in the same order. Attach only verified artifact IDs. A pending item must not be marked public-ready.

## 3. Add a station

Use `buildJourneyUpdatePlan()` from `src/data/journeyUpdatePlanner.ts` before editing. Confirm the era, title, role, category, period, source, and public story fields. Add one `JourneyStation`, link its ID to the era's `stationIds`, and keep station order unique within that era. An internship requires the real organization, role, and period; it does not imply employment.

## 4. Add an era

Create an era only for a confirmed real life phase. Give it a stable ID and order, verified period and sources, and at least one valid station before public use. Do not create an education, career, research, or venture era for an aspiration.

## 5. Move current status

Plan the move with `kind: "move-current-station"`. Set `journeyArchive.currentStationId` to the verified station and `journeyArchive.currentEraId` to its era. Exactly one station and one era must have `status: "current"`.

## 6. Complete the previous current station

The planner returns `previousCurrentStationId`. Confirm its real end date, replace `Present` with that date, and set its status to completed before moving current status. Never infer an end date.

## 7. Keep NEXT ROUTE final

Keep exactly one `JourneyNextRoute`. Its ID must match `journeyArchive.nextRouteId`; it remains after every era and must never become a historical station.

## 8. Resolve source conflicts

Follow `journeySourcePriorityRules`: direct user confirmation, latest Profile chronology, resume contribution notes, organization portfolio artifacts, then replacement-ready placeholders. Record unresolved conflicts in `journeyAuditIssues`; do not expose the audit question publicly.

## 9. Write photo alt text and captions

Alt text identifies the meaningful visible archive material concisely. Captions explain its confirmed Journey context. Do not use filenames, private contact data, unsupported claims, or identical alt and caption text.

## 10. Run validation

Run `npm exec -- tsc --noEmit` and `npm run build`. In development, inspect Journey Data Audit and ensure `validateJourneyData()` has no blocking errors. Verify the changed station through WORLD, REGION, STATION, and DISTRICT.

## 11. Run scale verification

Open Component Showcase and Journey Scale Lab in development. Confirm 10 TEST ERAs, 40 TEST STATIONS, 100 TEST SUB-STOPS, 200 TEST ARTIFACTS, one synthetic current era and station, and one NEXT ROUTE. Exercise compression, supporting stops, Station Focus, and District. Confirm production output contains no TEST fixture labels.

## 12. Never invent

Never invent dates, employers, schools, roles, responsibilities, outcomes, metrics, awards, ventures, project relationships, artifacts, photographs, or future history. Never add private addresses, phone numbers, housing details, or precise home locations.

## Hypothetical update example: a real internship begins

This is an update procedure, not current biography. Confirm organization, role, start date, and location; register the source; create an EARLY CAREER era only if the real chronology requires it; add the internship station; explicitly decide whether the prior current station remains current or becomes completed; keep one current station and era; keep NEXT ROUTE final; attach only real exported artifacts; then validate and inspect every Journey level.

## Hypothetical update example: a real artifact arrives

Export the real asset, place it under the correct Journey asset folder, add or update its `JourneyArtifact`, connect it to a valid station or sub-stop, and supply every required metadata field. Run validation, inspect Station Focus and District, and verify image fit on mobile and at 200% zoom.
