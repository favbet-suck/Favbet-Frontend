import styles from './index.module.css';

const BetSlipButton = ({
  onClick,
  view = 'fix', // can be ['fix', 'system']
  isActive,
  disabled,
  children,
  className = '',
  'data-role': dataRole,
  prefixDataRole = ''
}) => {
  return (
    <button
      data-role={dataRole && `betslip${prefixDataRole}-${dataRole}`}
      onClick={onClick}
      className={`
        ${className}
        ${styles.betSlipButton}
        ${styles[view]} 
        ${isActive ? styles.active : ''}
        ${disabled ? styles.disabled : ''}
     `}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default BetSlipButton;
