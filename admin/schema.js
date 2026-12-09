// What the reserved area lets Chiara edit, grouped as she sees the site.
// key: a text in content.texts (Italian and English). long: several lines.
// courses / gallery / image / faq / post / meta / collab / contacts: the editors for those lists.
// page: which page the preview shows while the group is open.

export const GROUPS = [
  {
    id: 'home', title: 'Home', page: 'index.html#home',
    items: [
      { key: 'hero.text', label: 'Presentazione', long: true },
      { key: 'hero.cta', label: 'Pulsante verso i corsi' },
      { key: 'hero.about', label: 'Pulsante “Chi sono”' },
      { key: 'hero.contact', label: 'Pulsante “Contatti”' },
      { gallery: 'home', label: 'Foto sotto la presentazione' },
    ],
  },
  {
    id: 'corsi', title: 'Corsi', page: 'corsi.html',
    items: [
      { key: 'corsi.intro', label: 'Introduzione della pagina Corsi', long: true },
      { meta: true, label: 'Informazioni sotto l’introduzione', hint: 'Quando, Dove, Partecipanti… Puoi aggiungere, togliere e spostare le voci.' },
      { key: 'corsi.g1', label: 'Titolo del primo gruppo di corsi' },
      { courses: 'percorsi', label: 'Corsi del primo gruppo' },
      { key: 'corsi.g2', label: 'Titolo del secondo gruppo' },
      { courses: 'altri', label: 'Corsi del secondo gruppo' },
      { key: 'corsi.n1', label: 'Nota sotto i corsi (1)' },
      { key: 'corsi.n2', label: 'Nota sotto i corsi (2)' },
      { key: 'corsi.teaser', label: 'Frase sui corsi in home', page: 'index.html#corsi' },
      { key: 'corsi.all', label: 'Pulsante “Vedi tutti i corsi” in home', page: 'index.html#corsi' },
      { gallery: 'corsi', label: 'Foto della sezione corsi in home', page: 'index.html#corsi' },
    ],
  },
  {
    id: 'degustazioni', title: 'Degustazioni', page: 'index.html#degustazioni',
    items: [
      { key: 'degustazioni.intro', label: 'Testo', long: true },
      { gallery: 'degustazioni-1', label: 'Prima fila di foto' },
      { gallery: 'degustazioni-2', label: 'Seconda fila di foto' },
    ],
  },
  {
    id: 'collaborazioni', title: 'Collaborazioni', page: 'index.html#collaborazioni',
    items: [
      { key: 'collab.intro', label: 'Testo in home', long: true },
      { key: 'collab.page', label: 'Introduzione della pagina Collaborazioni', long: true, page: 'collaborazioni.html' },
      { collab: true, label: 'Collaborazioni', page: 'collaborazioni.html', hint: 'In home si vedono i titoli; nella pagina Collaborazioni anche descrizione e voci.' },
      { key: 'collab.all', label: 'Pulsante “Vedi tutte le collaborazioni” in home' },
      { gallery: 'collaborazioni', label: 'Foto in home' },
    ],
  },
  {
    id: 'newsletter', title: 'Newsletter', page: 'index.html#newsletter',
    items: [
      { key: 'nl.desc', label: 'Descrizione', long: true },
      { key: 'nl.email', label: 'Scritta nel campo email' },
      { key: 'nl.subscribe', label: 'Pulsante di iscrizione' },
      { key: 'nl.note', label: 'Nota sotto il modulo' },
      { key: 'nl.follow', label: 'Link a Substack' },
      { post: true, label: 'Ultimo articolo' },
      { key: 'nl.latest', label: 'Scritta sopra l’articolo (con la data)' },
      { key: 'nl.read', label: 'Link “Leggi su Substack”' },
    ],
  },
  {
    id: 'faq', title: 'Domande frequenti', page: 'index.html#faq',
    items: [{ faq: true, label: 'Domande e risposte' }],
  },
  {
    id: 'chi-sono', title: 'Chi sono', page: 'chi-sono.html',
    items: [
      { key: 'about.role', label: 'Ruolo' },
      { key: 'about.p1', label: 'Paragrafo 1', long: true },
      { key: 'about.p2', label: 'Paragrafo 2', long: true },
      { key: 'about.p3', label: 'Paragrafo 3', long: true },
      { key: 'about.p4', label: 'Paragrafo 4', long: true },
      { key: 'about.substack', label: 'Pulsante Substack' },
      { image: 'about', label: 'Foto' },
    ],
  },
  {
    id: 'contatti', title: 'Contatti', page: 'index.html#contatti',
    items: [
      { contacts: 'lines', label: 'Recapiti', hint: 'Per ogni voce: il testo che si vede e dove porta. Come link va bene un’email, un numero di telefono o un indirizzo web.' },
      { contacts: 'buttons', label: 'Pulsanti' },
      { key: 'footer.credits', label: 'Crediti in fondo alla pagina', hint: 'Per esempio: Alcune foto sono di [Marcella](https://www.instagram.com/…). Si vede in fondo alla home e alle pagine Chi sono e Collaborazioni; se lo lasci vuoto non compare.' },
    ],
  },
  {
    id: 'etichette', title: 'Titoli e pulsanti', page: 'index.html#contatti',
    hint: 'I nomi delle sezioni in alto a sinistra e le scritte ricorrenti.',
    items: [
      { key: 'label.corsi', label: 'Sezione Corsi' },
      { key: 'label.degustazioni', label: 'Sezione Degustazioni' },
      { key: 'label.collaborazioni', label: 'Sezione Collaborazioni' },
      { key: 'label.newsletter', label: 'Sezione Newsletter' },
      { key: 'label.faq', label: 'Sezione Domande frequenti' },
      { key: 'label.contatti', label: 'Sezione Contatti' },
      { key: 'label.about', label: 'Pagina Chi sono' },
      { key: 'contact.write', label: 'Pulsante “Scrivici” nelle pagine Corsi e Collaborazioni', page: 'corsi.html' },
      { key: 'nav.home', label: 'Link “Home” in alto', page: 'corsi.html' },
      { key: 'nav.back', label: 'Pulsante “Torna alla home”', page: 'corsi.html' },
      { key: 'footer.place', label: 'Città in fondo alla pagina' },
      { key: 'footer.privacy', label: 'Link alla privacy' },
    ],
  },
];

export const COURSE_FIELDS = {
  percorsi: [
    { f: 't', label: 'Titolo' },
    { f: 'lead', label: 'Descrizione', long: true },
    { f: 'more', label: 'Seguito della descrizione', long: true },
  ],
  altri: [
    { f: 't', label: 'Titolo' },
    { f: 'lead', label: 'Descrizione', long: true },
  ],
};

export const PREVIEW_PAGES = [
  { page: 'index.html', label: 'Home' },
  { page: 'corsi.html', label: 'Corsi' },
  { page: 'collaborazioni.html', label: 'Collaborazioni' },
  { page: 'chi-sono.html', label: 'Chi sono' },
];
