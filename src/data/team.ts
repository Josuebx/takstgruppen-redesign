export type Group = 'ledelse' | 'takst' | 'drift';

export const groups: { id: Group | 'alle'; label: string }[] = [
  { id: 'alle', label: 'Alle' },
  { id: 'ledelse', label: 'Ledelse' },
  { id: 'takst', label: 'Takstingeniører og -fullmektige' },
  { id: 'drift', label: 'Kvalitet og drift' },
];

export const team: { name: string; role: string; phone: string; email: string; img: string; group: Group }[] = [
  { name: 'Håvard Solhaug', role: 'Daglig leder', phone: '97 72 66 30', email: 'havard@takstgruppen.as', img: 'havard', group: 'ledelse' },
  { name: 'Simen Hveem', role: 'Avdelingsleder Bolig & Reklamasjon', phone: '95 44 77 55', email: 'simen@takstgruppen.as', img: 'simen', group: 'ledelse' },
  { name: 'Olav Kleiveland', role: 'Ass. daglig leder & Avdelingsleder Skade', phone: '92 21 71 90', email: 'olav@takstgruppen.as', img: 'olav', group: 'ledelse' },
  { name: 'Jørgen Halland-Johansen', role: 'Leverandør- og samarbeidspartneransvarlig', phone: '91 52 65 32', email: 'jorgen.halland@takstgruppen.as', img: 'jorgen', group: 'ledelse' },
  { name: 'Merete Godard', role: 'HR og prosjektledelse', phone: '95 79 73 03', email: 'merete@takstgruppen.as', img: 'merete', group: 'drift' },
  { name: 'Bjørnar Orion Klinkenberg', role: 'Leder kvalitet og fagansvarlig', phone: '926 29 623', email: 'bjornar@takstgruppen.as', img: 'bjornar', group: 'drift' },
  { name: 'Jan Atle Andreassen', role: 'Kvalitet- og økonomicontroller', phone: '97 12 86 75', email: 'janatle@takstgruppen.as', img: 'janatle', group: 'drift' },
  { name: 'Michelle Blusztein Ore', role: 'Operativ driftskoordinator', phone: '40 89 99 56', email: 'michelle@takstgruppen.as', img: 'michelle', group: 'drift' },
  { name: 'Vegard Levor Vestheim', role: 'Takstingeniør', phone: '41 26 94 12', email: 'vegard.vestheim@takstgruppen.as', img: 'vegard', group: 'takst' },
  { name: 'Harald Ulvestad', role: 'Takstingeniør', phone: '97 17 22 15', email: 'harald.ulvestad@takstgruppen.as', img: 'harald', group: 'takst' },
  { name: 'Petter Wangen', role: 'Takstingeniør', phone: '41 66 66 62', email: 'petterwangen@takstgruppen.as', img: 'petter', group: 'takst' },
  { name: 'Thomas Underbjerg', role: 'Takstingeniør digitaltakst', phone: '41 54 48 24', email: 'tu@takstgruppen.as', img: 'thomas', group: 'takst' },
  { name: 'Kenneth Hauge', role: 'Takstfullmektig', phone: '98 22 91 04', email: 'kennethhauge@takstgruppen.as', img: 'kenneth', group: 'takst' },
  { name: 'Magnus Halvorsen Tangen', role: 'Takstfullmektig', phone: '46 50 98 56', email: 'magnus.tangen@takstgruppen.as', img: 'magnus', group: 'takst' },
  { name: 'Lasse Johansen', role: 'Takstfullmektig', phone: '41 19 73 85', email: 'lasse@takstgruppen.as', img: 'lasse', group: 'takst' },
  { name: 'Arild Kjølseth Veisten', role: 'Takstfullmektig', phone: '40 32 40 36', email: 'arild.veisten@takstgruppen.as', img: 'arild', group: 'takst' },
  { name: 'Tor Erik Aasnes', role: 'Takstfullmektig', phone: '91 73 87 76', email: 'tor.erik@takstgruppen.as', img: 'torerik', group: 'takst' },
];
