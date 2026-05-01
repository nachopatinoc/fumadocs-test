import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';
import { defineI18nUI } from 'fumadocs-ui/i18n';
import { i18n } from './i18n';

export const i18nUI = defineI18nUI(i18n, {
  en: {
    displayName: 'English',
  },
  es: {
    displayName: 'Español',
  },
});

export function baseOptions(locale = 'es'): BaseLayoutProps {
  void locale;
  return {
    nav: {
      // JSX supported
      title: appName,
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
