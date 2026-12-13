'use client';

import { useState } from 'react';
import { Link } from '@payloadcms/ui';
import Image from 'next/image';
import { GlassLayer } from '../liquid-glass/glass-layer';
import { LiquidGlassProvider, useLiquidGlass } from '../liquid-glass/LiquidGlassProvider';
import { OBSIDIAN_CTA_OPTICS } from '../liquid-glass/obsidian-presets';
import { Icon } from './Icon';
import { Wave } from './Wave';
import { themes, tools } from './catalog';
import styles from './Studio.module.css';

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Europe/Stockholm',
});

function Action({ href, icon, children }) {
  const { enabled } = useLiquidGlass();
  return (
    <Link href={href} prefetch={false} data-glass-host="" className={styles.action}>
      {enabled && (
        <GlassLayer
          backdrop="[data-studio-wave]"
          optics={OBSIDIAN_CTA_OPTICS.primary}
          blur={6}
          tint={0.53}
          pull={false}
        />
      )}
      <Icon name={icon} />
      {children}
    </Link>
  );
}

function Recent({ sections }) {
  const [active, setActive] = useState(0);
  const section = sections[active] || sections[0];
  const base = '/admin/collections/' + section.slug;
  return (
    <section className={styles.panel}>
      <div className={styles.bar}>
        <h2>Recently edited</h2>
        <Link href={base} className={styles.more}>
          All {section.label.toLowerCase()} <Icon name="arrow" size={15} />
        </Link>
      </div>
      <div role="group" aria-label="Recent content" className={styles.filters}>
        {sections.map(({ label, slug, totalDocs }, i) => (
          <button type="button" key={slug} aria-pressed={section.slug === slug} onClick={() => setActive(i)}>
            {label} <small>{totalDocs}</small>
          </button>
        ))}
      </div>
      <div className={styles.rows}>
        {!section.rows && <p>Recent edits are unavailable. Open the full list to try again.</p>}
        {section.rows?.length === 0 && <p>No {section.label.toLowerCase()} yet.</p>}
        {section.rows?.map((row) => (
          <Link className={styles.row} prefetch={false} key={row.id} href={base + '/' + row.id}>
            <span className={styles.doc}>
              <Icon name={section.icon} size={19} />
            </span>
            <span className={styles.name}>
              {row.title || 'Untitled'}
              {row.updatedAt && (
                <time dateTime={row.updatedAt}>{dateFormat.format(new Date(row.updatedAt))}</time>
              )}
            </span>
            {row.status && (
              <span className={styles.status} data-state={row.status}>
                {row.status}
              </span>
            )}
            <Icon name="arrow" size={16} />
          </Link>
        ))}
      </div>
      {section.canCreate && (section.slug === 'gallery-albums' || !section.rows?.length) && (
        <Link className={styles.add} prefetch={false} href={base + '/create'}>
          <Icon name="plus" />
          {section.create}
        </Link>
      )}
    </section>
  );
}

export function Overview({ sections, theme, settings, today }) {
  const current = themes.find((item) => item.id === theme);
  return (
    <div className={styles.page}>
      <section className={styles.hero} data-studio-wave="">
        <Wave />
        <p className={styles.eyebrow}>{today}</p>
        <h1 className={styles.heading}>Studio overview</h1>
        <div className={styles.actions}>
          <LiquidGlassProvider enabled>
            {sections
              .filter((item) => item.canCreate && item.slug !== 'gallery-albums')
              .map((item) => (
                <Action
                  key={item.slug}
                  href={'/admin/collections/' + item.slug + '/create'}
                  icon={item.icon === 'file' ? 'plus' : item.icon}
                >
                  {item.create}
                </Action>
              ))}
            <Action href="/admin/workbench" icon="pen">
              Workbench
            </Action>
          </LiquidGlassProvider>
        </div>
      </section>
      <div className={styles.columns}>
        {sections.length > 0 && <Recent sections={sections} />}
        <div className={styles.aside}>
          {settings && (
            <section className={styles.appearance}>
              {current && (
                <Image alt="" width={174} height={174} src={current.image} unoptimized loading="eager" />
              )}
              <div>
                <p className={styles.eyebrow}>Homepage theme</p>
                <h2>{current?.title || 'Appearance'}</h2>
                <Link href="/admin/appearance" prefetch={false} className={styles.more}>
                  Edit appearance <Icon name="arrow" size={15} />
                </Link>
              </div>
            </section>
          )}
          <section className={styles.panel}>
            <h2>Insights</h2>
            {tools.map((tool) => (
              <Link key={tool.href} className={styles.row} prefetch={false} href={tool.href}>
                <span className={styles.doc}>
                  <Icon name={tool.icon} size={19} />
                </span>
                <span className={styles.name}>
                  {tool.label}
                  <small>{tool.hint}</small>
                </span>
                <Icon name="arrow" size={16} />
              </Link>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
