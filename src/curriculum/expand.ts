import type { CourseUnit, Evidence } from './courseTypes'

// Anchor a group to an existing lesson. Its position never becomes a saved identifier.
export function extendPath(
  base: CourseUnit[],
  groups: (({ after: string } | { before: string }) & { units: CourseUnit[] })[],
) {
  const anchors = new Map(base.map((u) => [u.lesson.id, u]))
  const ids = new Set(anchors.keys())
  const leading = new Map<string, CourseUnit[]>()
  const trailing = new Map<string, CourseUnit[]>()
  for (const group of groups) {
    const { units } = group
    const anchorId = 'after' in group ? group.after : group.before
    const additions = 'after' in group ? trailing : leading
    const anchor = anchors.get(anchorId)
    if (!anchor) throw Error(`Missing lesson anchor ${anchorId}`)
    for (const u of units) {
      if (u.concept.area !== anchor.concept.area) throw Error(`Different area at ${anchorId}`)
      if (ids.has(u.lesson.id) || u.lesson.id !== u.concept.id)
        throw Error(`Duplicate or mismatched lesson ${u.lesson.id}`)
      ids.add(u.lesson.id)
    }
    additions.set(anchorId, [
      ...(additions.get(anchorId) ?? []),
      ...units.map((u) => ({ ...u, concept: { ...u.concept, added: true as const } })),
    ])
  }
  const result = base.flatMap((u) => [
    ...(leading.get(u.lesson.id) ?? []),
    u,
    ...(trailing.get(u.lesson.id) ?? []),
  ])
  const earlier = new Set<string>()
  for (const { concept } of result) {
    for (const id of concept.requires)
      if (!earlier.has(id)) throw Error(`Unavailable prerequisite ${id} for ${concept.id}`)
    earlier.add(concept.id)
  }
  return result
}

// Only an explicitly reviewed ID can inherit a set of evidence links.
export function evidenceFor(
  sources: ReadonlyMap<string, string>,
  reviewed: readonly string[],
  links: Pick<Evidence, 'unit' | 'browser'>,
): Record<string, Evidence> {
  const approved = new Set(reviewed)
  return Object.fromEntries(
    [...sources].map(([id, source]) => [
      id,
      approved.has(id)
        ? { source, status: 'verified', ...links }
        : { source, status: 'playable', unit: [], browser: [] },
    ]),
  )
}
