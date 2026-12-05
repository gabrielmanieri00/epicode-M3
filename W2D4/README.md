# W2D4 - Wanderlust, agenzia di viaggi

Pagina per un'agenzia di viaggi inventata, fatta con Bootstrap 5.3. La consegna dava le sezioni da fare e lasciava libera la grafica, quindi qui sotto spiego un po' le scelte.

## Cosa c'è

- Navbar con logo e link a tutte le sezioni
- Jumbotron con nome e slogan
- Offerte della settimana (2, 3 o 4 card per riga)
- Welcome Summer (2, 3 o 6 card per riga)
- Offerta del giorno, nascosta da telefono
- Last minute
- Recensioni dei clienti
- Footer con contatti e bottone "Contattaci"

## Scelte

**Colori.** Tutto bianco con il blu di Bootstrap, che uso anche nel logo, nei badge dei prezzi e nei bottoni. Così la pagina resta pulita e il colore lo danno le foto.

**Jumbotron.** Con il solo testo su sfondo grigio sembrava spento, quindi ho messo una foto di sfondo con un velo scuro sopra, altrimenti il testo bianco non si leggeva. Il bottone "Scopri le offerte" porta direttamente alle offerte.

**Navbar fissa.** La navbar resta in alto quando scorri, se no per cambiare sezione dovevi tornare ogni volta in cima. Con `scroll-margin-top` sulle sezioni il titolo non finisce sotto la navbar quando clicchi un link.

**Card.** Le foto avevano proporzioni diverse e le card venivano di altezze diverse, quindi ho fissato le immagini a 3:2 con `object-fit: cover`. Le card sono cliccabili per intero e si alzano un po' al passaggio del mouse, così si capisce che portano all'offerta.

**Last minute.** Volevo che si distinguesse dalle altre sezioni: foto verticali con il testo sopra, il badge rosso con i giorni alla partenza e il prezzo vecchio barrato.

**Offerta del giorno.** Foto su due terzi e info su un terzo, come chiede la consegna. Ho abbassato la foto a 16:9 perché era troppo alta rispetto al testo. Da telefono la sezione non si vede.

**Footer.** Scuro per chiudere la pagina, in tre colonne: agenzia, link alle sezioni e contatti. I dati di contatto sono inventati.
