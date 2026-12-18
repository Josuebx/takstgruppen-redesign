// Prisliste 2026 – gjelder fra 01.01.2026. Alle priser inkl. mva.

export const priceGroups: {
  id: string; title: string; note?: string; rows: { label: string; price: string; from?: boolean; unit?: string }[];
}[] = [
  {
    id: 'tilstandsrapport',
    title: 'Tilstandsrapport',
    note: 'Prisene er inkludert enkel energimerking.',
    rows: [
      { label: 'Enebolig og fritidsbolig', price: '17 490', from: true },
      { label: 'Rekkehus / halvpart tomannsbolig', price: '15 490', from: true },
      { label: 'Fritidsbolig uten innlagt strøm og vann', price: '13 490', from: true },
      { label: 'Leilighet og fritidsleilighet', price: '10 990', from: true },
    ],
  },
  {
    id: 'verditakst',
    title: 'Verditakst og verdivurdering',
    rows: [
      { label: 'Verditakst og forhåndstakst – enebolig, rekkehus, tomannsbolig, leilighet mv.', price: '7 290', from: true },
      { label: 'Enkel verdivurdering', price: '3 490', from: true },
    ],
  },
  {
    id: 'energi',
    title: 'Energi',
    rows: [
      { label: 'Energirådgivning og rapport', price: '15 000', from: true },
      { label: 'Avansert energimerking', price: '2 990', from: true },
    ],
  },
  {
    id: 'skadetakst',
    title: 'Skadetakst',
    rows: [
      { label: 'Fastpris besiktigelse, standard skadetakst (førstegangsbesiktigelse inkl. rapport, ekskl. reisekostnader og kalkulasjon)', price: '9 000' },
      { label: 'Skadeoppfølging / prosjektledelse / kalkulasjon', price: '1 980', unit: 'pr. time' },
      { label: 'Storskade / spesialskade / naturskade / reklamasjon', price: '2 320', unit: 'pr. time' },
      { label: 'Kilometersats inkludert reisetid', price: '54', unit: 'pr. km' },
    ],
  },
  {
    id: 'naering',
    title: 'Nærings- og landbrukstakst',
    rows: [{ label: 'Næringstaksering', price: '2 480', unit: 'pr. time' }],
  },
  {
    id: 'annet',
    title: 'Timepris og øvrige tjenester',
    rows: [
      { label: 'Timepris', price: '1 925', unit: 'pr. time' },
      { label: 'Byggelån, uavhengig kontroll, overtakelse', price: 'Pris på forespørsel' },
    ],
  },
];

export const housingTypes = [
  { id: 'leilighet', label: 'Leilighet', price: '10 990' },
  { id: 'rekkehus', label: 'Rekkehus / tomannsbolig', price: '15 490' },
  { id: 'enebolig', label: 'Enebolig / fritidsbolig', price: '17 490' },
  { id: 'hytte', label: 'Fritidsbolig uten strøm og vann', price: '13 490' },
];

export const footnotes = [
  '*Tillegg kan være: ekstra boenhet, store boliger, tilleggsbygninger, verdi, kjøring, planskisse e.l.',
  'Ved bestilling av befaring på helligdager eller helg kan det tilkomme et ubekvemstillegg på kr 1 500,-.',
  'Ved lengre kjøreavstand kommer tillegg etter avtale.',
  'Eventuell innhenting av dokumentasjon kommer i tillegg.',
  'Fakturagebyr kommer i tillegg på kr 45,- inkl. mva.',
];

export const priceInfo = [
  { title: 'Rabatter', text: 'Profesjonelle aktører kan oppnå rabatterte priser ved større mengder oppdrag. Det gis også rabatt for objekter vi tidligere har vurdert.' },
  { title: 'Anbefaling ved boligsalg', text: 'Ved salg av bolig anbefaler vi tilstandsrapport med verdi. Den gir en grundig vurdering av boligens tilstand og en tryggere salgsprosess.' },
  { title: 'Erfaring og kompetanse', text: 'Over 60 000 takster utført og over 100 takstingeniører som dekker hele landet – vi responderer raskt, uansett hvor du bor.' },
  { title: 'Skattefradrag', text: 'Utgifter til takstingeniør kan være fradragsberettiget på skatten. Sørg for å undersøke dette for din situasjon.' },
];
