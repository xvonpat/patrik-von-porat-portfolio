'use client';

import { useEffect, useState } from 'react';
import { Link } from '@payloadcms/ui';
import Image from 'next/image';
import { themes } from './studio/catalog';
import { Icon } from './studio/Icon';
import styles from './studio/Studio.module.css';

const endpoint = '/api/globals/site-settings';

export function BackgroundThemeDashboardCard({ canEdit }) {
  const [values, setValues] = useState(null);
  const [saving, setSaving] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    async function read() {
      try {
        const res = await fetch(endpoint, { signal: controller.signal, cache: 'no-store' });
        if (!res.ok) throw new Error();
        setValues(await res.json());
      } catch {
        if (!controller.signal.aborted)
          setMessage('Could not load appearance. Reload the page or open Site settings.');
      }
    }
    read();
    return () => controller.abort();
  }, []);

  const disabled = !canEdit || !values || Boolean(saving);
  async function save(field, value, name) {
    if (disabled) return;
    setSaving(name);
    setMessage('Saving…');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [field]: value }),
      });
      if (!res.ok) {
        setMessage(
          [401, 403].includes(res.status)
            ? 'Sign in again to make changes.'
            : 'Could not save this change (HTTP ' + res.status + '). Try again or open Site settings.',
        );
        return;
      }
      setValues((prev) => ({ ...prev, [field]: value }));
      setMessage(name + ' saved.');
    } catch {
      setMessage('Network error. Reload the page to check your settings.');
    } finally {
      setSaving('');
    }
  }

  return (
    <>
      <div className={styles.bar}>
        <p>These settings change the public site. Preview a theme in a new tab before activating it.</p>
        <Link href="/admin/globals/site-settings" className={styles.more}>
          Site settings <Icon name="arrow" />
        </Link>
      </div>
      <div className={styles.toggle}>
        <div>
          <h2>Liquid Glass</h2>
          <p>Glass effects on public navigation, cards and buttons. Admin controls are independent.</p>
        </div>
        <a className={styles.more} href="/?liquidGlass=1" target="_blank" rel="noopener noreferrer">
          Preview <Icon name="out" size={14} />
        </a>
        <button
          type="button"
          aria-label="Public Liquid Glass"
          role="switch"
          aria-checked={Boolean(values?.enableLiquidGlass)}
          disabled={disabled}
          onClick={() => save('enableLiquidGlass', !values.enableLiquidGlass, 'Liquid Glass')}
        >
          <span />
        </button>
      </div>
      <div className={styles.bar}>
        <h2>Homepage theme</h2>
        <span role="status">{message || (!values ? 'Loading…' : '')}</span>
      </div>
      <div className={styles.grid}>
        {themes.map(({ id, title, image, description, previewQuery }) => {
          const active = values?.homepageBackground === id;
          return (
            <article key={id} className={styles.theme} data-active={active}>
              <div className={styles.preview}>
                <Image alt="" src={image} width={176} height={176} unoptimized loading="eager" />
                {active && (
                  <span>
                    <Icon name="check" size={14} /> Active
                  </span>
                )}
              </div>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <div className={styles.bar}>
                <a
                  href={'/?theme=' + previewQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={'Preview ' + title}
                  className={styles.more}
                >
                  Preview <Icon name="out" size={14} />
                </a>
                <button
                  type="button"
                  disabled={active || disabled}
                  onClick={() => save('homepageBackground', id, title)}
                  aria-label={'Activate ' + title}
                >
                  {active ? 'Active' : saving === title ? 'Saving…' : 'Activate'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
