# W3D4 - Geeks, transizioni

È il sito dell'esercizio W3D1 (la pagina di corsi online rifatta dai mockup), a cui bisognava aggiungere delle transizioni. La pagina è la stessa, qui ho aggiunto solo le animazioni.

## Cosa ho aggiunto

**Pulsante salva.** Quando passi con il mouse sul segnalibro in fondo alla card, si riempie dello stesso colore del bordo. Le icone di Bootstrap Icons non si possono "riempire", quindi ho messo due icone una sopra l'altra dentro uno `span`: quella vuota e quella piena. La piena parte con opacità 0 e in hover passa a 1 con una transizione di mezzo secondo, così sembra che si riempia.

**Card.** Quando passi con il mouse su una card diventa un po' più grande (`scale(1.03)`) e l'ombra si allarga. Ho tenuto l'ingrandimento piccolo e la transizione breve.

**Link della navbar.** Quando passi con il mouse su una voce del menu compare una riga viola sotto che si allunga da sinistra. L'ho fatta con `::before` e non con `::after`, perché Bootstrap usa già `::after` per la freccetta dei menu a tendina.


- La classe `shadow-sm` di Bootstrap ha `!important`, quindi la mia ombra in hover non si vedeva. L'ho tolta dalle card rispetto al sito che avevo fatto e ho scritto tutte e due le ombre (normale e in hover) nel mio CSS.
- Il carousel nasconde tutto quello che esce dai suoi bordi, quindi la card ingrandita veniva tagliata. Ho aggiunto del padding dentro le slide per lasciarle spazio.
