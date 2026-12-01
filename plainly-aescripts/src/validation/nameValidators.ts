import type { NameIssues, NameIssueTarget } from 'plainly-types';
import { uuid } from '../utils';
import { ProjectIssueType } from '.';

/**
 * Characters suspected to break project analysis on the Plainly platform
 * when used in item or layer names.
 */
const SUSPICIOUS_CHARACTERS = ["'", '"', '`', '\\'];

function findSuspiciousCharacters(name: string): string[] {
  const found: string[] = [];
  for (let i = 0; i < SUSPICIOUS_CHARACTERS.length; i++) {
    const character = SUSPICIOUS_CHARACTERS[i];
    if (name.indexOf(character) !== -1) {
      found.push(character);
    }
  }
  return found;
}

/**
 * Scans project item names (comps, footage, folders) and explicitly set layer
 * names for characters suspected to break analysis on the Plainly platform.
 *
 * Layers that inherit their name from the source are skipped, as the source
 * item itself is already reported.
 *
 * @returns A list of name issues, one per offending item or layer.
 */
function validateNames(): NameIssues[] {
  const issues: NameIssues[] = [];

  const report = (
    targetId: number,
    targetName: string,
    target: NameIssueTarget,
  ) => {
    const characters = findSuspiciousCharacters(targetName);
    if (characters.length > 0) {
      issues.push({
        id: uuid(),
        type: ProjectIssueType.InvalidCharacters,
        targetId: targetId.toString(),
        targetName,
        target,
        characters,
      });
    }
  };

  for (let i = 1; i <= app.project.numItems; i++) {
    const item = app.project.item(i);
    if (!(item instanceof CompItem)) {
      report(item.id, item.name, 'file');
      continue;
    }

    report(item.id, item.name, 'comp');

    for (let j = 1; j <= item.numLayers; j++) {
      const layer = item.layer(j);
      if (layer.isNameSet) {
        report(layer.id, layer.name, 'layer');
      }
    }
  }

  return issues;
}

/**
 * Serialized variant of `validateNames` for the plugin, which only receives
 * strings back from ExtendScript.
 */
function validateProjectNames(): string {
  return JSON.stringify(validateNames());
}

export { validateNames, validateProjectNames };
