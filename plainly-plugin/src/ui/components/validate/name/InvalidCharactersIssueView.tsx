import type { NameIssues } from 'plainly-types';
import { Issue } from '../Issue';

export const InvalidCharactersIssueView = ({
  issues,
  isOpen,
  onExpandClick,
}: {
  issues: NameIssues[];
  isOpen: boolean;
  onExpandClick: () => void;
}) => {
  const warning =
    'No auto-fix is available. Rename the listed items manually, keeping in mind that expressions referencing them by name need to be updated too.';

  return (
    <Issue
      issues={issues}
      label="Unsupported characters in names"
      description={`Names of compositions, layers or project items containing quotes (' " \`) or backslashes (\\) may cause project analysis or renders to fail on the Plainly platform.`}
      externalLink="https://help.plainlyvideos.com/docs/troubleshooting/analysis-issues"
      isOpen={isOpen}
      warning={warning}
      onExpandClick={onExpandClick}
      onFixClick={() => {}}
    />
  );
};
