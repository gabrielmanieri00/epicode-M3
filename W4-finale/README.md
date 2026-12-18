# W4 finale - Home page di Netflix

Esercizio finale del modulo 3: rifare la home page di Netflix partendo dal mockup che ci hanno dato (non dal sito vero), con Bootstrap 5.3 per la griglia e qualche componente.

## Com'è fatta

- **Navbar**: logo, link, e a destra ricerca, KIDS, notifiche e il menu dell'avatar. Sotto i 992px diventa il menu a panino, mentre le icone restano sempre fuori.
- **Intestazione**: il titolo TV Shows con il menu Genres e, a destra, i due bottoni per cambiare vista.
- **Tre righe di film**: Trending Now, Watch It Again e New Releases.
- **Footer**: icone social, quattro colonne di link, Service Code e copyright, centrato su desktop.

## Le scelte che ho fatto

**Le righe che scorrono.** Nel mockup l'ultima card di ogni riga è tagliata, quindi la riga continua oltre lo schermo. Invece del carousel di Bootstrap, che fa vedere una slide alla volta e la card tagliata non ce l'ha, ho fatto righe che scorrono in orizzontale: niente a capo, barra di scorrimento nascosta e card al 16% su desktop, così se ne vedono sei e un pezzo della settima. Le righe arrivano fino al bordo destro dello schermo come nel mockup.

**Le frecce.** Il mockup è un'immagine ferma, quindi non dice come si va avanti. Ho messo due frecce ai lati di ogni riga, che compaiono quando ci passi sopra col mouse. Al click un po' di JavaScript sposta la riga di quanto è larga la parte visibile, quindi una "pagina" di card alla volta.

**Hover sulle card.** Le card si ingrandiscono quando ci passi sopra. La prima e l'ultima crescono verso l'interno, così non escono dallo schermo. L'effetto c'è solo sui dispositivi con il mouse: su telefono un tocco lasciava la card ingrandita, quindi lì l'ho tolto.

**Responsive.** Il mockup c'è solo per desktop, il resto l'ho deciso io provando con F12:
- 2 card per riga su telefono, 3 su tablet;
- i link del footer su due colonne su telefono;
- margini laterali più piccoli su schermi stretti.

**Differenze dal mockup:**
- le locandine sono quelle che ci hanno dato, non le stesse del mockup;
- il font originale di Netflix è proprietario, quindi ho usato Inter, che è gratuito e gli somiglia;
- ho ritagliato il logo, che aveva un bordo trasparente intorno e non si allineava al resto.

## Cosa ho usato

HTML, CSS, Bootstrap 5.3 (griglia, navbar, dropdown, button group), Bootstrap Icons, Google Fonts e un po' di JavaScript per le frecce.
