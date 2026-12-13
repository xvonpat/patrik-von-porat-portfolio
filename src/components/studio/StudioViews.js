import { BackgroundThemeDashboardCard } from '../BackgroundThemeDashboardCard';
import { VercelAnalyticsDashboard } from '../VercelAnalyticsDashboard';
import styles from './Studio.module.css';

import { StudioTemplate } from './StudioTemplate';

function StudioView({ title, children, ...props }) {
  return (
    <StudioTemplate {...props} title={title}>
      <div className={styles.page + ' studio-view'}>
        <h1 className={styles.heading}>{title}</h1>
        {children}
      </div>
    </StudioTemplate>
  );
}

export function AppearanceView(props) {
  const settings = props.initPageResult.permissions?.globals?.['site-settings'];
  return (
    <StudioView {...props} title="Appearance" path="appearance">
      {settings?.read ? (
        <BackgroundThemeDashboardCard canEdit={Boolean(settings.update)} />
      ) : (
        <p>Site settings unavailable.</p>
      )}
    </StudioView>
  );
}

export function AnalyticsView(props) {
  return (
    <StudioView {...props} title="Analytics" path="analytics">
      <VercelAnalyticsDashboard />
    </StudioView>
  );
}
