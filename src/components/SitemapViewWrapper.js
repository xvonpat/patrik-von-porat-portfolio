import { StudioTemplate } from './studio/StudioTemplate';
import { SitemapView } from './SitemapView.js';

export function SitemapViewWrapper(props) {
  return (
    <StudioTemplate {...props} title="Visual sitemap" path="sitemap">
      <SitemapView />
    </StudioTemplate>
  );
}

export default SitemapViewWrapper;
