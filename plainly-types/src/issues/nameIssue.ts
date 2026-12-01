import type { ProjectIssue, ProjectIssueType } from '../validation';

type NameIssueTarget = 'comp' | 'layer' | 'file';

interface InvalidCharactersIssue
  extends ProjectIssue<ProjectIssueType.InvalidCharacters> {
  targetId: string;
  targetName: string;
  target: NameIssueTarget;
  characters: string[];
}

type NameIssues = InvalidCharactersIssue;

export type { InvalidCharactersIssue, NameIssueTarget, NameIssues };
