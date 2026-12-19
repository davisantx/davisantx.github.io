export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface SiteConfig {
  readonly name: string;
  readonly handle: string;
  readonly title: string;
  readonly description: string;
  readonly bio: string;
  readonly url: string;
  readonly locale: string;
  readonly links: readonly SocialLink[];
}

export const SITE: SiteConfig = {
  name: 'Davi Santos',
  handle: '@davisantx',
  title: 'Davi Santos',
  description: 'Construo soluções de software úteis, escaláveis e performáticas.',
  bio: 'Construo soluções de software úteis, escaláveis e performáticas.',
  url: 'https://davisantx.github.io',
  locale: 'pt-BR',
  links: [
    { label: 'github', href: 'https://github.com/davisantx', external: true },
    { label: 'email', href: 'mailto:davisantxl@gmail.com' },
    { label: 'sobre', href: '/sobre/' },
  ],
};
