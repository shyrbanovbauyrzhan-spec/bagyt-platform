import { runQuest } from './quest.js?v=89';
import { ANKETA } from './tests/anketa.js?v=81';
import { TYPES16, PORTRAITS, AXES } from './tests/types16.js?v=81';
import { GARDNER, INTEL, LEVEL_TEXT, levelOf, DEEP, portrait } from './tests/gardner.js?v=82';
import { downloadPdf, simplePages, radarSvg } from './report.js?v=79';
import { planetSvg } from './planets.js?v=39';
import { KLIMOV, KTYPES, K_LEVEL, K_LEVEL_TEXT, kPortrait } from './tests/klimov.js?v=82';
import { ENNEA } from './tests/enneagram.js?v=89';
import { RIASEC } from './tests/riasec.js?v=89';
import { t16View, t16Pdf, t16Short } from './t16view.js?v=89';
import { profileView, bindProfile, profilePdf, profileShort } from './profile.js?v=89';
import { EXTRA_ASSESSMENTS } from './tests/assessment.js?v=89';
import { PSYCHOTYPE } from './tests/psychotype.js?v=89';
import { QABILET, qabiletForSession, qabiletView, bindQabilet, qabiletPdf, qabiletShort } from './tests/qabilet.js?v=89';
import { PERSONALITY } from './tests/personality.js?v=89';

const DEFS = { ...EXTRA_ASSESSMENTS, personality: PERSONALITY, anketa: ANKETA, types16: TYPES16, gardner: GARDNER, klimov: KLIMOV, enneagram: ENNEA, riasec: RIASEC, psychotype: PSYCHOTYPE, qabilet: QABILET };

export { runQuest, ANKETA, PORTRAITS, AXES, INTEL, LEVEL_TEXT, levelOf, DEEP, portrait, downloadPdf, simplePages, radarSvg, planetSvg, KLIMOV, KTYPES, K_LEVEL, K_LEVEL_TEXT, kPortrait, t16View, t16Pdf, t16Short, profileView, bindProfile, profilePdf, profileShort, qabiletForSession, qabiletView, bindQabilet, qabiletPdf, qabiletShort, DEFS };
