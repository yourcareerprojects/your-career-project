# Feature: Explore search

**Status:** Implemented.  
**Extends:** Explore Roles (`/explore-roles`, `RoleSearch.jsx`).  
**Does not change:** Career Puzzle search, occupation detail, or the missing-role report contract.

Explore Roles becomes a search across the four catalogs the product already stores: roles, school forms, apprenticeships, and study programs. A type filter sits beside the existing domain filter. Selecting a result still opens a detail view, and the current role flow stays intact.

---

## 1. Why

`/explore-roles` searches occupations only (`GET /api/occupations/search`). Titles, ESCO alternative titles, and an optional domain (industry) filter are already there. The query and domain live in the URL, so Back from a role restores the list.

School forms, apprenticeships, and study programs already exist as their own collections and are searchable inside Career Puzzle (`GET /api/catalog/search`). That search is a different surface: it requires a type, requires at least two characters, ignores domain, and opens inside the puzzle rather than as a page.

People looking for a next step often have a school, an Ausbildung, or a degree in mind, not only a job title. The missing-role note already anticipates German apprenticeship titles. This feature puts those catalogs on the same page as roles.

## 2. What the user can do

On Explore, the user can:

1. Type a name and see matching roles, school forms, apprenticeships, and study programs together.
2. Restrict the list to one type with a filter placed directly beside the domain filter.
3. Keep using the domain filter for roles, apprenticeships, and study programs. School forms stay in the results for every domain, because a school form opens a path into most domains.
4. Open a result and return to the same query, domain, and type.

The page keeps the current search habits: 300 ms debounce, at least two characters unless a domain is selected, clear button, result count, match hint, and synonym chips where the catalog has synonyms.

## 3. Filters

The search field stays full width on small screens and shares a row with the filters from the `sm` breakpoint up, as it does today. Order on that row: search field, **type**, **domain**.

### 3.1 Type

| Value | URL `type` | What is searched |
| --- | --- | --- |
| All | omitted | Roles, school forms, apprenticeships, and study programs |
| Roles | `role` | Occupations, current behavior |
| School forms | `schoolform` | `SchoolForm` |
| Apprenticeships | `apprenticeship` | `Apprenticeship` |
| Study programs | `studyProgram` | `StudyProgram` |

Default is **All**. An unknown `type` is a 400 from the API and is dropped by the page, which then shows All.

Labels (EN / DE): All / Alle, Roles / Rollen, School forms / Schulformen, Apprenticeships / Ausbildungen, Study programs / Studiengänge.

### 3.2 Domain

The domain control stays the industry autocomplete (`listIndustryOptions`). It filters records that store `domain` with the same canonical English labels as today (`OCCUPATION_DOMAIN_VALUES`, via `listOccupationDomainFilterValues`).

| Type | Domain filter |
| --- | --- |
| All | Applied to roles, apprenticeships, and study programs. Every matching school form stays in the list as well. A school form has a category (`allgemeinbildend`, `beruflich`, `zweiter_bildungsweg`) and no domain of its own, and it still enables most domains, so a domain never removes it. |
| Roles, Apprenticeships, Study programs | Applied to that catalog. A domain alone is enough to search, as a domain alone is enough for roles today. |
| School forms | The control stays enabled, and the selected domain stays in the URL. It does not narrow the school forms. With a domain and no text, the list is every active school form. With text, the list is every school form the text matches. |

`UNASSIGNED` stays hidden as a chip, matching the role list.

A school-form category filter is out of scope. Category is shown on the row, not offered as a second filter.

## 4. Search rules

Active only records (`status: active` for the three education catalogs; the simulation pool filter for roles).

Text match:

- **Roles.** Unchanged. Canonical title, ESCO alternative titles, and the current ranker (`classifyOccupationSearchMatch`, `compareOccupationSearchResults`). Hidden titles stay off unless a caller passes `includeHidden`; this page does not.
- **School forms.** Title in the UI language and `synonyms`, case-insensitive substring. "real" matches both "Realschule" and "Abendrealschule", and a synonym that contains the text matches the same way. This page does not use the word-boundary matcher from `searchCatalogItems`.
- **Apprenticeships and study programs.** Localized title only, whole word or start of a word. These collections have no synonym field.

Ranking inside one type stays with the existing comparators. **All** merges the four lists with that same ordering (title match before synonym match, then title). The page does not add a new cap: a single type returns its full ranked list, and All returns the merged ranked list. Domain-only All can be long, which is the same characteristic domain-only role search has today.

A query shorter than two characters with no domain returns no rows and the existing minimum-length hint. A domain alone includes every active school form when the type is All or School forms, together with the domain-filtered roles, apprenticeships, and study programs for All.

## 5. Result row

Each row is one catalog record.

| Catalog | Identity | Extra chips |
| --- | --- | --- |
| Role | `CareerPath.escoId` | Domain, up to two synonym previews, "Matched via …" when the hit is not the title |
| School form | `SchoolForm.key` | Category label, synonym chips, match hint when a synonym hit |
| Apprenticeship | `Apprenticeship.key` | Domain |
| Study program | `StudyProgram.key` (`subjectKey.degreeLevel`) | Degree level (bachelor, master, staatsexamen, staatsexamen-2, staatsexamen-3, diplom) and domain. Bachelor and master of one subject stay two rows. |

When the type filter is All, every row also shows a type chip so a mixed list stays readable. A single-type search omits that chip; the filter already names the list.

The count line counts the merged list ("N matches"), not "possible roles", unless the type filter is Roles. The Roles wording stays as it is now.

Empty copy follows the active type. All uses a generic title and subtitle. Roles keeps the current empty title, subtitle, and missing-role report.

## 6. Opening a result

