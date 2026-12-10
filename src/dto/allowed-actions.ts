// DTO for the actions an actor may perform. It carries NO decision, NO score
// and NO moral judgement — only opaque action ids and the reason for a block.
export interface AllowedActions {
  readonly actions: readonly string[];
  readonly readOnly: boolean;
  /** Cross-axis violation codes that forced read-only. Empty when clean. */
  readonly blockedBy: readonly string[];
}

export function makeAllowedActions(
  actions: readonly string[],
  blockedBy: readonly string[] = [],
): AllowedActions {
  return Object.freeze({
    actions: Object.freeze([...actions]),
    readOnly: blockedBy.length > 0,
    blockedBy: Object.freeze([...blockedBy]),
  });
}
