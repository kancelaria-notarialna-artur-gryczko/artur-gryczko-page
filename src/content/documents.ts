import { t } from '../lib/text.ts'

export type DocumentList = {
  id: string
  title: string
  items: string[]
  keywords?: string
}

export const alwaysNeeded: string[] = [
  t('Dowód osobisty lub paszport każdej osoby, która bierze udział w czynności lub jest przy niej obecna'),
  t('Pełnomocnictwa, o ile ich udzielono, oraz adresy zamieszkania stron'),
  t('Informacja o stanie cywilnym i ustroju majątkowym małżonków'),
  t('W przypadku spółek: numer KRS, dane osób uprawnionych do reprezentacji, zgody korporacyjne, umowy spółek, pełnomocnictwa'),
]

export const documentLists: DocumentList[] = [
  {
    id: 'dokumenty-sprzedaz',
    title: 'Sprzedaż mieszkania, domu lub działki',
    keywords: 'kupno zakup nieruchomość lokal umowa przedwstępna księga wieczysta',
    items: [
      t('Numer księgi wieczystej'),
      t('Podstawa nabycia, np. akt notarialny, postanowienie sądu albo akt poświadczenia dziedziczenia'),
      t('Cena oraz termin i sposób zapłaty, numer rachunku bankowego sprzedającego'),
      t('Świadectwo charakterystyki energetycznej budynku lub lokalu'),
      t('Przy mieszkaniu: zaświadczenie o braku osób zameldowanych'),
      t('Przy działce: wypis z rejestru gruntów i zaświadczenie z gminy o przeznaczeniu w planie miejscowym lub planie ogólnym, wydanych decyzjach o warunkach zabudowy, dostępie do drogi i strefie rewitalizacji'),
      t('Przy zakupie na kredyt: umowa kredytu lub zaświadczenie z banku'),
    ],
  },
  {
    id: 'dokumenty-darowizna',
    title: 'Darowizna lub dożywocie',
    keywords: 'przepisanie mieszkanie dom rodzina',
    items: [
      t('Numer księgi wieczystej nieruchomości'),
      t('Podstawa nabycia przez darczyńcę'),
      t('Stopień pokrewieństwa między stronami (akty urodzenia)'),
      t('Szacunkowa wartość rynkowa przedmiotu umowy'),
      t('Przy działce: wypis z rejestru gruntów'),
    ],
  },
  {
    id: 'dokumenty-spadek',
    title: 'Sprawa spadkowa',
    keywords: 'spadek akt poświadczenie dziedziczenie odrzucenie dział zgon śmierć',
    items: [
      t('Odpis aktu zgonu i numer PESEL osoby zmarłej'),
      t('Odpisy aktów urodzenia lub małżeństwa spadkobierców'),
      t('Testament, jeżeli został sporządzony'),
      t('Numery ksiąg wieczystych nieruchomości wchodzących w skład spadku'),
    ],
  },
  {
    id: 'dokumenty-testament',
    title: 'Testament',
    keywords: 'ostatnia wola spadek',
    items: [
      t('Dane osób powoływanych do spadku: imiona, nazwisko, imiona rodziców i data urodzenia'),
      t('Opis składników majątku, jeżeli mają przypaść konkretnym osobom (zapis windykacyjny)'),
      t('Informacja o wcześniejszych testamentach'),
    ],
  },
  {
    id: 'dokumenty-malzenstwo',
    title: 'Umowa majątkowa małżeńska lub podział majątku',
    keywords: 'intercyza rozdzielność rozwód',
    items: [
      t('Odpis aktu małżeństwa, jeżeli zostało już zawarte'),
      t('Przy podziale majątku: dokument potwierdzający ustanie wspólności, np. wyrok rozwodowy'),
      t('Przy podziale majątku: numery ksiąg wieczystych i wartość składników'),
    ],
  },
  {
    id: 'dokumenty-pelnomocnictwo',
    title: 'Pełnomocnictwo',
    keywords: 'upoważnienie pełnomocnik',
    items: [
      t('Dane pełnomocnika: imiona, nazwisko, imiona rodziców, adres i numer PESEL'),
      t('Zakres spraw, do których pełnomocnik ma być upoważniony'),
      t('Numer księgi wieczystej, jeżeli pełnomocnictwo dotyczy nieruchomości'),
    ],
  },
  {
    id: 'dokumenty-poswiadczenie',
    title: 'Poświadczenie podpisu, kopii lub daty',
    keywords: 'podpis ksero odpis data pewna',
    items: [
      t('Do poświadczenia podpisu: dokument jeszcze niepodpisany'),
      t('Do poświadczenia kopii: oryginał dokumentu'),
      t('Do poświadczenia daty: dokument, który ma zostać okazany'),
    ],
  },
  {
    id: 'dokumenty-spolka',
    title: 'Umowa spółki',
    keywords: 'firma sp. z o.o. krs',
    items: [
      t('Dane wspólników i członków zarządu'),
      t('Nazwa, siedziba i przedmiot działalności (PKD)'),
      t('Wysokość kapitału i podział udziałów'),
    ],
  },
]
