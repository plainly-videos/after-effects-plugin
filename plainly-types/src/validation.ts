import type {
  CompIssues,
  FileIssues,
  NameIssues,
  TextLayerIssues,
} from './issues';

enum ProjectIssueType {
  AllCaps = 'AllCaps',
  Unsupported3DRenderer = 'Unsupported3DRenderer',
  FileProblem = 'FileProblem',
  InvalidCharacters = 'InvalidCharacters',
}

interface ProjectIssue<T extends ProjectIssueType> {
  id: string;
  type: T;
}

type AnyProjectIssue = TextLayerIssues | CompIssues | FileIssues | NameIssues;

export type { ProjectIssueType, ProjectIssue, AnyProjectIssue };
