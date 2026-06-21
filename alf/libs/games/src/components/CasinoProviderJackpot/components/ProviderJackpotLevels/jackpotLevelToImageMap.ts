import amusnetLevel1Image from '../../images/amusnet/level1Block.png';
import amusnetLevel2Image from '../../images/amusnet/level2Block.png';
import amusnetLevel3Image from '../../images/amusnet/level3Block.png';
import amusnetLevel4Image from '../../images/amusnet/level4Block.png';
import amusnetEgyptQuestLevel1Image from '../../images/amusnetEgyptQuest/level1Block.png';
import amusnetEgyptQuestLevel2Image from '../../images/amusnetEgyptQuest/level2Block.png';
import amusnetEgyptQuestLevel3Image from '../../images/amusnetEgyptQuest/level3Block.png';
import amusnetEgyptQuestLevel4Image from '../../images/amusnetEgyptQuest/level4Block.png';
import amusnetGoldenCoinsLevel1Image from '../../images/amusnetGoldenCoins/level1Block.png';
import amusnetGoldenCoinsLevel2Image from '../../images/amusnetGoldenCoins/level2Block.png';
import egtLevel1Image from '../../images/egt/level1Block.png';
import egtLevel2Image from '../../images/egt/level2Block.png';
import egtLevel3Image from '../../images/egt/level3Block.png';
import egtLevel4Image from '../../images/egt/level4Block.png';
import egtBellLinkLevel1Image from '../../images/egtBellLink/level1Block.png';
import egtBellLinkLevel2Image from '../../images/egtBellLink/level2Block.png';
import pateplayLevel1Image from '../../images/pateplay/level1Block.png';
import pateplayLevel2Image from '../../images/pateplay/level2Block.png';
import pateplayLevel3Image from '../../images/pateplay/level3Block.png';
import pateplayLevel4Image from '../../images/pateplay/level4Block.png';
import playsonLevel1 from '../../images/playson/playsonJackpotLogo.png';
import pragmaticPlayLevel1Image from '../../images/pragmaticPlay/level1Block.png';
import pragmaticPlayLevel2Image from '../../images/pragmaticPlay/level2Block.png';
import pragmaticPlayLevel3Image from '../../images/pragmaticPlay/level3Block.png';
import pragmaticPlayLevel4Image from '../../images/pragmaticPlay/level4Block.png';

export const jackpotLevelToImageMap: Record<string, string[]> = {
  // pragmatic jackpot
  '147': [
    pragmaticPlayLevel1Image,
    pragmaticPlayLevel2Image,
    pragmaticPlayLevel3Image,
    pragmaticPlayLevel4Image
  ],

  // playson jackpot
  '121': [playsonLevel1],

  // egt Clover Chance jackpot
  '10219_Clover Chance': [
    egtLevel1Image,
    egtLevel2Image,
    egtLevel3Image,
    egtLevel4Image
  ],

  // pateplay jackpot
  '10231': [
    pateplayLevel1Image,
    pateplayLevel2Image,
    pateplayLevel3Image,
    pateplayLevel4Image
  ],

  // amusnet jackpot
  '27': [
    amusnetLevel1Image,
    amusnetLevel2Image,
    amusnetLevel3Image,
    amusnetLevel4Image
  ],

  // amusnet egypt-quest jackpot
  '27_EQ': [
    amusnetEgyptQuestLevel1Image,
    amusnetEgyptQuestLevel2Image,
    amusnetEgyptQuestLevel3Image,
    amusnetEgyptQuestLevel4Image
  ],

  // amusnet golden coins jackpot
  '27_GCL': [amusnetGoldenCoinsLevel1Image, amusnetGoldenCoinsLevel2Image],

  // egt bell-link jackpot
  '10219_Bell Link': [egtBellLinkLevel1Image, egtBellLinkLevel2Image]
};