| Type | Destination | Back |
| --- | --- | --- |
| Role | Existing `/role/:escoId` | Existing return path, now including `type` when set |
| School form | `/explore/schoolform/:key` | Search URL (`q`, `domain`, `type`) |
| Apprenticeship | `/explore/apprenticeship/:key` | Same |
| Study program | `/explore/study-program/:key` | Same |

Education detail pages render the existing `CatalogItemDetail` body from `GET /api/catalog/detail`. They are read-only. They do not add the item to a career puzzle, and they do not link onward into puzzle editing.

Unknown or deprecated ids use the same not-found pattern as a missing role.

## 7. Missing-role report

`MissingRoleReport` stays on the Roles filter only, in both placements it has today (empty state and under a non-empty role list). All and the education types show a plain empty state and do not offer the report. A query that found a school form should not also invite a missing-role email.

The report API, email body, and `/explore-roles?q=&domain=` link stay valid. `type` is not part of that link.

## 8. Copy and entry points

The route stays `/explore-roles`. Saved-search links, the mobile More hub, the layout title, and missing-role emails already point there.

| Surface | EN | DE |
| --- | --- | --- |
| Menu, page title, hub card | Explore | Entdecken |
| Subtitle | Search roles, school forms, apprenticeships, and study programs by name. | Suche Rollen, Schulformen, Ausbildungen und Studiengänge nach Namen. |
| Search placeholder | Search by title or synonym… | Nach Titel oder Synonym suchen… |
| Hub card description | Browse roles, school forms, apprenticeships, and study programs. | Rollen, Schulformen, Ausbildungen und Studiengänge durchsuchen. |
| Saved & Search subtitle | Explore roles and education paths, review your history, or open saved simulations and career paths. | Entdecke Rollen und Bildungswege, sieh dir deinen Verlauf an oder öffne gespeicherte Simulationen und Karrierewege. |
| Type filter label | Type | Art |
| Detail back link | Back to search | Zurück zur Suche |

Role detail keeps its own title ("Role Details" / "Rollendetails"). Education pages use the item title as the header and a type label as the description (School form, Apprenticeship, Study program).

Strings live in `dashboard` next to `roleSearch` (EN and DE). The Roles-only strings stay for the Roles filter and for role detail errors.

## 9. API

New endpoint, so puzzle search and `GET /api/occupations/search` keep their current contracts.

`GET /api/explore/search?q=&domain=&type=&limit=`

- `type` omitted means all four catalogs. Allowed values: `role`, `schoolform`, `apprenticeship`, `studyProgram`.
- `domain` uses the same parser as occupation search. A non-empty invalid domain is 400.
- `domain` filters roles, apprenticeships, and study programs. It never removes school forms. For `type=all` or `type=schoolform`, a domain with an empty `q` returns every active school form.
- `limit` is optional. Omitted means the full ranked list. A number is clamped to 1–50, matching occupation search.
- Short `q` and no effective domain returns `{ success: true, results: [] }`.

Each result:

```json
{
  "entityType": "role",
  "entityId": "http://data.europa.eu/esco/occupation/…",
  "title": "Software developer",
  "domain": "Information and communications technology",
  "degreeLevel": null,
  "schoolCategory": null,
  "matchedBy": "title",
  "matchedValue": "Software developer",
  "synonymsPreview": ["Application developer"]
}
```

`entityId` is `escoId` for a role and `key` for the other three. `degreeLevel` is set only for study programs. `schoolCategory` is set only for school forms. `synonymsPreview` is set for roles and school forms, and is an empty array otherwise.

Implementation fans out to the existing role matcher and to substring matching for school-form titles and synonyms. Apprenticeships and study programs keep their word-boundary title match, plus the domain predicate. The merged list always keeps the school-form hits when a domain is set. This endpoint does not widen `SEARCHABLE_ENTITY_TYPES` on the puzzle search, and it does not teach `/api/catalog/search` about domain or substring matching. Career Puzzle keeps its current word-boundary school-form search.

## 10. Client

`RoleSearch.jsx` gains the type control and reads `type` the same way it reads `domain`. One hook calls `/api/explore/search`. When the type is Roles, the page may keep calling `/api/occupations/search` instead; the rows must look the same either way. One explore endpoint is the simpler client.

URL replace-updates, as today:

- `q` from the text field
- `domain` from the industry value
- `type` only when it is not All

Selecting a row navigates with `state.returnTo` set to the current search URL.

## 11. Out of scope

- Adding a result to a career puzzle from this page.
- A missing-item report for school forms, apprenticeships, or study programs.
- A school-form category filter.
- New synonym fields on apprenticeships or study programs.
- Changing Career Puzzle typeahead, suggestion ranking, or catalog detail inside the puzzle.
- Renaming `/explore-roles` or `/role/:escoId`.

## 12. Acceptance

1. Opening `/explore-roles` with no query shows the type filter beside Domain, default All, and no result list.
2. `informatik` with All returns roles, apprenticeships, and study programs whose titles match, plus school forms only when the title or a synonym matches. Study programs include the degree level. Rows show a type chip.
3. Type = Roles reproduces today's role ranking, synonym preview, domain chip, role navigation, and missing-role report.
4. Type = School forms leaves Domain enabled and keeps `domain` in the URL. "real" returns both Realschule and Abendrealschule, including when the match is only inside a synonym.
5. Type = Apprenticeships or Study programs with only a domain lists active records in that domain, with no minimum text.
6. All plus a domain filters roles, apprenticeships, and study programs, and still lists every school form that matches the text. With no text, it lists every active school form.
7. Back from a role, school form, apprenticeship, or study program restores `q`, `domain`, and `type`.
8. `/api/occupations/search` and `/api/catalog/search` responses stay unchanged for existing callers.
9. English and German strings exist for the new title, filters, empty states, type chips, degree levels, school categories, and detail back link.
