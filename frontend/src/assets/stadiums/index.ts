import cskStadium from './csk.jpg';
import miStadium from './mi.jpg';
import rcbStadium from './rcb.jpg';
import kkrStadium from './kkr.jpg';
import srhStadium from './srh.jpg';
import rrStadium from './rr.jpg';
import dcStadium from './dc.jpg';
import pbksStadium from './pbks.jpg';
import gtStadium from './gt.jpg';
import lsgStadium from './lsg.jpg';
import defaultStadium from '../hero-stadium.jpg';

export const TEAM_STADIUM_IMAGES: Record<string, string> = {
  CSK: cskStadium,
  MI: miStadium,
  RCB: rcbStadium,
  KKR: kkrStadium,
  SRH: srhStadium,
  RR: rrStadium,
  DC: dcStadium,
  PBKS: pbksStadium,
  GT: gtStadium,
  LSG: lsgStadium,
};

export function getTeamStadiumImage(code: string): string {
  return TEAM_STADIUM_IMAGES[code.toUpperCase()] ?? defaultStadium;
}
