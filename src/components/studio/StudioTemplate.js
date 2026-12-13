import { notFound, redirect } from 'next/navigation';
import { DefaultTemplate } from '@payloadcms/next/templates';
import { SetStepNav } from '@payloadcms/ui';

export function StudioTemplate({ initPageResult, params, searchParams, title, path, children }) {
  const { req, permissions, visibleEntities, locale } = initPageResult;
  // Payload delegates access checks to custom views. Check before rendering their children.
  if (!req.user) redirect('/admin/login?redirect=' + encodeURIComponent('/admin/' + path));
  if (!permissions?.canAccessAdmin) notFound();
  return (
    <DefaultTemplate
      req={req}
      payload={req.payload}
      user={req.user}
      i18n={req.i18n}
      params={params}
      searchParams={searchParams}
      permissions={permissions}
      locale={locale}
      visibleEntities={visibleEntities}
      viewType="custom"
      viewActions={req.payload.config.admin.components.actions}
    >
      <SetStepNav nav={[{ label: title }]} />
      {children}
    </DefaultTemplate>
  );
}
