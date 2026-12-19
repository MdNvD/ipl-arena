import heroStadium from './hero-stadium.jpg';
import heroPlayer from './hero-player.jpg';
import mediaHighlight1 from './media-highlight-1.jpg';
import mediaHighlight2 from './media-highlight-2.jpg';
import mediaHighlight3 from './media-highlight-3.jpg';
import news1 from './news-1.jpg';
import news2 from './news-2.jpg';
import news3 from './news-3.jpg';
import playerCskWk from './player-csk-wk.jpg';
import playerMiPace from './player-mi-pace.jpg';
import playerMi360 from './player-mi-360.jpg';

export const MEDIA_ASSETS = {
  heroStadium,
  heroPlayer,
  mediaHighlight1,
  mediaHighlight2,
  mediaHighlight3,
  news1,
  news2,
  news3,
  playerCskWk,
  playerMiPace,
  playerMi360,
  // Reuse high-resolution local studio imagery with team-color grading for remaining cards
  playerRcbBat: mediaHighlight1,
  playerMiOpen: heroPlayer,
  playerMiAr: mediaHighlight2,
} as const;

export type MediaAssetKey = keyof typeof MEDIA_ASSETS;

export function getMediaAsset(key: string): string {
  return MEDIA_ASSETS[key as MediaAssetKey] ?? MEDIA_ASSETS.heroStadium;
}
