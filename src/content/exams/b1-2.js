/**
 * Goethe-Zertifikat B1 — Modelltest 2.
 * Original practice material in the official format; not an official paper.
 *
 * Speakers: f / f2 = women, m / m2 = men, n = announcer.
 */
export default {
  id: 'exam.b1.2',
  format: 'goethe-b1',
  level: 'B1',
  title: 'Modelltest 2',
  sections: {
    lesen: {
      teil1: {
        text: {
          title: 'Davids Blog: Mein erster Marathon',
          body:
            'Liebe Leserinnen und Leser,\n\nviele von euch haben gefragt, wie es am Sonntag in Frankfurt war. Hier kommt endlich mein Bericht!\n\nEigentlich wollte ich nie einen Marathon laufen. Vor zwei Jahren konnte ich nicht einmal zehn Minuten joggen, ohne eine Pause zu machen. Dann hat mir mein Arzt gesagt, dass ich mich mehr bewegen muss. Im Fitnessstudio war mir schnell langweilig, also habe ich mit dem Laufen angefangen, zuerst allein und später in einer Laufgruppe.\n\nIn der Nacht vor dem Marathon habe ich kaum geschlafen, so aufgeregt war ich. Trotzdem fühlte ich mich am Start gut. Die ersten zwanzig Kilometer waren sogar leicht. An der Strecke standen Tausende Menschen und riefen unsere Namen, die auf unseren Startnummern standen. Das werde ich nie vergessen.\n\nBei Kilometer 32 kam dann der schwierigste Moment. Meine Beine taten weh, und ich wollte aufhören. Da lief plötzlich ein älterer Mann neben mir und sagte: „Wir zwei schaffen das jetzt zusammen.“ Bis ins Ziel haben wir uns unterhalten. Er heißt Werner, ist 68 und lief schon seinen dreißigsten Marathon!\n\nNach vier Stunden und 41 Minuten war ich im Ziel. Das ist keine besondere Zeit, aber das war mir egal. Meine Schwester stand dort mit einem Schild und weinte vor Freude.\n\nAm Montag konnte ich kaum die Treppe hinuntergehen. Viele fragen mich jetzt, ob ich das noch einmal mache. Im Moment kann ich mir das nicht vorstellen. Aber mit Werner habe ich mich schon zum Laufen verabredet – ganz gemütlich im Park.\n\nBis bald!\nEuer David',
        },
        items: [
          { id: 'l1.1', statement: 'David hat aus gesundheitlichen Gründen mit dem Sport begonnen.', answer: true },
          { id: 'l1.2', statement: 'Das Training im Fitnessstudio hat David Spaß gemacht.', answer: false },
          { id: 'l1.3', statement: 'Vor dem Marathon hat David schlecht geschlafen.', answer: true },
          { id: 'l1.4', statement: 'David kannte Werner aus seiner Laufgruppe.', answer: false },
          { id: 'l1.5', statement: 'David hat sich über seine langsame Zeit geärgert.', answer: false },
          { id: 'l1.6', statement: 'David möchte Werner wiedersehen.', answer: true },
        ],
      },
      teil2: {
        groups: [
          {
            text: {
              title: 'Wohnen gegen Hilfe',
              body:
                'Als ihr Mann starb, war Ingrid Sommer plötzlich allein in ihrem großen Haus in Freiburg. „Es war so still“, erzählt die 79-Jährige. Gleichzeitig suchte der Student Amadou Diallo seit Monaten ein bezahlbares Zimmer. Heute wohnen die beiden unter einem Dach, und das Studentenwerk hat sie zusammengebracht.\n\nDas Projekt heißt „Wohnen für Hilfe“ und funktioniert einfach: Pro Quadratmeter Wohnfläche hilft der Student eine Stunde im Monat, zum Beispiel beim Einkaufen oder im Garten. Miete zahlt er nicht, nur die Kosten für Strom, Wasser und Heizung. Pflege gehört ausdrücklich nicht zu den Aufgaben.\n\nNicht immer klappt das Zusammenleben. Etwa jedes fünfte Paar trennt sich in den ersten drei Monaten wieder, meist weil die Vorstellungen von Ordnung zu verschieden sind. Bei Ingrid Sommer und Amadou ist das anders. Er hat ihr gezeigt, wie man Videoanrufe macht, und sie korrigiert seine Hausarbeiten. „Eigentlich“, sagt Amadou, „ist sie für mich wie eine Oma geworden.“',
            },
            items: [
              { id: 'l2.1', question: 'In diesem Text geht es darum, dass …', options: ['Studenten bei älteren Menschen wohnen können.', 'ältere Menschen Hilfe bei der Pflege bekommen.', 'das Studentenwerk neue Häuser baut.'], answer: 0 },
              { id: 'l2.2', question: 'Die Studenten in diesem Projekt …', options: ['bezahlen eine niedrige Miete.', 'arbeiten jeden Tag eine Stunde.', 'müssen nur die Nebenkosten bezahlen.'], answer: 2 },
              { id: 'l2.3', question: 'Wenn das Zusammenleben nicht klappt, ist der Grund oft …', options: ['der Altersunterschied.', 'Streit über die Ordnung.', 'die Arbeit im Garten.'], answer: 1 },
            ],
          },
          {
            text: {
              title: 'Ein Dorf rettet seinen Laden',
              body:
                'Als der letzte Supermarkt in Oberlinden schloss, mussten die 800 Einwohner für jedes Brot elf Kilometer fahren. Besonders für die Älteren war das ein großes Problem. „Wir haben zwei Jahre lang einen neuen Besitzer gesucht, aber niemand wollte kommen“, sagt Bürgermeisterin Anke Reuter. „Da haben wir es eben selbst gemacht.“\n\n240 Einwohner gaben jeweils mindestens 100 Euro. Mit dem Geld kauften sie Regale, Kühlschränke und die ersten Waren. Seit April ist der Dorfladen geöffnet. Zwei Angestellte arbeiten dort in Teilzeit, den Rest machen Freiwillige.\n\nBilliger als in der Stadt ist es hier nicht. Dafür kommen Eier, Milch und Gemüse von Bauern aus der Umgebung. Am meisten Geld bringt allerdings etwas anderes: die kleine Kaffee-Ecke mit fünf Tischen. „Viele kommen gar nicht zum Einkaufen, sondern um Leute zu treffen“, erzählt Reuter. Für das nächste Jahr plant das Dorf schon weiter: Dann soll man im Laden auch Pakete abholen und Geld abheben können.',
            },
            items: [
              { id: 'l2.4', question: 'Den Dorfladen gibt es, weil …', options: ['die Bürgermeisterin einen Supermarkt gekauft hat.', 'eine große Firma ihn eröffnet hat.', 'viele Einwohner Geld dafür gegeben haben.'], answer: 2 },
              { id: 'l2.5', question: 'Das meiste Geld verdient der Laden mit …', options: ['dem Café.', 'Produkten von Bauern.', 'dem Paketdienst.'], answer: 0 },
              { id: 'l2.6', question: 'In Zukunft möchte das Dorf …', options: ['einen zweiten Laden eröffnen.', 'im Laden mehr Service anbieten.', 'mehr Mitarbeiter in Vollzeit suchen.'], answer: 1 },
            ],
          },
        ],
      },
      teil3: {
        choices: [
          { key: 'a', title: 'Ferienhaus an der Nordsee', body: 'Großes Haus für bis zu 10 Personen, 200 m zum Strand, mit Garten und Grill. Haustiere leider nicht erlaubt. Ab 140 € pro Nacht.' },
          { key: 'b', title: 'Wellness im Schwarzwald', body: 'Drei Tage nur für Sie: Sauna, Massagen und gesundes Essen. Hotel nur für Erwachsene. Doppelzimmer ab 220 €.' },
          { key: 'c', title: 'Städtereise Wien', body: 'Vier Tage mit dem Bus nach Wien. Stadtführung, Schloss Schönbrunn und Opernbesuch inklusive. 399 € pro Person.' },
          { key: 'd', title: 'Bauernhof Huber', body: 'Kühe, Ponys und viel Platz zum Spielen! Ferien auf dem Bauernhof in Bayern. Familienzimmer mit Frühstück, 85 € pro Nacht. Hunde willkommen!' },
          { key: 'e', title: 'Radreise an der Donau', body: 'Sieben Tage von Passau nach Wien. Wir transportieren Ihr Gepäck von Hotel zu Hotel. Leihräder möglich. 690 €.' },
          { key: 'f', title: 'Jugendherberge Burg Falkenstein', body: 'Schlafen wie die Ritter! Ideal für Schulklassen und Gruppen ab 15 Personen. Vollpension 32 € pro Person.' },
          { key: 'g', title: 'Skikurs für Anfänger', body: 'Eine Woche Tirol mit Skilehrer, Ausrüstung und Unterkunft. Keine Vorkenntnisse nötig. Dezember bis März, 650 €.' },
          { key: 'h', title: 'Campingplatz am Bodensee', body: 'Für Zelte und Wohnmobile, direkt am Wasser. Geöffnet April bis Oktober. Ab 12 € pro Nacht.' },
          { key: 'i', title: 'Sprachreise Dublin', body: 'Zwei Wochen Englischunterricht am Vormittag, Ausflüge am Nachmittag. Wohnen in einer Gastfamilie. Ab 16 Jahren.' },
          { key: 'j', title: 'Wandern ohne Gepäck', body: 'Fünf Tage durch den Harz. Sie wandern, wir bringen Ihre Koffer zum nächsten Hotel. Nur für erfahrene Wanderer, 480 €.' },
        ],
        items: [
          { id: 'l3.1', situation: 'Frau Petersen möchte mit ihren zwei kleinen Kindern Urlaub machen. Ihr Hund soll auch mitkommen.', answer: 'd' },
          { id: 'l3.2', situation: 'Karim (17) hat schlechte Noten in Englisch und möchte in den Ferien etwas dagegen tun.', answer: 'i' },
          { id: 'l3.3', situation: 'Herr und Frau Wolf interessieren sich für Musik und Geschichte. Sie möchten nicht selbst fahren.', answer: 'c' },
          { id: 'l3.4', situation: 'Lena möchte mit acht Freunden eine Woche am Meer verbringen. Sie wollen selbst kochen.', answer: 'a' },
          { id: 'l3.5', situation: 'Frau Albrecht hat viel Stress im Beruf und möchte sich ein Wochenende lang richtig erholen.', answer: 'b' },
          { id: 'l3.6', situation: 'Tarek möchte im Sommer eine Woche sportlich unterwegs sein. Er hat aber kein eigenes Fahrrad.', answer: 'e' },
          { id: 'l3.7', situation: 'Sofia und ihr Freund möchten in den Weihnachtsferien möglichst billig am Bodensee übernachten.', answer: 'x' },
        ],
      },
      teil4: {
        question: 'Ist die Person dafür, dass Geschäfte auch am Sonntag öffnen dürfen?',
        items: [
          { id: 'l4.1', text: { title: 'Monika, 47, Kassel', body: 'Ich arbeite seit zwanzig Jahren als Verkäuferin, auch jeden zweiten Samstag. Der Sonntag ist der einzige Tag, an dem meine ganze Familie zusammen frühstückt. Den lasse ich mir von niemandem wegnehmen.' }, answer: false },
          { id: 'l4.2', text: { title: 'Florian, 31, Berlin', body: 'Unter der Woche komme ich selten vor acht aus dem Büro, und samstags ist es überall voll. In vielen Ländern kann man sonntags ganz normal einkaufen, und die Menschen dort sind auch nicht unglücklicher als wir. Das sollte bei uns endlich auch gehen.' }, answer: true },
          { id: 'l4.3', text: { title: 'Gertrud, 68, Trier', body: 'Früher hat man eben am Samstag für zwei Tage eingekauft, das war nie ein Problem. Ein Tag ohne Hektik und Verkehr tut allen gut. Wer am Sonntag Langeweile hat, kann ja spazieren gehen.' }, answer: false },
          { id: 'l4.4', text: { title: 'Aylin, 24, Mannheim', body: 'Neben dem Studium jobbe ich in einer Bäckerei, auch sonntags. Da bekomme ich mehr Geld pro Stunde und habe unter der Woche Zeit für die Uni. Viele meiner Freunde würden auch gern sonntags arbeiten, wenn es mehr Geschäfte erlaubt wäre.' }, answer: true },
          { id: 'l4.5', text: { title: 'Bernd, 55, Rostock', body: 'Ich habe einen kleinen Buchladen. Die großen Ketten könnten am Sonntag leicht Personal finden, ich nicht. Dann müsste ich sieben Tage arbeiten oder meine Kunden verlieren. So eine Regel hilft nur den Großen.' }, answer: false },
          { id: 'l4.6', text: { title: 'Katharina, 39, Leipzig', body: 'Mein erster Gedanke war: Die armen Verkäufer! Aber im Krankenhaus, im Restaurant und bei der Bahn arbeiten auch Menschen am Sonntag. Wenn sie dafür an einem anderen Tag frei haben, sehe ich kein Problem.' }, answer: true },
          { id: 'l4.7', text: { title: 'Rolf, 60, Würzburg', body: 'Man sagt, dass die Geschäfte dann mehr verdienen. Das glaube ich nicht. Die Leute haben ja nicht mehr Geld, sie geben es nur an einem anderen Tag aus. Am Ende haben alle nur mehr Arbeit und weniger Ruhe.' }, answer: false },
        ],
      },
      teil5: {
        text: {
          title: 'Stadtbibliothek Neustadt – Benutzungsordnung',
          body:
            'Anmeldung: Für die Anmeldung brauchen Sie einen gültigen Ausweis. Kinder und Jugendliche unter 16 Jahren benötigen außerdem die Unterschrift eines Elternteils. Der Bibliotheksausweis kostet 20 Euro im Jahr; für Personen unter 18 Jahren ist er kostenlos.\n\nAusleihe: Bücher können Sie vier Wochen ausleihen, Filme und Spiele zwei Wochen. Sie können die Leihfrist zweimal verlängern, persönlich, telefonisch oder online. Das ist nicht möglich, wenn eine andere Person das Medium vorbestellt hat.\n\nRückgabe: Außerhalb der Öffnungszeiten können Sie Bücher in den Rückgabekasten neben dem Eingang legen. Spiele geben Sie bitte immer direkt am Schalter ab, damit wir prüfen können, ob alle Teile da sind.\n\nVerspätung: Wenn Sie ein Medium zu spät zurückgeben, zahlen Sie 50 Cent pro Woche und Medium. Wir schicken Ihnen drei Tage vor dem Ende der Leihfrist eine Erinnerung, wenn wir Ihre E-Mail-Adresse haben.\n\nIm Haus: Getränke in Flaschen, die man schließen kann, sind erlaubt. Essen dürfen Sie nur im Lesecafé. Telefonieren Sie bitte im Eingangsbereich.\n\nVerlust: Wenn Sie Ihren Bibliotheksausweis verlieren, melden Sie das bitte sofort. Ein neuer Ausweis kostet fünf Euro.',
        },
        items: [
          { id: 'l5.1', question: 'Ein 17-jähriger Schüler …', options: ['bekommt den Ausweis ohne Gebühr.', 'braucht die Unterschrift seiner Eltern.', 'kann nur Bücher ausleihen.'], answer: 0 },
          { id: 'l5.2', question: 'Man kann ein Buch nicht länger behalten, wenn …', options: ['man es online ausgeliehen hat.', 'jemand anderes darauf wartet.', 'die vier Wochen noch nicht vorbei sind.'], answer: 1 },
          { id: 'l5.3', question: 'Spiele muss man …', options: ['in den Kasten am Eingang legen.', 'nach vier Wochen zurückbringen.', 'einem Mitarbeiter der Bibliothek geben.'], answer: 2 },
          { id: 'l5.4', question: 'In der Bibliothek darf man …', options: ['überall etwas essen.', 'Wasser aus einer Flasche trinken.', 'nirgends telefonieren.'], answer: 1 },
        ],
      },
    },

    hoeren: {
      teil1: {
        groups: [
          {
            audio: [
              { s: 'm', de: 'Hallo Sandra, hier ist Oliver. Ich habe gerade mit dem Vermieter gesprochen. Wir können uns die Wohnung in der Schillerstraße schon morgen ansehen, nicht erst am Donnerstag. Um siebzehn Uhr dreißig wäre er dort. Ich komme direkt von der Arbeit und schaffe es gerade so. Könntest du bitte die Unterlagen mitbringen, die auf meinem Schreibtisch liegen? Die braucht er nämlich. Bis morgen!' },
            ],
            items: [
              { id: 'h1.1', kind: 'tf', statement: 'Der Termin für die Wohnung ist früher als geplant.', answer: true },
              { id: 'h1.2', kind: 'mc', question: 'Was soll Sandra machen?', options: ['Den Vermieter anrufen.', 'Oliver von der Arbeit abholen.', 'Papiere mitbringen.'], answer: 2 },
            ],
          },
          {
            audio: [
              { s: 'n', de: 'Liebe Kundinnen und Kunden, unser Markt schließt heute wegen einer Mitarbeiterversammlung schon um achtzehn Uhr. Bitte gehen Sie mit Ihren Einkäufen in den nächsten fünfzehn Minuten zu den Kassen. Und noch ein Hinweis: In unserer Obstabteilung bekommen Sie alle Erdbeeren jetzt zum halben Preis. Morgen sind wir wie gewohnt ab sieben Uhr für Sie da.' },
            ],
            items: [
              { id: 'h1.3', kind: 'tf', statement: 'Der Supermarkt schließt jeden Tag um achtzehn Uhr.', answer: false },
              { id: 'h1.4', kind: 'mc', question: 'Was ist heute günstiger?', options: ['Obst und Gemüse.', 'Erdbeeren.', 'Alle Produkte.'], answer: 1 },
            ],
          },
          {
            audio: [
              { s: 'f2', de: 'Und nun die Verkehrsnachrichten. Auf der A8 zwischen Stuttgart und Ulm ist ein Lastwagen liegen geblieben. Hier brauchen Sie im Moment eine halbe Stunde länger. Auf der B10 bei Göppingen laufen Tiere auf der Straße. Fahren Sie dort bitte besonders langsam und überholen Sie nicht. Die Baustelle auf der A7 ist dagegen seit heute Mittag weg, dort haben Sie wieder freie Fahrt.' },
            ],
            items: [
              { id: 'h1.5', kind: 'tf', statement: 'Auf der A7 gibt es zurzeit ein Problem.', answer: false },
              { id: 'h1.6', kind: 'mc', question: 'Warum soll man auf der B10 langsam fahren?', options: ['Wegen Tieren auf der Straße.', 'Wegen einer Baustelle.', 'Wegen eines Lastwagens.'], answer: 0 },
            ],
          },
          {
            audio: [
              { s: 'f', de: 'Guten Tag, Herr Nowak, hier ist die Volkshochschule, Claudia Beck. Sie haben sich für den Computerkurs am Dienstag angemeldet. Leider ist unsere Kursleiterin krank geworden, und wir haben so schnell keinen Ersatz gefunden. Der Kurs beginnt deshalb eine Woche später, also am vierzehnten. Der Raum bleibt gleich. Falls Sie dann keine Zeit haben, bekommen Sie natürlich Ihr Geld zurück. Sagen Sie uns in diesem Fall bitte bis Freitag Bescheid.' },
            ],
            items: [
              { id: 'h1.7', kind: 'tf', statement: 'Der Computerkurs findet in einem anderen Raum statt.', answer: false },
              { id: 'h1.8', kind: 'mc', question: 'Wann soll Herr Nowak sich melden?', options: ['Wenn er am neuen Termin nicht kann.', 'Wenn er den Kurs schon bezahlt hat.', 'Wenn er am vierzehnten kommen möchte.'], answer: 0 },
            ],
          },
          {
            audio: [
              { s: 'm2', de: 'Und hier noch das Wetter für das Wochenende. Der Samstag beginnt mit viel Nebel, aber gegen Mittag kommt die Sonne heraus, und es wird bis zu zwanzig Grad warm. Nutzen Sie den Tag, denn am Sonntag ist es damit vorbei: Von Westen kommen dicke Wolken und starker Wind. In der Nacht zum Montag kann es in den Bergen sogar schneien.' },
            ],
            items: [
              { id: 'h1.9', kind: 'tf', statement: 'Am Samstagnachmittag ist das Wetter schön.', answer: true },
              { id: 'h1.10', kind: 'mc', question: 'Wie wird das Wetter am Sonntag?', options: ['Es gibt überall Schnee.', 'Es bleibt neblig.', 'Es wird windig.'], answer: 2 },
            ],
          },
        ],
      },
      teil2: {
        audio: [
          { s: 'm', de: 'Guten Morgen, meine Damen und Herren, und willkommen zu unserem Stadtrundgang durch Altenburg am See. Ich heiße Martin Albers und bin seit elf Jahren Stadtführer. Vorher war ich übrigens Geschichtslehrer am Gymnasium.' },
          { s: 'm', de: 'Wir stehen hier vor dem alten Rathaus. Es sieht sehr alt aus, nicht wahr? Aber das täuscht. Das Original ist neunzehnhundertelf bei einem Brand zerstört worden. Die Bürger wollten kein modernes Gebäude und haben es zwei Jahre später genau so wieder aufgebaut.' },
          { s: 'm', de: 'Gleich gehen wir über den Marktplatz zur Stadtmauer. Von dort haben Sie einen wunderbaren Blick auf den See. Die Treppe hinauf ist allerdings steil und hat keinen Aufzug. Wer nicht so gut zu Fuß ist, kann unten im Café Rosengarten auf uns warten. Wir kommen dort sowieso wieder vorbei.' },
          { s: 'm', de: 'Danach besuchen wir das Fischerviertel. Hier haben früher die ärmsten Familien gelebt. Heute ist es die teuerste Gegend der Stadt, denn viele Leute aus der Großstadt haben hier Ferienwohnungen gekauft. Das gefällt nicht allen Einwohnern, wie Sie sich denken können.' },
          { s: 'm', de: 'Unsere Tour endet gegen zwölf Uhr am Hafen. Wenn Sie möchten, können Sie von dort um halb eins mit dem Schiff auf die Insel fahren. Die Fahrkarten kaufen Sie am besten jetzt gleich bei mir, denn am Schalter gibt es immer lange Schlangen.' },
          { s: 'm', de: 'Noch ein Tipp zum Mittagessen: Direkt am Hafen ist es laut und teuer. Gehen Sie lieber in die Webergasse. Dort essen auch wir Altenburger. So, dann folgen Sie mir bitte!' },
        ],
        items: [
          { id: 'h2.1', question: 'Herr Albers hat früher …', options: ['im Rathaus gearbeitet.', 'an einer Schule unterrichtet.', 'in einem Museum gearbeitet.'], answer: 1 },
          { id: 'h2.2', question: 'Das Rathaus …', options: ['ist nach einem Feuer neu gebaut worden.', 'ist das älteste Haus der Stadt.', 'wird gerade renoviert.'], answer: 0 },
          { id: 'h2.3', question: 'Im Café Rosengarten …', options: ['gibt es für alle ein Frühstück.', 'endet die Führung.', 'kann man warten, wenn man die Treppe nicht steigen möchte.'], answer: 2 },
          { id: 'h2.4', question: 'Das Fischerviertel ist heute …', options: ['bei Käufern aus der Großstadt beliebt.', 'eine arme Gegend.', 'ein Viertel, in dem nur Fischer wohnen.'], answer: 0 },
          { id: 'h2.5', question: 'Herr Albers empfiehlt den Gästen, …', options: ['am Hafen zu essen.', 'die Fahrkarten für das Schiff bei ihm zu kaufen.', 'lieber nicht auf die Insel zu fahren.'], answer: 1 },
        ],
      },
      teil3: {
        audio: [
          { s: 'm', de: 'Entschuldigung, ist der Platz neben Ihnen noch frei? – Ach, Miriam, du bist es! Ich habe dich mit den kurzen Haaren gar nicht erkannt.' },
          { s: 'f', de: 'Hallo Felix! Ja, setz dich doch. Die Haare sind seit letzter Woche ab. Ich wollte einfach mal etwas Neues. Fährst du auch bis München?' },
          { s: 'm', de: 'Nein, nur bis Nürnberg. Mein Bruder heiratet am Wochenende, und ich soll vorher noch bei der Dekoration helfen.' },
          { s: 'f', de: 'Wie schön! Ich dachte, dein Bruder lebt in Kanada?' },
          { s: 'm', de: 'Das stimmt, aber die ganze Familie wohnt ja hier. Deshalb feiern sie in Deutschland. Im Herbst gibt es dann noch ein Fest in Toronto, für ihre Freunde dort. Und was machst du in München?' },
          { s: 'f', de: 'Ich habe morgen ein Vorstellungsgespräch, bei einem Verlag. Ich bin schon total nervös.' },
          { s: 'm', de: 'Du willst weg aus Hamburg? Du hast doch immer gesagt, dass du nie woanders leben möchtest!' },
          { s: 'f', de: 'Ja, ich weiß. Aber meine Firma hat Probleme, und die Hälfte der Leute muss gehen. Ich zwar nicht, aber die Stimmung ist furchtbar. Und in München könnte ich endlich Kinderbücher machen, das war schon immer mein Traum.' },
          { s: 'm', de: 'Das klingt wirklich gut. Aber die Mieten in München sind der Wahnsinn.' },
          { s: 'f', de: 'Zum Glück könnte ich am Anfang bei meiner Tante wohnen. Sie hat ein Gästezimmer mit eigenem Bad.' },
          { s: 'm', de: 'Na, dann drücke ich dir die Daumen! Hast du noch dein Klavier? Das müsste dann ja auch umziehen.' },
          { s: 'f', de: 'Das habe ich vor einem Jahr meiner Nichte geschenkt. Ich habe kaum noch gespielt, und sie übt jeden Tag. Spielst du denn noch in deiner Band?' },
          { s: 'm', de: 'Ja, wir spielen sogar auf der Hochzeit! Mein Bruder weiß noch nichts davon. Wenn du willst, schicke ich dir ein Video.' },
          { s: 'f', de: 'Unbedingt! Und ich schreibe dir, wie das Gespräch war. Komm, ich hole uns einen Kaffee aus dem Bordrestaurant.' },
        ],
        items: [
          { id: 'h3.1', statement: 'Miriam sieht anders aus als früher.', answer: true },
          { id: 'h3.2', statement: 'Felix fährt weiter als Miriam.', answer: false },
          { id: 'h3.3', statement: 'Felix’ Bruder feiert seine Hochzeit zweimal.', answer: true },
          { id: 'h3.4', statement: 'Miriam hat ihre Arbeit in Hamburg verloren.', answer: false },
          { id: 'h3.5', statement: 'Miriam müsste in München nicht sofort eine Wohnung mieten.', answer: true },
          { id: 'h3.6', statement: 'Miriam spielt jeden Tag Klavier.', answer: false },
          { id: 'h3.7', statement: 'Felix’ Band soll auf der Hochzeit eine Überraschung sein.', answer: true },
        ],
      },
      teil4: {
        prompt: 'Das Thema der Sendung: „Arbeiten von zu Hause – Traum oder Problem?“ Ordnen Sie die Aussagen zu: Wer sagt was?',
        audio: [
          { s: 'm', de: 'Herzlich willkommen bei „Radio am Nachmittag“. Unser Thema heute: Arbeiten von zu Hause. Bei mir sind Tanja Fischer, sie arbeitet seit vier Jahren als Grafikerin im Homeoffice, und Holger Brinkmann, Chef einer Softwarefirma mit sechzig Mitarbeitern. Frau Fischer, vermissen Sie das Büro?' },
          { s: 'f', de: 'Eigentlich nicht. Früher habe ich jeden Tag fast zwei Stunden im Auto gesessen. Diese Zeit habe ich jetzt für mich. Morgens gehe ich zuerst mit dem Hund spazieren, und dann fange ich an.' },
          { s: 'm2', de: 'Das verstehe ich gut. Trotzdem möchte ich, dass meine Leute an zwei Tagen pro Woche in die Firma kommen. Die besten Ideen entstehen oft in der Kaffeepause und nicht in einer Videokonferenz.' },
          { s: 'm', de: 'Interessant! Hier im Sender ist es umgekehrt: Wir müssen natürlich alle ins Studio kommen, und ehrlich gesagt bin ich froh darüber. Zu Hause würde ich nur den Kühlschrank leer essen. Frau Fischer, wie schaffen Sie es, sich zu konzentrieren?' },
          { s: 'f', de: 'Das musste ich lernen. Am Anfang habe ich am Küchentisch gearbeitet, das war ein Fehler. Heute habe ich ein eigenes Arbeitszimmer. Um achtzehn Uhr mache ich die Tür zu, und dann ist wirklich Schluss.' },
          { s: 'm2', de: 'Genau das können leider nicht alle. Manche meiner Mitarbeiter schreiben noch um elf Uhr abends E-Mails. Ich habe deshalb eine Regel eingeführt: Nach neunzehn Uhr muss niemand mehr antworten.' },
          { s: 'm', de: 'Eine Hörerin schreibt uns, dass sie sich zu Hause oft einsam fühlt. Kennen Sie das auch, Frau Fischer?' },
          { s: 'f', de: 'Ja, besonders im Winter. Deshalb treffe ich mich jeden Mittwoch mit anderen Selbstständigen in einem Café. Wir arbeiten dort zusammen, jeder an seinem Projekt.' },
          { s: 'm2', de: 'Für junge Leute ist das besonders schwierig. Wer neu in einer Firma ist, lernt am meisten von den Kollegen, die daneben sitzen. Neue Mitarbeiter sind bei uns deshalb in den ersten drei Monaten jeden Tag im Büro.' },
          { s: 'm', de: 'Und wie ist es mit den Kosten? Strom, Heizung, ein guter Stuhl – wer bezahlt das?' },
          { s: 'm2', de: 'Schreibtisch und Stuhl bekommen meine Leute von der Firma. Wir haben dafür zwei Etagen weniger gemietet und sparen dadurch viel Geld.' },
          { s: 'f', de: 'So einen Chef hätte ich auch gern! Ich musste alles selbst kaufen. Trotzdem möchte ich nie wieder jeden Tag in ein Büro fahren.' },
          { s: 'm', de: 'Vielen Dank für das Gespräch. Nach den Nachrichten hören Sie bei uns Musik aus den Achtzigern. Bleiben Sie dran!' },
        ],
        choices: [
          { key: 'a', title: 'Moderator' },
          { key: 'b', title: 'Frau Fischer (Grafikerin)' },
          { key: 'c', title: 'Herr Brinkmann (Firmenchef)' },
        ],
        items: [
          { id: 'h4.1', situation: 'Der Weg zur Arbeit hat früher viel Zeit gekostet.', answer: 'b' },
          { id: 'h4.2', situation: 'Gute Ideen kommen, wenn man sich persönlich trifft.', answer: 'c' },
          { id: 'h4.3', situation: 'Ich arbeite gern nicht zu Hause.', answer: 'a' },
          { id: 'h4.4', situation: 'Man braucht einen Raum nur für die Arbeit.', answer: 'b' },
          { id: 'h4.5', situation: 'Am Abend müssen die Mitarbeiter keine Nachrichten mehr beantworten.', answer: 'c' },
          { id: 'h4.6', situation: 'Gegen die Einsamkeit hilft das Arbeiten mit anderen im Café.', answer: 'b' },
          { id: 'h4.7', situation: 'Wer neu anfängt, soll zuerst jeden Tag ins Büro kommen.', answer: 'c' },
          { id: 'h4.8', situation: 'Durch das Homeoffice sind die Kosten für die Räume gesunken.', answer: 'c' },
        ],
      },
    },

    schreiben: {
      teil1: {
        situation: 'Sie waren am letzten Wochenende auf der Hochzeit eines Freundes. Eine Freundin / Ein Freund konnte nicht kommen, weil sie / er krank war. Schreiben Sie eine E-Mail.',
        register: 'informal',
        points: [
          { de: 'Beschreiben Sie: Wie war die Feier?', en: 'Describe the celebration.', keys: ['feier', 'fest', 'gefeiert', 'getanzt', 'gegessen', 'gäste', 'hochzeit war'] },
          { de: 'Begründen Sie: Was hat Ihnen am besten gefallen und warum?', en: 'Say what you liked best, and why.', keys: ['am besten', 'gefallen', 'weil', 'am schönsten', 'denn'] },
          { de: 'Machen Sie einen Vorschlag für ein Treffen.', en: 'Suggest a meeting.', keys: ['treffen', 'besuch', 'wollen wir', 'sollen wir', 'könnten wir', 'hast du zeit', 'komm'] },
        ],
        sample:
          'Lieber Paul,\n\nwie geht es dir? Schade, dass du am Samstag nicht dabei warst! Die Feier von Jonas war wirklich wunderschön. Es waren ungefähr achtzig Gäste da, das Essen war lecker, und wir haben bis drei Uhr morgens getanzt.\n\nAm besten hat mir die Rede von seinem Vater gefallen, weil sie sehr lustig und gleichzeitig persönlich war. Fast alle haben geweint.\n\nIch habe viele Fotos gemacht. Wollen wir uns nächste Woche treffen, wenn du wieder gesund bist? Dann zeige ich sie dir.\n\nGute Besserung und liebe Grüße\n{name}',
      },
      teil2: {
        situation: 'Sie haben im Fernsehen eine Diskussion zum Thema „Sollen Kinder früh eine Fremdsprache lernen?“ gesehen. Im Gästebuch schreibt Helga: „Kinder sollen im Kindergarten spielen. Eine Fremdsprache können sie später in der Schule lernen!“ Schreiben Sie Ihre Meinung.',
        register: 'neutral',
        points: [
          { de: 'Sagen Sie Ihre Meinung zum Thema.', en: 'State your opinion.', keys: ['meiner meinung', 'ich finde', 'ich denke', 'ich glaube', 'meine meinung', 'ich bin der meinung'] },
          { de: 'Begründen Sie Ihre Meinung.', en: 'Give reasons.', keys: ['weil', 'denn', 'deshalb', 'der grund', 'nämlich'] },
          { de: 'Schreiben Sie über Ihre eigene Erfahrung.', en: 'Write about your own experience.', keys: ['ich habe', 'ich selbst', 'erfahrung', 'als kind', 'bei mir', 'bei uns', 'mein sohn', 'meine tochter'] },
        ],
        sample:
          'Ich bin nicht derselben Meinung wie Helga. Natürlich sollen kleine Kinder viel spielen. Aber ich finde, dass sie dabei auch eine Fremdsprache lernen können, zum Beispiel mit Liedern und Bildern. Kinder lernen sehr schnell, weil sie keine Angst vor Fehlern haben. Ich selbst bin mit zwei Sprachen aufgewachsen, und das war für mich nie ein Problem. Im Gegenteil: Später habe ich in der Schule leichter Englisch gelernt. Wichtig ist nur, dass es keinen Druck und keine Noten gibt. Dann haben die Kinder Spaß daran.',
      },
      teil3: {
        situation: 'Sie haben nächste Woche einen Termin bei Ihrer Beraterin, Frau Schuster, in der Agentur für Arbeit. Sie können den Termin nicht wahrnehmen. Schreiben Sie an Frau Schuster.',
        register: 'formal',
        points: [
          { de: 'Sagen Sie den Termin höflich ab.', en: 'Cancel the appointment politely.', keys: ['leider', 'absagen', 'nicht kommen', 'nicht wahrnehmen', 'tut mir leid'] },
          { de: 'Nennen Sie den Grund.', en: 'Give the reason.', keys: ['weil', 'denn', 'da ich', 'muss', 'krank', 'prüfung', 'arzt'] },
          { de: 'Bitten Sie um einen neuen Termin.', en: 'Ask for a new appointment.', keys: ['neuen termin', 'anderen termin', 'neuer termin', 'möglich', 'würde', 'könnten'] },
        ],
        sample:
          'Sehr geehrte Frau Schuster,\n\nleider muss ich unseren Termin am Dienstag um 10 Uhr absagen, weil ich an diesem Tag eine Prüfung habe. Könnten Sie mir bitte einen neuen Termin geben? Am besten passt es mir am Donnerstag oder Freitag. Vielen Dank für Ihr Verständnis.\n\nMit freundlichen Grüßen\n{name}',
      },
    },

    sprechen: {
      teil1: {
        task: 'Ein Freund aus Ihrem Deutschkurs liegt nach einer Operation im Krankenhaus. Sie möchten ihn mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner besuchen und ihm danach zu Hause helfen.',
        prompts: ['Wann besuchen? (Tag, Uhrzeit)', 'Wie hinkommen?', 'Was mitbringen?', 'Wie nach dem Krankenhaus helfen?', 'Wer aus dem Kurs kommt noch mit?'],
        turns: [
          { partner: 'Hast du gehört, dass Rafael operiert worden ist? Wir sollten ihn besuchen. Wann hättest du Zeit?', sample: 'Ja, der Arme! Ich könnte am Samstagnachmittag. Die Besuchszeit geht dort bis 18 Uhr. Wie wäre es um 15 Uhr?' },
          { partner: 'Samstag passt mir gut. Aber wie kommen wir dorthin? Das Krankenhaus liegt ja ziemlich weit draußen.', sample: 'Wir könnten mit dem Bus fahren, der hält direkt vor dem Eingang. Oder kannst du vielleicht das Auto deiner Eltern nehmen?' },
          { partner: 'Das Auto ist leider in der Werkstatt, also nehmen wir den Bus. Sollen wir ihm Blumen mitbringen?', sample: 'Blumen sind auf vielen Stationen nicht erlaubt. Ich fände ein Buch oder eine Zeitschrift besser, denn ihm ist bestimmt langweilig.' },
          { partner: 'Da hast du recht. Und wenn er wieder zu Hause ist? Er wohnt ja allein.', sample: 'Wir könnten abwechselnd für ihn einkaufen. Ich übernehme gern den Montag und den Mittwoch. Könntest du am Freitag gehen?' },
          { partner: 'Ja, das mache ich. Fragen wir noch jemanden aus dem Kurs, ob er am Samstag mitkommen will?', sample: 'Gute Idee, aber höchstens zwei Personen, sonst wird es zu viel für ihn. Ich schreibe heute Abend in unsere Gruppe. Dann treffen wir uns am Samstag um halb drei an der Haltestelle!' },
        ],
      },
      teil2: {
        topic: '„Soll man in der Stadt oder auf dem Land leben?“',
        prompts: [
          { de: 'Folie 1 – Stellen Sie Ihr Thema vor. Erklären Sie den Inhalt und die Struktur Ihrer Präsentation.', keys: ['thema', 'präsentation', 'zuerst', 'ich möchte über', 'ich spreche über'] },
          { de: 'Folie 2 – Berichten Sie von Ihrer Situation oder einem Erlebnis zum Thema.', keys: ['ich habe', 'ich bin', 'ich wohne', 'als kind', 'als ich', 'meine erfahrung'] },
          { de: 'Folie 3 – Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele.', keys: ['in meinem land', 'in meiner heimat', 'heimatland', 'bei uns', 'in indien'] },
          { de: 'Folie 4 – Nennen Sie Vor- und Nachteile und sagen Sie dazu Ihre Meinung.', keys: ['vorteil', 'nachteil', 'meiner meinung', 'einerseits', 'ich finde'] },
          { de: 'Folie 5 – Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörern.', keys: ['danke', 'dank', 'zum schluss', 'fragen'] },
        ],
        sample:
          'Guten Tag! In meiner Präsentation geht es um das Thema „Soll man in der Stadt oder auf dem Land leben?“. Zuerst spreche ich über meine eigene Situation, danach über mein Heimatland. Dann nenne ich Vorteile und Nachteile.\n\nAls Kind habe ich in einem kleinen Dorf gelebt. Wir haben den ganzen Tag draußen gespielt, und jeder kannte jeden. Heute wohne ich in einer großen Stadt, weil ich hier Arbeit gefunden habe.\n\nIn meinem Heimatland ziehen viele junge Leute in die Städte, weil es dort Universitäten und bessere Stellen gibt. In den Dörfern bleiben oft nur die Älteren.\n\nEin Vorteil der Stadt ist, dass alles in der Nähe ist: Geschäfte, Ärzte und Kinos. Ein großer Nachteil sind die hohen Mieten und der Lärm. Meiner Meinung nach ist die Stadt ideal, wenn man jung ist. Mit Kindern würde ich lieber auf dem Land wohnen.\n\nZum Schluss möchte ich mich für Ihre Aufmerksamkeit bedanken. Haben Sie noch Fragen?',
        followQ: 'Vielen Dank! Was müsste sich ändern, damit mehr junge Leute auf dem Land bleiben?',
        followA: 'Ich glaube, dass man vor allem schnelles Internet und bessere Busverbindungen braucht. Dann könnten viele zu Hause arbeiten und müssten nicht umziehen.',
      },
      teil3: {
        task: 'Ihre Partnerin / Ihr Partner hat gerade das Thema „Haustiere in der Wohnung“ präsentiert. Geben Sie eine Rückmeldung, stellen Sie eine Frage und antworten Sie dann auf eine Frage zu Ihrer Präsentation.',
        turns: [
          { partner: 'Deshalb finde ich, dass große Hunde nicht in eine kleine Wohnung gehören. Danke für Ihre Aufmerksamkeit! Was sagen Sie zu meiner Präsentation?', sample: 'Danke für den interessanten Vortrag! Ich fand Ihre Beispiele sehr gut, und Sie haben alles klar erklärt. Ich wusste nicht, dass so viele Vermieter Haustiere verbieten.' },
          { partner: 'Ja, das hat mich auch überrascht. Möchten Sie noch etwas wissen?', sample: 'Ja, mich würde interessieren, ob Sie selbst ein Haustier haben. Und wer kümmert sich darum, wenn Sie in den Urlaub fahren?' },
          { partner: 'Ich habe eine Katze, und im Urlaub kommt meine Nachbarin. Nun habe ich noch eine Frage zu Ihrer Präsentation: Was vermissen Sie am meisten, seit Sie in der Stadt wohnen?', sample: 'Am meisten vermisse ich die Ruhe und die Natur. Deshalb fahre ich mindestens einmal im Monat zu meinen Eltern aufs Land.' },
        ],
      },
    },
  },
}
