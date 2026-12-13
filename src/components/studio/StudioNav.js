'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useAuth, useEntityVisibility } from '@payloadcms/ui';
import { usePathname } from 'next/navigation';
import { Icon } from './Icon';
import { libraries, shortcuts, tools } from './catalog';

function NavLinks({ items }) {
  const path = usePathname()?.replace(/\/$/, '');
  return items.map(({ href, icon, label }) => (
    <Link
      href={href}
      key={href}
      prefetch={false}
      className="studio-link"
      aria-current={path === href ? 'page' : undefined}
    >
      <Icon name={icon} />
      {label}
    </Link>
  ));
}

function Finder({ items }) {
  const dialog = useRef(null);
  const input = useRef(null);
  const [shown, setShown] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const matches = items.filter((item) => item.label.toLowerCase().includes(query.toLowerCase().trim()));

  function open() {
    setIndex(0);
    setQuery('');
    setShown(true);
  }

  // Payload makes the collapsed sidebar inert. Keep the dialog outside that tree.
  useEffect(() => {
    if (!shown) return;
    dialog.current.showModal();
    input.current.focus();
  }, [shown]);

  useEffect(() => {
    function key(event) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
      if (event.target.closest?.('input,textarea,[contenteditable="true"],[role="textbox"]')) return;
      event.preventDefault();
      open();
    }
    window.addEventListener('keydown', key);
    window.addEventListener('studio-find', open);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('studio-find', open);
    };
  }, []);

  function navigate(event) {
    if (!matches.length) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      dialog.current.querySelectorAll('a')[index]?.click();
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = (index + (event.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length;
      setIndex(next);
      dialog.current.querySelectorAll('a')[next]?.scrollIntoView({ block: 'nearest' });
    }
  }
  return (
    <>
      <button className="studio-find" type="button" onClick={open} aria-haspopup="dialog">
        <Icon name="search" />
        Jump to…<kbd>Ctrl K</kbd>
      </button>
      {shown &&
        createPortal(
          <dialog
            ref={dialog}
            className="studio-dialog"
            aria-label="Jump to a page"
            onClose={() => setShown(false)}
            onClick={(e) => {
              if (e.target === dialog.current) dialog.current.close();
            }}
          >
            <div>
              <div className="studio-field">
                <Icon name="search" size={20} />
                <input
                  ref={input}
                  value={query}
                  aria-label="Find a page"
                  placeholder="Find a page or action…"
                  onKeyDown={navigate}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setIndex(0);
                    dialog.current.querySelector('section').scrollTop = 0;
                  }}
                />
                <button type="button" aria-label="Close" onClick={() => dialog.current.close()}>
                  <Icon name="close" />
                </button>
              </div>
              <section>
                {matches.map(({ href, icon, label }, i) => (
                  <Link
                    href={href}
                    prefetch={false}
                    key={href}
                    className="studio-link"
                    data-current={i === index}
                    onClick={() => dialog.current.close()}
                  >
                    <Icon name={icon || 'file'} />
                    {label}
                  </Link>
                ))}
                {!matches.length && <p role="status">No matching pages.</p>}
              </section>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}

export function StudioActions() {
  return (
    <div className="studio-actions">
      <button
        type="button"
        className="studio-find"
        aria-label="Jump to a page"
        aria-haspopup="dialog"
        onClick={() => window.dispatchEvent(new Event('studio-find'))}
      >
        <Icon name="search" />
        <span>Jump to…</span>
        <kbd>Ctrl K</kbd>
      </button>
      <a className="studio-link" href="/" target="_blank" rel="noopener noreferrer" aria-label="View website">
        <span>View site</span>
        <Icon name="out" size={15} />
      </a>
    </div>
  );
}

export function StudioNav() {
  const { permissions } = useAuth();
  const { isEntityVisible } = useEntityVisibility();
  const canSee = (slug) =>
    permissions?.collections?.[slug]?.read && isEntityVisible({ collectionSlug: slug });
  const settings =
    permissions?.globals?.['site-settings']?.read && isEntityVisible({ globalSlug: 'site-settings' });
  const top = shortcuts.filter((item) => item.icon !== 'theme' || settings);
  const actions = libraries
    .filter(({ slug }) => canSee(slug) && permissions.collections[slug].create)
    .map(({ slug, create }) => ({
      href: '/admin/collections/' + slug + '/create',
      label: create,
      icon: 'plus',
    }));
  const names = {
    posts: 'Posts',
    categories: 'Post categories',
    media: 'Media',
    'gallery-images': 'Gallery images',
    'gallery-albums': 'Gallery albums',
    'gallery-categories': 'Gallery categories',
    'admin-links': 'Admin links',
    users: 'Users',
  };
  const collections = Object.keys(names)
    .filter(canSee)
    .map((slug) => ({ href: '/admin/collections/' + slug, label: names[slug] }));
  const globals = settings
    ? [{ href: '/admin/globals/site-settings', label: 'Site settings', icon: 'theme' }]
    : [];
  return (
    <div className="studio-top">
      <Link className="studio-brand" href="/admin">
        <span aria-hidden="true" />
        vonporat <b>STUDIO</b>
      </Link>
      <Finder
        items={[
          ...actions,
          ...top,
          ...collections,
          ...globals,
          ...tools,
          { href: '/admin/account', label: 'My account' },
        ]}
      />
      <NavLinks items={top} />
    </div>
  );
}

export function StudioTools() {
  return (
    <div className="studio-tools">
      <p>Insights</p>
      <NavLinks items={tools} />
      <a className="studio-link studio-public" href="/" target="_blank" rel="noopener noreferrer">
        <Icon name="out" />
        View site
      </a>
    </div>
  );
}
