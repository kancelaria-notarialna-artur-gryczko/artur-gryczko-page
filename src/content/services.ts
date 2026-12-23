import { t } from '../lib/text.ts'

export type Service = {
  id: string
  title: string
  text: string
  /** Extra words people may type in the search. */
  keywords?: string
  /** Id of the matching checklist in documents.ts. */
  documentsId?: string
}

export type ServiceGroup = {
  id: string
  title: string
  summary: string
  services: Service[]
}

// Draft copy: the notary should review it before publication.
export const serviceGroups: ServiceGroup[] = [
  {
    id: 'nieruchomosci',
    title: 'Nieruchomości',
    summary: t('Sprzedaż, darowizna, służebności i hipoteki. Mieszkania, domy, działki i grunty rolne.'),
    services: [
      {
        id: 'umowa-sprzedazy',
        title: 'Umowa sprzedaży',
        text: t('Przeniesienie własności mieszkania, domu lub działki. Umowa sprzedaży nieruchomości wymaga formy aktu notarialnego.'),
        keywords: 'kupno zakup mieszkanie dom działka grunt lokal garaż nieruchomość',
        documentsId: 'dokumenty-sprzedaz',
      },
      {
        id: 'umowa-przedwstepna',
        title: 'Umowa przedwstępna',
        text: t('Zobowiązuje strony do zawarcia umowy sprzedaży w ustalonym terminie i na ustalonych warunkach.'),
        keywords: 'zadatek zaliczka rezerwacja kredyt mieszkanie',
        documentsId: 'dokumenty-sprzedaz',
      },
      {
        id: 'umowa-darowizny',
        title: 'Umowa darowizny',
        text: t('Nieodpłatne przekazanie nieruchomości lub innego majątku, najczęściej w rodzinie.'),
        keywords: 'darowizna prezent przepisanie dzieci rodzice mieszkanie dom',
        documentsId: 'dokumenty-darowizna',
      },
      {
        id: 'umowa-dozywocia',
        title: 'Umowa dożywocia',
        text: t('Przeniesienie własności nieruchomości w zamian za dożywotnie utrzymanie zbywcy.'),
        keywords: 'opieka utrzymanie dożywocie przepisanie',
        documentsId: 'dokumenty-darowizna',
      },
      {
        id: 'sluzebnosc',
        title: 'Ustanowienie służebności',
        text: t('Prawo do korzystania z cudzej nieruchomości w określonym zakresie, na przykład przejazdu albo zamieszkiwania.'),
        keywords: 'droga konieczna przejazd przechód mieszkanie służebność',
      },
      {
        id: 'hipoteka',
        title: 'Ustanowienie hipoteki',
        text: t('Zabezpieczenie spłaty kredytu lub innej wierzytelności na nieruchomości.'),
        keywords: 'bank kredyt pożyczka zabezpieczenie hipoteka',
      },
      {
        id: 'zniesienie-wspolwlasnosci',
        title: 'Zniesienie współwłasności',
        text: t('Podział wspólnej nieruchomości albo przyznanie jej jednemu ze współwłaścicieli.'),
        keywords: 'podział udział spłata',
      },
      {
        id: 'najem-okazjonalny',
        title: 'Najem okazjonalny',
        text: t('Oświadczenie najemcy o poddaniu się egzekucji, dołączane do umowy najmu okazjonalnego.'),
        keywords: 'wynajem lokator mieszkanie egzekucja',
      },
    ],
  },
  {
    id: 'spadki',
    title: 'Spadki i\u00a0testamenty',
    summary: t('Testament, poświadczenie dziedziczenia, odrzucenie i dział spadku.'),
    services: [
      {
        id: 'testament',
        title: 'Testament notarialny',
        text: t('Ostatnia wola spisana przez notariusza w formie aktu notarialnego.'),
        keywords: 'ostatnia wola spadek zapis windykacyjny wydziedziczenie',
        documentsId: 'dokumenty-testament',
      },
      {
        id: 'poswiadczenie-dziedziczenia',
        title: 'Akt poświadczenia dziedziczenia',
        text: t('Potwierdza, kto nabył spadek i w jakich udziałach. Co do zasady wymaga obecności wszystkich spadkobierców.'),
        keywords: 'spadek stwierdzenie nabycia spadku śmierć zgon spadkobierca',
        documentsId: 'dokumenty-spadek',
      },
      {
        id: 'odrzucenie-spadku',
        title: 'Przyjęcie lub odrzucenie spadku',
        text: t('Oświadczenie spadkobiercy składane w ustawowym terminie, na przykład gdy zmarły pozostawił długi.'),
        keywords: 'długi spadek odrzucić dobrodziejstwo inwentarza',
        documentsId: 'dokumenty-spadek',
      },
      {
        id: 'dzial-spadku',
        title: 'Umowa o\u00a0dział spadku',
        text: t('Zgodny podział odziedziczonego majątku między spadkobierców.'),
        keywords: 'podział spadek rodzeństwo spłata',
        documentsId: 'dokumenty-spadek',
      },
      {
        id: 'zrzeczenie-dziedziczenia',
        title: 'Zrzeczenie się dziedziczenia',
        text: t('Umowa z przyszłym spadkodawcą, zawierana za jego życia.'),
        keywords: 'spadek zachowek',
      },
    ],
  },
  {
    id: 'rodzina',
    title: 'Małżeństwo i\u00a0majątek',
    summary: t('Rozdzielność majątkowa, rozszerzenie wspólności i podział majątku.'),
    services: [
      {
        id: 'umowa-majatkowa',
        title: 'Umowa majątkowa małżeńska',
        text: t('Ustanawia rozdzielność majątkową albo rozszerza lub ogranicza wspólność. Można ją zawrzeć przed ślubem i w trakcie małżeństwa.'),
        keywords: 'intercyza rozdzielność małżonkowie ślub wspólność',
        documentsId: 'dokumenty-malzenstwo',
      },
      {
        id: 'podzial-majatku',
        title: 'Podział majątku wspólnego',
        text: t('Rozdzielenie majątku po ustaniu wspólności, na przykład po rozwodzie.'),
        keywords: 'rozwód separacja małżonkowie spłata',
        documentsId: 'dokumenty-malzenstwo',
      },
    ],
  },
  {
    id: 'spolki',
    title: 'Spółki i\u00a0przedsiębiorcy',
    summary: t('Umowy spółek, protokoły zgromadzeń, zbycie udziałów i fundacje.'),
    services: [
      {
        id: 'umowa-spolki',
        title: 'Umowa spółki',
        text: t('Zawiązanie spółki z ograniczoną odpowiedzialnością, akcyjnej lub innej spółki handlowej oraz zmiana jej umowy.'),
        keywords: 'firma sp. z o.o. zoo spółka krs działalność statut',
        documentsId: 'dokumenty-spolka',
      },
      {
        id: 'protokoly',
        title: 'Protokoły zgromadzeń',
        text: t('Protokołowanie zgromadzeń wspólników, walnych zgromadzeń oraz zebrań wspólnot mieszkaniowych.'),
        keywords: 'uchwała zarząd wspólnota spółdzielnia stowarzyszenie',
      },
      {
        id: 'zbycie-udzialow',
        title: 'Zbycie udziałów',
        text: t('Umowa sprzedaży lub darowizny udziałów w spółce z podpisami notarialnie poświadczonymi.'),
        keywords: 'udziały wspólnik sprzedaż firmy',
      },
      {
        id: 'fundacja',
        title: 'Fundacja i\u00a0fundacja rodzinna',
        text: t('Akt założycielski i statut sporządzane w formie aktu notarialnego.'),
        keywords: 'fundator statut sukcesja firma rodzinna',
      },
    ],
  },
  {
    id: 'poswiadczenia',
    title: 'Pełnomocnictwa i\u00a0poświadczenia',
    summary: t('Pełnomocnictwa, poświadczenia podpisu, kopii i daty, przechowanie dokumentów.'),
    services: [
      {
        id: 'pelnomocnictwo',
        title: 'Pełnomocnictwo',
        text: t('Upoważnia wskazaną osobę do działania w Państwa imieniu, na przykład do sprzedaży mieszkania. Można je także odwołać.'),
        keywords: 'upoważnienie prokura odwołanie pełnomocnik zagranica',
        documentsId: 'dokumenty-pelnomocnictwo',
      },
      {
        id: 'poswiadczenie-podpisu',
        title: 'Poświadczenie podpisu',
        text: t('Potwierdzenie, że podpis złożyła konkretna osoba. Prosimy nie podpisywać dokumentu przed wizytą.'),
        keywords: 'podpis własnoręczność wzór podpisu',
        documentsId: 'dokumenty-poswiadczenie',
      },
      {
        id: 'poswiadczenie-kopii',
        title: 'Poświadczenie zgodności kopii z\u00a0oryginałem',
        text: t('Kopia lub odpis dokumentu z potwierdzeniem, że zgadza się z okazanym oryginałem.'),
        keywords: 'kopia ksero odpis skan dyplom',
        documentsId: 'dokumenty-poswiadczenie',
      },
      {
        id: 'data-pewna',
        title: 'Poświadczenie daty',
        text: t('Potwierdza, że dokument istniał w dniu okazania go notariuszowi.'),
        keywords: 'data pewna umowa',
        documentsId: 'dokumenty-poswiadczenie',
      },
      {
        id: 'przechowanie',
        title: 'Przechowanie dokumentów',
        text: t('Przyjęcie na przechowanie dokumentów, danych na nośniku lub pieniędzy w związku z czynnością w kancelarii.'),
        keywords: 'depozyt pieniądze sejf',
      },
    ],
  },
]
