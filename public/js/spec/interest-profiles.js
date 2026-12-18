// Editorial RIASEC codes for the typical work described in the catalogue.
// The first letter is the main activity and the second is a supporting one.
const groups = {
  SI: 'B009 B010 B012 B013 B014 B015 B084 BM086 BM088',
  SR: 'B004 B005 B120 B098',
  SA: 'B006 B007 B008 B016 B017',
  SE: 'B048 B092',
  IR: 'B054 B052 B050 B053 B060 B061 B068 B072 B082 B083',
  IC: 'B055 B076 B038 B046 B141 B089 BM089',
  IA: 'B032 B034 B037 B024 B033',
  RI: 'B056 B059 B162 B063 B065 B066 B067 B166 B161 B071 B171 B173 B175 B074 B126 B176 B183 B094 B097 B077 B078 B080 BM087',
  RC: 'B167 B165 B265 B064 B069 B081 B075',
  RA: 'B070 B109',
  CE: 'B045 B145 B095',
  CI: 'B085 B096',
  CA: 'B043 B234',
  EC: 'B044 B049 B093',
  EA: 'B047 B023 B142',
  ES: 'B091',
  AI: 'B134 B022 B042',
  AS: 'B021 B025 B027 B028 B099 B100 B101 B102',
  AR: 'B029 B030 B031 B106 B107 B108 B110 B073',
  AE: 'B103 B104',
  AC: 'B026 B105',
};
export const additionalInterestProfiles = Object.fromEntries(
  Object.entries(groups).flatMap(([profile, codes]) => codes.split(' ').map(code => [code, profile]))
);
