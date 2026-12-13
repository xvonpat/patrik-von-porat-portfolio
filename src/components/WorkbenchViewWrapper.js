import { StudioTemplate } from './studio/StudioTemplate';
import { WorkbenchView } from './WorkbenchView.js';

export function WorkbenchViewWrapper(props) {
  return (
    <StudioTemplate {...props} title="Workbench" path="workbench">
      <WorkbenchView />
    </StudioTemplate>
  );
}

export default WorkbenchViewWrapper;
