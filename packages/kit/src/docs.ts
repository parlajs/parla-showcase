/** The docs: deployed, or on `astro dev` in Parla's `site/` when the showcase runs in dev. */
export const docsUrl = ({ dev, hostname }: { dev: boolean; hostname: string }): string =>
  dev ? `http://${hostname}:4321/parla/` : 'https://parlajs.github.io/parla/';
