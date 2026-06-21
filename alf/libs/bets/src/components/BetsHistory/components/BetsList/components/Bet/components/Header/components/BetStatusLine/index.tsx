import styles from './index.module.css';

type BetStatusLineProps = {
  cardResult?: string;
};

export const BetStatusLine = ({ cardResult = '' }: BetStatusLineProps) => (
  <div
    data-role="bet-status-line"
    className={`${styles.container} ${styles[cardResult]}`}
  />
);
