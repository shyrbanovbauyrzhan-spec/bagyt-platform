import { suggestedCareers } from './career-catalog.js?v=57';
import { specGroups } from './spec/view.js?v=57';
import graduateCareers from './spec/graduate-careers.js?v=56';

const families = {
  code: 'B057 B157 B158 B058',
  digitalTeaching: 'B011',
  counseling: 'B001 B041 B019 B090',
  childhood: 'B002 B003 B020',
  languageTeaching: 'B016 B017 B018',
  language: 'B036 B035 B037 B135',
  diplomacy: 'B140 B040 B141',
  culture: 'B039 B234 B024 B043',
  electrical: 'B059 B062 B063 B162',
  metricsTeaching: 'B009 B010 B120 B012 B013 B014 B015 B008',
  quantitative: 'B054 B055 B056',
  vehicleEngineering: 'B065 B066 B067 B265',
  pilot: 'B167',
  transportInfrastructure: 'B165 B166 B126 B074',
  materials: 'B061 B161 B064 B069 B171 B172 B076',
  manufacturing: 'B070 B068 B072 B060',
  extraction: 'B071 B052',
  water: 'B173 B175 B176 B082 B080',
  land: 'B081 B075',
  agriculture: 'B183 B077 B078',
  safety: 'B094 B097 BM089',
  ecology: 'B051 B079',
  markets: 'B044 B046 B047 B048',
  publicResearch: 'B038 B032 B033',
  audits: 'B045 B145',
  logistics: 'B095',
  law: 'B049 B096',
  heritage: 'B034 B134',
  hospitality: 'B091 B093 B092',
  lifeScience: 'B050 B053',
  veterinary: 'B083',
  care: 'B084 BM086 BM088',
  dentistry: 'BM087',
  publicHealth: 'B089',
  pharmacy: 'B085',
  sports: 'B004 B005 B098',
  artTeaching: 'B006 B007',
  music: 'B021 B022 B025 B026 B099 B100 B101 B102',
  performance: 'B023 B027 B028 B104',
  mediaProduction: 'B029 B103 B105 B106 B107',
  design: 'B030 B031 B108 B109 B110',
  mediaWriting: 'B042 B142',
  architecture: 'B073',
};
const familyOf = new Map(Object.entries(families).flatMap(([family, codes]) =>
  codes.split(' ').map(code => [code, family])));
const catalog = new Map(specGroups().map(group => [group.code, group]));

const activities = {
  R: 'құралмен, жабдықпен немесе нақты материалмен жұмыс істеу',
  I: 'ақпаратты талдап, құбылыстың себебін анықтау',
  A: 'бейне, мәтін не қимыл арқылы жаңа нұсқа ойлап табу',
  S: 'адамға түсіндіру, қолдау немесе үйрету',
  E: 'адамдарды жұмылдырып, шешім ұсыну және келісу',
  C: 'кесте, жазба және жұмыс тәртібін дәл жүргізу',
};
const activitySkills = { R: '2', I: '0', A: '3', S: '1', E: '4', C: '4' };

export function studyRoutes(interest, subjects, ability, format, startingAt = 0) {
  const ordered = suggestedCareers(interest, subjects, 140, ability)
    .filter(route => catalog.has(route.code));
  if (!ordered.length) return [];
  const byFamily = new Map();
  // A close alternative is kept in the family of the stronger result.
  const cutoff = ordered[0].rankScore - 17;
  for (const route of ordered.filter((entry, index) => index === 0 || entry.rankScore >= cutoff)) {
    const family = familyOf.get(route.code) || route.code;
    const list = byFamily.get(family) || [];
    list.push(route);
    byFamily.set(family, list);
  }
  return [...byFamily.values()].slice(startingAt, 8).map(([route, ...similar], index) => {
    const group = catalog.get(route.code);
    const detail = graduateCareers[route.code];
    const [first, second] = route.profile;
    const [a, b] = [interest.pct[first], interest.pct[second]];
    const named = route.interests.map(format);
    const skillNames = { '0': 'талдау', '1': 'қарым-қатынас', '2': 'практикалық жұмыс', '3': 'шығармашылық', '4': 'ұйымдастыру' };
    const skillKey = activitySkills[first];
    const self = ability?.pct?.[skillKey];
    const alternative = similar.slice(0, 3).map(row => ({ name: format(row.title), code: row.code }));
    const options = detail?.roles.map(role => role.title) || group.roles.slice(0, 3).map(role => format(role[1]));
    const position = format(group.roles[0]?.[1]);
    const task = detail?.task || format(group.roles[0]?.[2]);
    const rationale = `RIASEC сауалнамасында «${named[0]}» ${a}, «${named[1]}» ${b} ұпай. Бұл бағытта ${activities[first]} және ${activities[second]} маңызды.`;
    const check = Number.isFinite(self)
      ? `Оқушы «${skillNames[skillKey]}» дағдысын ${self} ұпайға бағалаған. Кеңесте осы әрекетті бұрын қалай орындағанын, жұмыстың нәтижесін және қай жерде көмек алғанын сұраңыз.`
      : `Кеңесте ${activities[first]} әрекетіне ұқсас нақты бір істі еске түсіртіңіз. Оқушыға тек нәтиже ұнады ма, әлде күнделікті жұмыс барысы да қызық па, соны анықтаңыз.`;
    const preparation = route.subjectMatch === true ? 'Анкетада таңдаған ҰБТ пәндері осы топқа сәйкес.'
      : route.subjectMatch === false ? 'Анкетадағы ҰБТ пәндері осы топқа сәйкес көрсетілмеген. Каталогтан бейіндік талапты нақтылаңыз.'
        : 'Оқушының бейіндік пәндерін осы бағыттың қабылдау талабымен бірге қараңыз.';
    return {
      title: `${index + 1}. ${format(route.title)}`,
      subtitle: `Бағдарлама тобы ${route.code}`,
      blocks: [
        { heading: 'Кім болып жұмыс істей алады?', text: [...new Set([position, ...options].filter(Boolean))].join(' · ') },
        { heading: 'Күнделікті не істейді?', text: task },
        detail?.skills && { heading: 'Қандай дағды керек?', text: detail.skills },
        { heading: 'Неге осы оқушымен талқылауға болады?', text: rationale },
        { heading: 'Кеңесте нені нақтылаймыз?', text: check + ' ' + preparation },
        { heading: 'Каталог', links: [{name: format(route.title), code: route.code}] },
        alternative.length && { heading: 'Осы бағытқа жақын оқу бағдарламалары', links: alternative },
      ].filter(Boolean),
    };
  });
}
