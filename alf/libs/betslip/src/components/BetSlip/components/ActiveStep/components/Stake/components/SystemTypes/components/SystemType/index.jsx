import BetSlipButton from '../../../../../../../BetSlipButton';

const SystemType = ({ systemTitle, selected, onClick }) => (
  <BetSlipButton
    data-role={`${systemTitle}${selected ? ' selected' : ''}`}
    prefixDataRole="system-type"
    isActive={selected}
    view="system"
    onClick={onClick}
  >
    {systemTitle}
  </BetSlipButton>
);

export default SystemType;
