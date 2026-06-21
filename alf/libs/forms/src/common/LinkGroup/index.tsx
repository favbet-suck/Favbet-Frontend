import { Box, BoxDirectionOptions, JustifyOptions } from '@alf/uikit';

import styles from './index.module.css';

type Link = {
  icon: string;
  url: string;
  alt: string;
};

type LinkGroupProps = {
  links?: Link[];
  direction?: BoxDirectionOptions;
  justify?: JustifyOptions;
  className?: string;
};

const LinkGroup = ({
  links = [],
  direction = 'row',
  justify = 'start',
  className = ''
}: LinkGroupProps) => (
  <Box
    className={className}
    direction={direction}
    padding={links.length ? 'm 0 0' : '0'}
    justify={justify}
  >
    {links.map(({ icon, url, alt }) => (
      <a
        key={icon}
        className={styles.link}
        href={url}
        target="_blank"
        rel="noreferrer"
      >
        <img className={styles.icon} src={icon} alt={alt} />
      </a>
    ))}
  </Box>
);

export default LinkGroup;
