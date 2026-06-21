import { Box } from '@alf/uikit';
import { LocalizedLink } from '@namespace/i18n';

import styles from './index.module.css';

const clubsList = [
  {
    isShow: false,
    link: 'https://www.uagc.org.ua/',
    icon: '/minio/footer/snippets/clubs/LOGOUGCRV_eng.svg'
  },
  {
    isShow: true,
    link: 'https://www.mastercard.ua/uk-ua.html',
    icon: '/minio/footer/snippets/clubs/securecode.svg'
  },
  {
    isShow: true,
    link: 'https://www.visa.com.ua/uk_UA',
    icon: '/minio/footer/snippets/clubs/VerifiedByVisa.svg'
  },
  {
    isShow: false,
    link: 'https://www.pcisecuritystandards.org/',
    icon: '/minio/footer/snippets/clubs/Group.svg'
  }
];

const ClubsList = () => {
  return (
    <Box justify="center" gap="ms" wrap={true} className={styles.clubsList}>
      {clubsList
        .filter((club) => club.isShow)
        .map(({ icon, link }) => {
          return (
            <Box
              key={icon}
              component={LocalizedLink}
              // @ts-expect-error target doesn't exist in Box props - just add it there or other way ?
              target="_blank"
              to={link}
            >
              <img src={icon} alt="" className={styles.icon} />
            </Box>
          );
        })}
    </Box>
  );
};

export default ClubsList;
