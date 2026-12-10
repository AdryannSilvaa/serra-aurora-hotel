// Fotos do Unsplash (licença gratuita: https://unsplash.com/license), com o autor de cada uma.
export const FOTOS = {
  hero: { id: '1552394459-917cbbffbc84', autor: 'Fabrizio Conti' },
  amanhecer: { id: '1665849863678-fc03a642a9aa', autor: 'Shai Pal' },
  neblina: { id: '1670316857992-dea1a7fad333', autor: 'martin bennie' },
  mirante: { id: '1771775529138-a7a20ba7e032', autor: 'Erik Mclean' },
  banheiraVista: { id: '1672747881077-a78929653e78', autor: 'Mina Rad' },
  lareira: { id: '1696860740767-f4211c9209f4', autor: 'Clay Banks' },
  lareira2: { id: '1712669869857-c9c0c098d024', autor: 'Visual Laurence' },
  chale: { id: '1782753308177-0b5c00dd7f89', autor: 'Garvit Nama' },
  chaleInterior: { id: '1728649072511-bd946044a63b', autor: 'Clay Banks' },
  ofuroBosque: { id: '1734596438204-a968213446d6', autor: 'Iglucraft' },
  classica: { id: '1711059985570-4c32ed12a12c', autor: 'Lisha Riabinina' },
  classica2: { id: '1605346434674-a440ca4dc4c0', autor: 'Albert Vincent Wu' },
  familia: { id: '1631049552057-403cdb8f0658', autor: 'Point3D Commercial Imaging Ltd.' },
  familia2: { id: '1792744837464-49d763abcd17', autor: 'ajay Thakur' },
  master: { id: '1590381105924-c72589b9ef3f', autor: 'Rod Long' },
  masterBanheira: { id: '1671497601148-bc2375e45a74', autor: 'Rod Long' },
  spa: { id: '1773924093206-9a433a14bb44', autor: 'Virginia Marinova' },
  piscinaInterna: { id: '1776763019081-dd0b07a19846', autor: 'Antonio Araujo' },
  prato: { id: '1663530761401-15eefb544889', autor: 'Urban Gyllström' },
  prato2: { id: '1676471932681-45fa972d848a', autor: 'Nima Naseri' },
  adega: { id: '1578911373434-0cb395d2cbfb', autor: 'Klara Kulikova' },
  trilha: { id: '1592859600972-1b0834d83747', autor: 'Maksim Shutov' },
  piscina: { id: '1561409037-c7be81613c1f', autor: 'Carlos Machado' },
  cafe: { id: '1646473224733-780716f42c80', autor: 'Alena Torgonskaya' },
  ofuro: { id: '1734596438499-331802439a2a', autor: 'Iglucraft' },
  lodge: { id: '1597256817041-0c75c0633658', autor: 'Drew Dau' },
  lodge2: { id: '1544646280-e243b3ab7d1e', autor: 'Michiel Ton' },
  casaSerra: { id: '1763439308460-be349b79c180', autor: 'Ahmet Yüksek' },
};

export function urlFoto(foto, largura = 1200) {
  return `https://images.unsplash.com/photo-${foto.id}?auto=format&fit=crop&w=${largura}&q=80`;
}

export function creditos() {
  return [...new Set(Object.values(FOTOS).map((f) => f.autor))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}
