import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './Header.jsx';
import Card from './Card.jsx';
import ButtonMsg from './ButtonMsg.jsx';

const ufcEvents = [
  [
    'UFC 334: Gane vs. Hokit',
    'Walka wieczoru w Nowym Jorku o pas wagi ciężkiej. Ciryl Gane pokonał Josha Hokita przez jednogłośną decyzję sędziów po pięciu rundach.'
  ],
  [
    'UFC 333: Volkanovski vs. Evloev',
    'Pojedynek mistrzowski w wadze piórkowej w Abu Zabi. Alexander Volkanovski zmierzył się z niepokonanym dotąd Movsarem Evloevem.'
  ],
  [
    'UFC 332: Silva vs. Wang',
    'Gala w Salt Lake City zwieńczona starciem w wadze muszej kobiet. Natalia Silva pokonała Wang Cong przez jednogłośną decyzję sędziów.'
  ],
  [
    'UFC 331: Van vs. Pantoja 2',
    'Rewanżowe starcie o pas wagi muszej w Los Angeles. Joshua Van obronił tytuł, wygrywając z Alexandre Pantoją przez jednogłośną decyzję.'
  ],
  [
    'UFC 330: Makhachev vs. Machado Garry',
    'Walka wieczoru w wadze półśredniej w Filadelfii. Islam Makhachev pokonał Iana Machado Garry’ego przez jednogłośną decyzję po 5 rundach.'
  ],
  [
    'UFC 329: McGregor vs. Holloway 2',
    'Głośny rewanż w Las Vegas w wadze lekkiej. Max Holloway wygrał przez TKO w 1. rundzie po kontuzji kolana Conora McGregora.'
  ],
  [
    'UFC 328: Chimaev vs. Strickland',
    'Starcie o pas wagi średniej w Newark. Sean Strickland pokonał Khamzata Chimaeva przez niejednogłośną decyzję i odzyskał tytuł.'
  ],
  [
    'UFC 327: Procházka vs. Ulberg',
    'Walka o pas wagi półciężkiej w Miami. Carlos Ulberg znokautował Jiříego Procházkę w 1. rundzie, zdobywając mistrzostwo.'
  ],
  [
    'UFC 326: Holloway vs. Oliveira 2',
    'Rewanżowy pojedynek o pas BMF w Las Vegas. Charles Oliveira zdominował Maxa Hollowaya na pełnym dystansie (50-45).'
  ],
  [
    'UFC 325: Volkanovski vs. Lopes 2',
    'Obrona pasa wagi piórkowej w Sydney. Alexander Volkanovski ponownie pokonał Diego Lopesa przez jednogłośną decyzję.'
  ],
  [
    'UFC 324: Gaethje vs. Pimblett',
    'Walka o tymczasowy pas wagi lekkiej w Las Vegas. Justin Gaethje pokonał Paddy’ego Pimbletta na punkty po emocjonującej wojnie.'
  ],
  [
    'UFC 323: Dvalishvili vs. Yan 2',
    'Rewanż o mistrzostwo wagi koguciej w Las Vegas. Petr Yan pokonał Meraba Dvalishviliego przez jednogłośną decyzję sędziów.'
  ],
  [
    'UFC 322: Della Maddalena vs. Makhachev',
    'Historyczne starcie w Madison Square Garden o pas wagi półśredniej. Islam Makhachev zdominował Jacka Dellę Maddalenę (50-45).'
  ],
  [
    'UFC 321: Aspinall vs. Gane',
    'Walka o pas wagi ciężkiej w Abu Zabi zakończona wynikiem No Contest w 1. rundzie po przypadkowym trafieniu palcem w oko.'
  ],
  [
    'UFC 320: Ankalaev vs. Pereira 2',
    'Rewanżowy pojedynek na szczycie kategorii półciężkiej w Las Vegas pomiędzy Magomedem Ankalaevem a Alexem Pereirą.'
  ],
  [
    'UFC 319: du Plessis vs. Chimaev',
    'Starcie mistrzowskie w kategorii średniej na gali w Chicago z udziałem Dricusa du Plessisa i Khamzata Chimaeva.'
  ],
  [
    'UFC 318: Holloway vs. Poirier 3',
    'Trylogia legend w Nowym Orleanie, w której Max Holloway i Dustin Poirier ponownie skrzyżowali rękawice w oktagonie.'
  ],
  [
    'UFC 317: Topuria vs. Oliveira',
    'Walka wieczoru podczas International Fight Week w Las Vegas z udziałem Ilii Topurii oraz Charlesa Oliveiry.'
  ],
  [
    'UFC 316: Dvalishvili vs. O’Malley 2',
    'Rewanż o pas mistrzowski wagi koguciej w Newark pomiędzy Merabem Dvalishvilim a Seanem O’Malleyem.'
  ],
  [
    'UFC 315: Muhammad vs. Della Maddalena',
    'Pojedynek mistrzowski w wadze półśredniej, w którym Belal Muhammad zmierzył się z Jackiem Dellą Maddaleną.'
  ]
];

const ufcQuotes = [
  'Oktagon UFC ma dokładnie 9,1 metra (30 stóp) średnicy i osiem boków.',
  'Pierwsza gala UFC 1 odbyła się w listopadzie 1993 roku w Denver.',
  'Od 2026 roku standardowe bonusy za walkę i występ wieczoru w UFC wzrosły do 100 000 dolarów.',
  'Jim Miller jest rekordzistą pod względem największej liczby stoczonych walk w historii UFC.',
  'Pas BMF został stworzony specjalnie na galę UFC 244.'
];

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [randomQuote] = useState(
    () => ufcQuotes[Math.floor(Math.random() * ufcQuotes.length)]
  );

  const filteredEvents = ufcEvents.filter((event) =>
    event[0].toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className={`min-vh-100 py-4 ${
        darkMode ? 'bg-dark text-white' : 'bg-light text-dark'
      }`}
    >
      <div className="container">
        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          quote={randomQuote}
        />

        <ButtonMsg />

        <div className="mb-4">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Szukaj gali lub zawodnika..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="row">
          {filteredEvents.map((event, index) => (
            <Card
              key={index}
              title={event[0]}
              description={event[1]}
              darkMode={darkMode}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);