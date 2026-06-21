import styles from './index.module.css';

// need to have width here before for correct banner size.
// actual CasinoCategoriesSidebar mounter via portal after render, so banner gets wrong size calcs
// FYI: this width being set to auto after actual CasinoCategoriesSidebar render

const CasinoCategoriesSidebarContainer = () => (
  <div
    className={styles.general}
    id="games-sidebar"
    style={{ width: '222px' }} // side bar width + its margin
  />
);

export default CasinoCategoriesSidebarContainer;
