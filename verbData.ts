export interface TransportInfo {
  es: string;
  hy: string;
  icon?: string;
}

export interface WordChallenge {
  word: string; // The Spanish word to guess
  hint: string; // The Armenian translation
}

export interface DialogueLine {
  speaker: 'Gor' | 'Gayane';
  es: string;
  hy: string;
}

export const DIALOGUE: DialogueLine[] = [
  { speaker: 'Gor', es: "Hola, Gayane. ¿Cómo vas a la escuela hoy?", hy: "Բարև, Գայանե։ Այսօր ինչպե՞ս ես գնում դպրոց։" },
  { speaker: 'Gayane', es: "Hoy voy a pie. La escuela está cerca.", hy: "Այսօր ոտքով եմ գնում։ Դպրոցը մոտ է։" },
  { speaker: 'Gor', es: "Yo voy en autobús, porque mi clase está lejos.", hy: "Ես ավտոբուսով եմ գնում, որովհետև իմ դասը հեռու է։" },
  { speaker: 'Gayane', es: "¿Tomas el autobús todos los días?", hy: "Դու ամեն օր ավտոբո՞ւս ես նստում։" },
  { speaker: 'Gor', es: "Sí, tomo el autobús por la mañana.", hy: "Այո, առավոտյան ավտոբուս եմ նստում / օգտվում եմ ավտոբուսից։" },
  { speaker: 'Gayane', es: "¿Dónde bajas del autobús?", hy: "Որտե՞ղ ես իջնում ավտոբուսից։" },
  { speaker: 'Gor', es: "Bajo del autobús cerca de la escuela.", hy: "Ես ավտոբուսից իջնում եմ դպրոցի մոտ։" },
  { speaker: 'Gayane', es: "A mí me gusta ir en bicicleta.", hy: "Ինձ դուր է գալիս հեծանիվով գնալ։" },
  { speaker: 'Gor', es: "¿Montas en bicicleta todos los días?", hy: "Դու ամեն օր հեծանիվ ե՞ս քշում։" },
  { speaker: 'Gayane', es: "No, solo los fines de semana.", hy: "Ոչ, միայն հանգստյան օրերին։" },
  { speaker: 'Gor', es: "A veces voy en taxi con papá.", hy: "Երբեմն ես հայրիկի հետ տաքսիով եմ գնում։" },
  { speaker: 'Gayane', es: "Yo prefiero ir andando. Es tranquilo.", hy: "Ես նախընտրում եմ ոտքով գնալ։ Դա հանգիստ է։" },
  { speaker: 'Gor', es: "Sí, pero cuando hace frío, prefiero tomar el autobús.", hy: "Այո, բայց երբ ցուրտ է, նախընտրում եմ ավտոբուս նստել / օգտվել ավտոբուսից։" },
  { speaker: 'Gayane', es: "Tienes razón. Hoy hace buen tiempo. Vamos a pie.", hy: "Ճիշտ ես։ Այսօր լավ եղանակ է։ Գնանք ոտքով։" },
  { speaker: 'Gor', es: "Vale, vamos andando juntos.", hy: "Լավ, գնանք միասին քայլելով։" }
];

export interface CrosswordWord {
  id: number;
  word: string;
  clue: string;
  row: number;
  col: number;
  direction: 'across' | 'down';
}

export const CROSSWORD_DATA: CrosswordWord[] = [
  { id: 1, word: "AUTOBUS", clue: "Ավտոբուս", row: 0, col: 0, direction: 'across' },
  { id: 2, word: "BICICLETA", clue: "Հեծանիվ", row: 0, col: 0, direction: 'down' },
  { id: 3, word: "TAXI", clue: "Տաքսի", row: 2, col: 0, direction: 'across' },
  { id: 4, word: "PIE", clue: "Ոտքով (a ...)", row: 8, col: 0, direction: 'across' },
  { id: 5, word: "ESCUELA", clue: "Դպրոց", row: 6, col: 0, direction: 'across' },
  { id: 6, word: "PARADA", clue: "Կանգառ", row: 4, col: 4, direction: 'down' }
];

export const TRANSPORT_DATA: TransportInfo[] = [
  { es: "el coche", hy: "մեքենա" },
  { es: "el autobús", hy: "ավտոբուս" },
  { es: "el microbús", hy: "միկրոավտոբուս" },
  { es: "el metro", hy: "մետրո" },
  { es: "el tren", hy: "գնացք" },
  { es: "el tranvía", hy: "տրամվայ" },
  { es: "el taxi", hy: "տաքսի" },
  { es: "la furgoneta", hy: "ֆուրգոն" },
  { es: "el camión", hy: "բեռնատար" },
  { es: "la bicicleta", hy: "հեծանիվ" },
  { es: "la moto", hy: "մոտոցիկլետ" },
  { es: "el patinete", hy: "ինքնագլոր" },
  { es: "el avión", hy: "ինքնաթիռ" },
  { es: "el barco", hy: "նավ" },
  { es: "el helicóptero", hy: "ուղղաթիռ" },
  { es: "el cohete", hy: "հրթիռ" },
  { es: "el tractor", hy: "տրակտոր" },
  { es: "el submarino", hy: "սուզանավ" },
  { es: "el crucero", hy: "զբոսանավ" },
  { es: "el globo", hy: "օդապարիկ" },
  { es: "el ala delta", hy: "դելտապլան" },
  { es: "el teleférico", hy: "ճոպանուղի" },
  { es: "el yate", hy: "զբոսանավ" },
  { es: "la canoa", hy: "կանոե" },
  { es: "la balsa", hy: "լաստ" },
  { es: "el patín", hy: "չմուշկ" },
  { es: "la patineta", hy: "սքեյթբորդ" },
  { es: "el furgón", hy: "ֆուրգոն" },
  { es: "el coche de bomberos", hy: "հրշեջ մեքենա" },
  { es: "la patrulla", hy: "պարեկային մեքենա" }
];

export const WORD_CHALLENGES: WordChallenge[] = [
  { word: "COCHE", hint: "Մեքենա" },
  { word: "TREN", hint: "Գնացք" },
  { word: "METRO", hint: "Մետրո" },
  { word: "TAXI", hint: "Տաքսի" },
  { word: "AVION", hint: "Ինքնաթիռ" },
  { word: "BARCO", hint: "Նավ" },
  { word: "MOTO", hint: "Մոտոցիկլետ" },
  { word: "BICI", hint: "Հեծանիվ" },
  { word: "AUTO", hint: "Ավտո" },
  { word: "CAMION", hint: "Բեռնատար" }
];
