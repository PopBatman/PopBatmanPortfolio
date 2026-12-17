import {
  professionalContent,
  validateContent,
} from "../content/professional-content";
import { StackControlsProvider } from "../workspace/stack-module";
import { WorkspaceShell } from "../workspace/workspace-shell";

export default function HomePage() {
  const errors = validateContent(professionalContent);
  if (errors.length) throw new Error(errors.join("\n"));
  return (
    <StackControlsProvider>
      <WorkspaceShell />
    </StackControlsProvider>
  );
}
