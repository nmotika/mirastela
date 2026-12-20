import type { Lang } from '../config';

// "Free natal chart" tool page. Only the languages listed here have the page; add a language block to launch it there.
export interface Natal {
  slug: string; nav: string; title: string; desc: string; h1: string; intro: string;
  home: { cta: string; note: string }; // the one button on the home page, which leads to this page
  info: {
    example: string; exampleNote: string;
    whatH: string; what: string[];
    readH: string; readIntro: string; read: [string, string][];
    housesH: string; houses: string; houseLabel: string;
    aspectsH: string; aspects: [string, string][];
    noTimeH: string; noTime: string;
    howH: string; how: string; more: string;
  };
  faqH: string; faq: { q: string; a: string }[];
  ui: {
    btn: string; wheel: string; positions: string; planet: string; sign: string; house: string; retro: string;
    readingH: string; aspectsH: string; aspect: Record<string, string>; role: Record<string, string>;
    acts: string; ascActs: string; inHouse: string;
  };
}

export const NATAL: Partial<Record<Lang, Natal>> = {
  hr: {
    slug: 'besplatna-natalna-karta', nav: 'Besplatna natalna karta',
    title: 'Besplatna natalna karta: izračun i tumačenje · Mirastela',
    desc: 'Izračunaj natalnu kartu besplatno i bez e-maila: crtež karte, planeti u znakovima i kućama, podznak, aspekti i kratko tumačenje.',
    h1: 'Besplatna natalna karta',
    home: { cta: 'Izračunaj besplatnu kartu', note: 'Rezultat odmah · bez e-maila' },
    intro: 'Upiši datum, vrijeme i mjesto rođenja. Odmah dobivaš crtež karte, položaje planeta, podznak, kuće, aspekte i kratko tumačenje. Bez registracije i bez e-maila.',
    info: {
      example: 'Primjer natalne karte', exampleNote: 'Vanjski krug su znakovi zodijaka, unutra su planeti. Zlatna crta s lijeve strane je podznak, a crte u sredini su aspekti.',
      whatH: 'Što je natalna karta?',
      what: [
        'Natalna karta je prikaz neba u trenutku tvog rođenja, gledano s mjesta na kojem si rođen ili rođena. Pokazuje u kojem su znaku bili Sunce, Mjesec i planeti te koji se znak u tom trenutku dizao na istoku.',
        'Dnevni horoskop gleda samo Sunčev znak, koji dijeliš s otprilike jednom dvanaestinom ljudi. Natalna karta ovisi o datumu, satu i mjestu, pa se dvije osobe istog znaka u njoj mogu jako razlikovati.',
      ],
      readH: 'Kako čitati natalnu kartu', readIntro: 'Ne moraš odmah razumjeti cijelu kartu. Kreni ovim redom:',
      read: [
        ['Sunce', 'opisuje tvoju osnovnu narav i ono iz čega crpiš snagu.'],
        ['Mjesec', 'govori o osjećajima i o tome što ti treba da se osjećaš sigurno.'],
        ['Podznak', 'je prvi dojam koji ostavljaš i način na koji ulaziš u nove situacije.'],
        ['Merkur, Venera i Mars', 'pokazuju kako razgovaraš, kako voliš i kako djeluješ.'],
        ['Jupiter i Saturn', 'govore gdje se lakše širiš, a gdje učiš strpljivost.'],
        ['Uran, Neptun i Pluton', 'kreću se sporo, pa ih u istom znaku ima cijela generacija. Osobniji su po kući u kojoj stoje.'],
      ],
      housesH: 'Dvanaest kuća', houses: 'Znak govori kako planet djeluje, a kuća u kojem se dijelu života to najviše vidi.', houseLabel: 'područje {topic}',
      aspectsH: 'Aspekti', aspects: [
        ['Konjunkcija (0°)', 'dva planeta stoje zajedno i djeluju kao jedan.'],
        ['Sekstil (60°)', 'prilika koja se otvori kad je iskoristiš.'],
        ['Kvadrat (90°)', 'napetost koja tjera na promjenu.'],
        ['Trigon (120°)', 'sklad i ono što ti ide prirodno.'],
        ['Opozicija (180°)', 'dvije strane između kojih tražiš ravnotežu.'],
      ],
      noTimeH: 'Što ako ne znaš vrijeme rođenja?', noTime: 'Označi da ne znaš vrijeme. Izračunat ćemo planete u znakovima za podne tog dana, a podznak i kuće izostaviti. Mjesec taj dan može prijeći u drugi znak, pa je njegov položaj tada manje siguran. Vrijeme rođenja možeš potražiti u rodnom listu ili pitati u rodilištu.',
      howH: 'Kako računamo', how: 'Položaje računamo pomoću Swiss Ephemerisa, astronomske biblioteke koju koriste i profesionalni astrološki programi. Koristimo tropski zodijak i Placidus kuće, uz vremensku zonu i ljetno računanje vremena koji su vrijedili na dan tvog rođenja. Podatke iz ovog obrasca koristimo za izračun i ne spremamo ih u bazu.', more: 'Više o tome kako radimo',
    },
    faqH: 'Česta pitanja',
    faq: [
      { q: 'Je li natalna karta stvarno besplatna?', a: 'Da. Crtež, položaji planeta, kuće, aspekti i kratko tumačenje na ovoj stranici su besplatni i ne trebaš ostaviti e-mail. Plaća se samo opširan osobni izvještaj, ako ga želiš.' },
      { q: 'Zašto mi je podznak drukčiji nego na drugoj stranici?', a: 'Najčešći razlog je vremenska zona ili ljetno računanje vremena, jer se podznak mijenja otprilike svaka dva sata. Provjeri i jesi li upisao ili upisala točno mjesto i vrijeme rođenja.' },
      { q: 'Koliko točno vrijeme rođenja trebam?', a: 'Što točnije, to bolje. Podznak se pomakne za jedan stupanj otprilike svake četiri minute, pa nekoliko minuta razlike može biti važno ako je podznak blizu granice dvaju znakova.' },
      { q: 'Može li natalna karta predvidjeti budućnost?', a: 'Ne. Astrologija je simbolički jezik za razmišljanje o sebi, a ne znanost. Tumačenje je namijenjeno zabavi i samorefleksiji.' },
    ],
    ui: {
      btn: 'Izračunaj natalnu kartu', wheel: 'Tvoja natalna karta', positions: 'Položaji planeta', planet: 'Planet', sign: 'Znak', house: 'Kuća', retro: 'retrogradno',
      readingH: 'Kratko tumačenje', aspectsH: 'Najvažniji aspekti',
      aspect: { conjunction: 'konjunkcija', opposition: 'opozicija', trine: 'trigon', square: 'kvadrat', sextile: 'sekstil' },
      role: { moon: 'Tvoji osjećaji i ono što ti treba da se osjećaš sigurno.', mercury: 'Kako razmišljaš, učiš i razgovaraš.', venus: 'Kako voliš, što te privlači i što ti prija.', mars: 'Kako djeluješ i dolaziš do onoga što želiš.', asc: 'Prvi dojam koji ostavljaš i način na koji ulaziš u nove situacije.' },
      acts: '{planet} {signIn} ovdje nalikuje nekome tko {trait}.', ascActs: 'Uz podznak {signIn} na prvi pogled ostavljaš dojam nekoga tko {trait}.', inHouse: 'Najviše se vidi u području {topic} ({n}. kuća).',
    },
  },
  pl: {
    slug: 'kosmogram-urodzeniowy', nav: 'Darmowy kosmogram',
    title: 'Kosmogram urodzeniowy za darmo: oblicz z opisem · Mirastela',
    desc: 'Oblicz kosmogram za darmo i bez podawania e-maila: rysunek, planety w znakach i domach, ascendent, aspekty i krótki opis.',
    h1: 'Kosmogram urodzeniowy za darmo',
    home: { cta: 'Oblicz darmowy kosmogram', note: 'Wynik od razu · bez e-maila' },
    intro: 'Podaj datę, godzinę i miejsce urodzenia. Od razu zobaczysz rysunek kosmogramu, położenie planet, ascendent, domy, aspekty i krótki opis. Bez rejestracji i bez e-maila.',
    info: {
      example: 'Przykładowy kosmogram', exampleNote: 'Zewnętrzny krąg to znaki zodiaku, w środku są planety. Złota linia po lewej stronie to ascendent, a linie pośrodku to aspekty.',
      whatH: 'Czym jest kosmogram?',
      what: [
        'Kosmogram, nazywany też horoskopem urodzeniowym, to obraz nieba w chwili Twoich narodzin, widziany z miejsca urodzenia. Pokazuje, w jakich znakach były Słońce, Księżyc i planety oraz jaki znak wschodził wtedy na wschodzie.',
        'Horoskop dzienny uwzględnia tylko znak Słońca, który dzielisz z mniej więcej jedną dwunastą ludzi. Kosmogram zależy od daty, godziny i miejsca, dlatego dwie osoby spod tego samego znaku mogą mieć zupełnie różne kosmogramy.',
      ],
      readH: 'Jak czytać kosmogram', readIntro: 'Nie musisz od razu rozumieć całego kosmogramu. Zacznij w tej kolejności:',
      read: [
        ['Słońce', 'opisuje Twoją podstawową naturę i to, z czego czerpiesz siłę.'],
        ['Księżyc', 'mówi o emocjach i o tym, czego potrzebujesz, aby czuć się bezpiecznie.'],
        ['Ascendent', 'to pierwsze wrażenie, jakie robisz, i sposób, w jaki wchodzisz w nowe sytuacje.'],
        ['Merkury, Wenus i Mars', 'pokazują, jak rozmawiasz, jak kochasz i jak działasz.'],
        ['Jowisz i Saturn', 'mówią, gdzie łatwiej się rozwijasz, a gdzie uczysz się cierpliwości.'],
        ['Uran, Neptun i Pluton', 'poruszają się powoli, więc w tym samym znaku ma je całe pokolenie. Bardziej osobisty jest dom, w którym stoją.'],
      ],
      housesH: 'Dwanaście domów', houses: 'Znak mówi, jak działa planeta, a dom, w jakiej dziedzinie życia widać to najmocniej.', houseLabel: 'sprawy {topic}',
      aspectsH: 'Aspekty', aspects: [
        ['Koniunkcja (0°)', 'dwie planety stoją razem i działają jak jedna.'],
        ['Sekstyl (60°)', 'szansa, która działa, gdy z niej skorzystasz.'],
        ['Kwadratura (90°)', 'napięcie, które skłania do zmiany.'],
        ['Trygon (120°)', 'harmonia i to, co przychodzi Ci naturalnie.'],
        ['Opozycja (180°)', 'dwie strony, między którymi szukasz równowagi.'],
      ],
      noTimeH: 'Co zrobić, gdy nie znasz godziny urodzenia?', noTime: 'Zaznacz, że nie znasz godziny. Obliczymy planety w znakach na południe tego dnia, a ascendent i domy pominiemy. Księżyc mógł tego dnia zmienić znak, więc jego położenie jest wtedy mniej pewne. Godziny urodzenia możesz poszukać w odpisie zupełnym aktu urodzenia.',
      howH: 'Jak liczymy', how: 'Położenia obliczamy za pomocą Swiss Ephemeris, biblioteki astronomicznej, z której korzystają także profesjonalne programy astrologiczne. Używamy zodiaku tropikalnego i domów Placidusa oraz strefy czasowej i czasu letniego, które obowiązywały w dniu Twoich narodzin. Dane z tego formularza służą do obliczeń i nie zapisujemy ich w bazie.', more: 'Więcej o tym, jak pracujemy',
    },
    faqH: 'Najczęstsze pytania',
    faq: [
      { q: 'Czy kosmogram jest naprawdę darmowy?', a: 'Tak. Rysunek, położenie planet, domy, aspekty i krótki opis na tej stronie są bezpłatne i nie trzeba podawać adresu e-mail. Płatny jest tylko obszerny raport osobisty, jeśli zechcesz go zamówić.' },
      { q: 'Dlaczego na innej stronie wyszedł mi inny ascendent?', a: 'Najczęstszą przyczyną jest strefa czasowa lub czas letni, bo ascendent zmienia się mniej więcej co dwie godziny. Sprawdź też, czy miejsce i godzina urodzenia są wpisane poprawnie.' },
      { q: 'Jak dokładnej godziny urodzenia potrzebuję?', a: 'Im dokładniejsza, tym lepiej. Ascendent przesuwa się o jeden stopień mniej więcej co cztery minuty, więc kilka minut może mieć znaczenie, jeśli leży blisko granicy znaków.' },
      { q: 'Czy kosmogram przewiduje przyszłość?', a: 'Nie. Astrologia to symboliczny język, który pomaga myśleć o sobie, a nie nauka. Opis służy rozrywce i autorefleksji.' },
    ],
    ui: {
      btn: 'Oblicz kosmogram', wheel: 'Twój kosmogram', positions: 'Położenie planet', planet: 'Planeta', sign: 'Znak', house: 'Dom', retro: 'retrogradacja',
      readingH: 'Krótki opis', aspectsH: 'Najważniejsze aspekty',
      aspect: { conjunction: 'koniunkcja', opposition: 'opozycja', trine: 'trygon', square: 'kwadratura', sextile: 'sekstyl' },
      role: { moon: 'Twoje emocje i to, czego potrzebujesz, aby czuć się bezpiecznie.', mercury: 'Jak myślisz, uczysz się i rozmawiasz.', venus: 'Jak kochasz, co Cię pociąga i co sprawia Ci przyjemność.', mars: 'Jak działasz i dążysz do tego, czego chcesz.', asc: 'Pierwsze wrażenie, jakie robisz, i sposób, w jaki wchodzisz w nowe sytuacje.' },
      acts: '{planet} {signIn} przypomina tu kogoś, kto {trait}.', ascActs: 'Z ascendentem {signIn} na pierwszy rzut oka sprawiasz wrażenie kogoś, kto {trait}.', inHouse: 'Najmocniej widać to w sprawach {topic} ({n}. dom).',
    },
  },
};
