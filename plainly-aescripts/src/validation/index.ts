import type { AnyProjectIssue } from 'plainly-types';
import { getAllComps } from '../utils';
import { fixUnsupported3DRendererIssue, validateComps } from './compValidators';
import { validateFiles } from './fileValidators';
import { validateNames } from './nameValidators';
import { validateTextLayers } from './textValidators';

enum ProjectIssueType {
  AllCaps = 'AllCaps',
  Unsupported3DRenderer = 'Unsupported3DRenderer',
  FileProblem = 'FileProblem',
  InvalidCharacters = 'InvalidCharacters',
}

function validateProject(): string {
  const comps = getAllComps(app.project);

  const textIssues = validateTextLayers(comps);
  const compIssues = validateComps(comps);
  const fileIssues = validateFiles();
  const nameIssues = validateNames();

  const issues: AnyProjectIssue[] = [
    ...textIssues,
    ...compIssues,
    ...fileIssues,
    ...nameIssues,
  ];

  return JSON.stringify(issues);
}

function fixAllIssues(
  issues: AnyProjectIssue[],
  ignoreFixing: {
    [key in ProjectIssueType]?: boolean;
  },
) {
  app.beginUndoGroup('fix all');

  try {
    for (let i = 0; i < issues.length; i++) {
      const issue = issues[i];
      if (
        issue.type === ProjectIssueType.Unsupported3DRenderer &&
        !ignoreFixing[ProjectIssueType.Unsupported3DRenderer]
      ) {
        fixUnsupported3DRendererIssue(issue.compId);
      }
    }
  } finally {
    app.endUndoGroup();
  }
}

export { validateProject, fixAllIssues, ProjectIssueType };
