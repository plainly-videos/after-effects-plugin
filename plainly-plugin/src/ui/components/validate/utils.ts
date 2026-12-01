import type {
  AnyProjectIssue,
  CompIssues,
  FileIssues,
  NameIssues,
  TextLayerIssues,
} from 'plainly-types';
import { ProjectIssueType } from '.';

function isTextLayerIssue(issue: AnyProjectIssue): issue is TextLayerIssues {
  return issue.type === ProjectIssueType.AllCaps;
}

function isCompIssue(issue: AnyProjectIssue): issue is CompIssues {
  return issue.type === ProjectIssueType.Unsupported3DRenderer;
}

function isFileIssue(issue: AnyProjectIssue): issue is FileIssues {
  return issue.type === ProjectIssueType.FileProblem;
}

function isNameIssue(issue: AnyProjectIssue): issue is NameIssues {
  return issue.type === ProjectIssueType.InvalidCharacters;
}

export { isTextLayerIssue, isCompIssue, isFileIssue, isNameIssue };
