# W3D1 - Geeks, pagina di corsi online

Pagina di un sito di corsi online rifatta partendo dai mockup (desktop, mobile ed extra), con Bootstrap 5.3 e un po' di CSS mio.

## Cosa c'è

- Navbar con menu a tendina, campanella con notifica e avatar
- Hero viola con titolo, testo e due bottoni
- Fascia con le 3 caratteristiche del sito
- Tre sezioni di corsi (Recommended, Most Popular, Trending), ognuna con un carousel di card
- Footer con copyright e link
- Extra: menu a tendina che si apre cliccando sull'avatar

## Scelte

**Navbar.** Da telefono l'ordine cambia rispetto al desktop: logo a sinistra, poi campanella, avatar e hamburger tutti a destra. L'ho fatto con `ms-auto` e le classi `order-lg-*`, così su desktop il menu torna in mezzo.

**Carousel.** Il mockup desktop mostra 4 card, quello mobile 2. Ogni slide ha 4 card: nella prima slide da telefono nascondo la terza e la quarta, nella seconda la prima e la seconda. Così da telefono, scorrendo, si vedono tutte e 4 le card del mockup. Le card extra della seconda slide su desktop (Angular, CSS, Python, WordPress, React) e i loro dati li ho inventati, perché il mockup mostra solo la prima slide.

**Frecce del carousel.** Su desktop stanno fuori dalle card. Sugli schermi più piccoli lo spazio ai lati non bastava e uscivano dallo schermo, quindi ho aggiunto del padding ai lati del carousel: le card si stringono un po' e le frecce ci stanno.

**Card.** I titoli hanno lunghezze diverse e tutto il resto della card scendeva, quindi ho dato al titolo un'altezza minima di 2 righe (3 da telefono). Il testo delle card cresce con lo schermo: piccolo da telefono, dove le card sono strette, più grande da 1400px in su.

**Icone.** Negli assets c'erano due font di icone (`feather.ttf` e `fa-regular-400.woff2`), ma ho usato Bootstrap Icons da CDN, che sono quasi uguali e si usano con una classe.

**Extra.** Il menu dell'avatar è un dropdown di Bootstrap allineato a destra (`dropdown-menu-end`), altrimenti usciva dallo schermo.
