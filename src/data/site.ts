// Innhold hentet fra takstgruppen.as (desember 2026)

export const nav = [
  { label: 'Hjem', href: '/' },
  { label: 'Kontakt oss', href: null },
  { label: 'Team Takstgruppen', href: '/team' },
  { label: 'Partnere Takstgruppen', href: null },
  { label: 'Priser', href: '/priser' },
  { label: 'Vår miljøpolicy', href: null },
];

export const contact = {
  email: 'bestilling@takstgruppen.as',
  phone: '459 03 839',
  phoneHref: 'tel:+4745903839',
  offices: 'Lena og Skjetten',
  linkedin: 'https://www.takstgruppen.as/website/social/linkedin',
  facebook: 'https://www.takstgruppen.as/website/social/facebook',
  instagram: 'https://www.instagram.com/takstgruppen.as/',
};

export type IconName = 'tilstand' | 'byggelan' | 'energi' | 'skade' | 'naering' | 'kontroll';

export const services: {
  id: string; icon: IconName; title: string; lead: string; more: string[]; points?: string[]; price?: string;
}[] = [
  {
    id: 'tilstandsrapport',
    icon: 'tilstand',
    title: 'Tilstandsrapport og verditakst',
    lead: 'En grundig vurdering av boligens tekniske tilstand og markedsverdi – med fokus på byggetekniske forhold som er relevante ved eierskifte.',
    more: [
      'Gir både selger og kjøper trygghet i bolighandelen. En verdi- og lånetakst er en enklere vurdering uten detaljert tilstandsanalyse, og anbefales derfor ikke ved boligsalg.',
    ],
    price: 'Fra kr 10 990,-',
  },
  {
    id: 'byggelan',
    icon: 'byggelan',
    title: 'Byggelånsoppfølging',
    lead: 'Sikrer at utbetalinger fra byggelånet samsvarer med faktisk fremdrift og verdier tilført byggeplassen.',
    more: ['Byggelånsoppfølging fokuserer på økonomisk kontroll, og innebærer ikke teknisk kvalitetskontroll av byggearbeidene.'],
    points: ['Kontroll av utbetalinger mot fremdrift og budsjett', 'Fakturering som reflekterer reelle verdier', 'Jevnlig rapportering av økonomisk status'],
    price: 'Pris på forespørsel',
  },
  {
    id: 'energimerking',
    icon: 'energi',
    title: 'Energimerking',
    lead: 'Påkrevd ved salg eller utleie av bolig eller næringsbygg. Energiattesten gir et energimerke på en skala fra A til G.',
    more: ['Vi gir deg et klart bilde av bygningens energistandard, og hjelper deg å finne tiltak som bedre isolasjon, energibesparende oppvarming eller ventilasjon.'],
    price: 'Fra kr 2 990,-',
  },
  {
    id: 'skadetakst',
    icon: 'skade',
    title: 'Skade- og reklamasjonstakst',
    lead: 'Objektive vurderinger ved vann-, brann- eller andre skader – til bruk i forsikringsoppgjør eller reklamasjonssaker.',
    more: ['Ved mistanke om mangler etter kjøp vurderer vi byggfeil eller manglende utførelse opp mot avtalt standard, og sørger for at alt blir dokumentert profesjonelt.'],
    price: 'Fastpris kr 9 000,-',
  },
  {
    id: 'naeringstakst',
    icon: 'naering',
    title: 'Nærings- og landbrukstakst',
    lead: 'Verdivurdering av kontorbygg, butikk-, industri- og lagerlokaler – ved kjøp, salg, refinansiering eller skattemessige vurderinger.',
    more: ['Vi benytter anerkjente metoder: avkastningsmetode, sammenligning med salgsverdier og vurdering av bygningens tekniske tilstand.'],
    price: 'Kr 2 480,- pr. time',
  },
  {
    id: 'uavhengig-kontroll',
    icon: 'kontroll',
    title: 'Uavhengig kontroll',
    lead: 'Kontroll i tiltaksklasse 1, med sentral godkjenning for våtrom og lufttetthet i boliger.',
    more: ['Feil og mangler oppdages tidlig i prosessen. Vi signerer også ansvarsrett digitalt via Byggsøk.'],
    price: 'Pris på forespørsel',
  },
];

export const extraServices = ['Visningshjelp', 'Overtakelse av bolig', 'Vedlikeholdsplaner'];

export const audiences = [
  {
    id: 'privat',
    tab: 'Privatperson',
    title: 'Skal du selge, kjøpe eller har du fått en skade?',
    text: 'Ved boligsalg anbefaler vi tilstandsrapport med verdi. Den gir en grundig vurdering av boligens tilstand og en tryggere salgsprosess. Utgifter til takstingeniør kan også være fradragsberettiget på skatten.',
    services: ['Tilstandsrapport og verditakst', 'Energimerking', 'Visningshjelp', 'Overtakelse av bolig'],
    figure: 'kr 10 990,-',
    figureLabel: 'Tilstandsrapport for leilighet, fra',
    link: { label: 'Se alle priser', href: '/priser' },
  },
  {
    id: 'megler',
    tab: 'Eiendomsmegler',
    title: 'Rask hjelp – uansett hvor oppdraget ligger.',
    text: 'Med over 100 takstingeniører som dekker hele landet, responderer vi raskt på henvendelser. Profesjonelle aktører kan oppnå rabatterte priser ved større mengder oppdrag.',
    services: ['Tilstandsrapport og verditakst', 'Verditakst og forhåndstakst', 'Energimerking'],
    figure: '60 000+',
    figureLabel: 'takster utført',
    link: { label: 'Se priser og rabatter', href: '/priser' },
  },
  {
    id: 'forsikring',
    tab: 'Forsikringsselskap',
    title: 'Objektive skaderapporter for et korrekt oppgjør.',
    text: 'Vårt team vurderer skadenivået grundig ved vann-, brann- og naturskader, og leverer en objektiv rapport til forsikringsoppgjøret. Vi tar også skadeoppfølging, prosjektledelse og kalkulasjon.',
    services: ['Skadetakst', 'Storskade og naturskade', 'Skadeoppfølging og kalkulasjon'],
    figure: 'kr 9 000,-',
    figureLabel: 'Fastpris, standard skadetakst',
    link: { label: 'Se skadetakst-priser', href: '/priser#skadetakst' },
  },
  {
    id: 'bedrift',
    tab: 'Bedrift og bank',
    title: 'Trygghet for investor, långiver og utbygger.',
    text: 'Næringstakst gir pålitelig grunnlag for kjøp, salg og refinansiering. Byggelånsoppfølging gir økonomisk kontroll, og uavhengig kontroll sikrer at byggearbeid følger lovkravene.',
    services: ['Nærings- og landbrukstakst', 'Byggelånsoppfølging', 'Uavhengig kontroll', 'Vedlikeholdsplaner'],
    figure: 'TKL 1',
    figureLabel: 'Sentral godkjenning – våtrom og lufttetthet',
    link: { label: 'Se næringspriser', href: '/priser#naering' },
  },
];

export const values = [
  { n: '01', title: 'Presisjon', text: 'Sikrer nøyaktighet og pålitelighet i alt arbeidet vårt.' },
  { n: '02', title: 'Relevans', text: 'Vi tilpasser oss alltid kundens behov og bransjens krav.' },
  { n: '03', title: 'Trøkk', text: 'Engasjement og handlekraft i hver eneste oppgave.' },
];
