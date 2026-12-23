/**
 * Goethe-Zertifikat B1 — Modelltest 1.
 * Original practice material in the official format; not an official paper.
 *
 * Speakers: f / f2 = women, m / m2 = men, n = announcer.
 */
export default {
  id: 'exam.b1.1',
  format: 'goethe-b1',
  level: 'B1',
  title: 'Modelltest 1',
  sections: {
    lesen: {
      teil1: {
        text: {
          title: 'Lauras Blog: Ein Wochenende ohne Handy',
          body:
            'Hallo ihr Lieben,\n\nam letzten Wochenende habe ich etwas ausprobiert, was ich schon lange machen wollte: zwei Tage ganz ohne Handy. Die Idee kam nicht von mir, sondern von meiner Kollegin Petra. Sie macht das einmal im Monat und schwärmt immer davon.\n\nAm Freitagabend habe ich mein Handy ausgeschaltet und in eine Schublade gelegt. Schon nach einer Stunde wollte ich wissen, wie das Wetter am nächsten Tag wird. Ganz automatisch habe ich nach dem Handy gegriffen – das war mir richtig peinlich! Am Ende habe ich einfach aus dem Fenster geschaut.\n\nAm Samstag war ich mit meinem Freund Timo in einem Dorf verabredet, das ich nicht kannte. Ohne Navigation bin ich zweimal falsch abgebogen und kam eine halbe Stunde zu spät. Timo hatte sich schon Sorgen gemacht, aber böse war er zum Glück nicht. Dafür habe ich unterwegs eine ältere Dame nach dem Weg gefragt, und wir haben uns so nett unterhalten, dass sie mich auf einen Kaffee eingeladen hat. Den holen wir nächste Woche nach!\n\nAm Sonntag habe ich dann endlich das Buch gelesen, das ich zu Weihnachten bekommen hatte – vom Anfang bis zum Ende. Abends war ich so entspannt wie lange nicht mehr.\n\nAls ich das Handy am Montagmorgen wieder einschaltete, hatte ich 64 neue Nachrichten. Wirklich wichtig waren davon genau zwei. Ganz auf das Handy verzichten möchte ich nicht, dafür ist es im Alltag zu praktisch. Aber seit Montag bleibt es nachts im Wohnzimmer, und das tut mir gut.\n\nHabt ihr so etwas auch schon einmal versucht? Schreibt mir!\nEure Laura',
        },
        items: [
          { id: 'l1.1', statement: 'Laura hatte die Idee für das Wochenende ohne Handy selbst.', answer: false },
          { id: 'l1.2', statement: 'Am Freitagabend hat Laura das Handy fast wieder benutzt.', answer: true },
          { id: 'l1.3', statement: 'Timo hat sich über Lauras Verspätung geärgert.', answer: false },
          { id: 'l1.4', statement: 'Laura hat am Samstag mit einer fremden Frau Kaffee getrunken.', answer: false },
          { id: 'l1.5', statement: 'Laura hat am Sonntag ein ganzes Buch gelesen.', answer: true },
          { id: 'l1.6', statement: 'Laura benutzt ihr Handy heute etwas anders als früher.', answer: true },
        ],
      },
      teil2: {
        groups: [
          {
            text: {
              title: 'Leihen statt kaufen',
              body:
                'Eine Bohrmaschine wird im Durchschnitt nur wenige Minuten benutzt – in ihrem ganzen Leben. Trotzdem liegt in fast jedem Keller eine. „Das ist doch verrückt“, dachte sich Jörg Lindner und eröffnete vor drei Jahren in Leipzig die „Bibliothek der Dinge“.\n\nHier kann man keine Bücher ausleihen, sondern Werkzeug, Zelte, Nähmaschinen oder einen Schokoladenbrunnen für die Geburtstagsfeier. Wer Mitglied ist, zahlt vier Euro im Monat und darf bis zu drei Gegenstände gleichzeitig für eine Woche mitnehmen. Fast alle Dinge sind Spenden aus der Nachbarschaft.\n\nAm Anfang war Lindner skeptisch, ob die Leute die Sachen gut behandeln würden. „Aber es geht erstaunlich wenig kaputt“, sagt er. Ein anderes Problem macht ihm mehr Sorgen: Der Laden ist mit 40 Quadratmetern längst zu klein. Die Stadt hat ihm nun größere Räume im alten Bahnhof angeboten. Im Herbst will er umziehen – und dann auch einen Reparaturkurs anbieten.',
            },
            items: [
              { id: 'l2.1', question: 'In diesem Text geht es um …', options: ['ein Geschäft, das gebrauchtes Werkzeug verkauft.', 'einen Ort, an dem man Gegenstände leihen kann.', 'eine Bibliothek, die auch Geburtstage organisiert.'], answer: 1 },
              { id: 'l2.2', question: 'Die meisten Gegenstände …', options: ['haben Leute aus der Umgebung geschenkt.', 'hat Jörg Lindner neu gekauft.', 'gehören der Stadt Leipzig.'], answer: 0 },
              { id: 'l2.3', question: 'Jörg Lindner braucht …', options: ['mehr Mitglieder.', 'Hilfe bei Reparaturen.', 'mehr Platz.'], answer: 2 },
            ],
          },
          {
            text: {
              title: 'Der Schulbus auf zwei Beinen',
              body:
                'Jeden Morgen das gleiche Bild: Vor der Grundschule am Stadtpark stehen Dutzende Autos, weil viele Eltern ihre Kinder bis vor die Tür fahren. Für die Kinder, die zu Fuß kommen, ist das gefährlich. Nach zwei leichten Unfällen im letzten Winter hatte der Elternverein genug und gründete den „Laufbus“.\n\nDer Laufbus hat feste Haltestellen und einen Fahrplan, aber keinen Motor: Eine erwachsene Person geht eine bestimmte Strecke, und an jeder Haltestelle kommen Kinder dazu. Zurzeit gibt es vier Linien, auf denen täglich rund 70 Kinder laufen. Begleitet werden sie nicht nur von Eltern. Auch mehrere Rentner aus dem Viertel machen mit.\n\nDie Schulleiterin Birgit Wolf ist begeistert: „Vor der Schule ist es ruhiger geworden. Und die Lehrkräfte berichten, dass die Kinder in der ersten Stunde viel wacher sind.“ Inzwischen haben sich schon drei andere Schulen gemeldet, die das Projekt übernehmen möchten. Nur bei starkem Regen, gibt Wolf zu, stehen die Autos wieder da.',
            },
            items: [
              { id: 'l2.4', question: 'Den „Laufbus“ gibt es, weil …', options: ['der Verkehr vor der Schule ein Problem war.', 'es keinen richtigen Schulbus mehr gab.', 'die Kinder mehr Sport machen sollten.'], answer: 0 },
              { id: 'l2.5', question: 'Beim „Laufbus“ …', options: ['gehen die Kinder allein zur Schule.', 'dürfen nur Eltern mitlaufen.', 'helfen auch ältere Menschen aus der Nachbarschaft.'], answer: 2 },
              { id: 'l2.6', question: 'Die Schulleiterin sagt, dass …', options: ['jetzt kein Kind mehr mit dem Auto kommt.', 'die Schüler morgens besser aufpassen können.', 'das Projekt im Winter eine Pause macht.'], answer: 1 },
            ],
          },
        ],
      },
      teil3: {
        choices: [
          { key: 'a', title: 'Sprachcafé International', body: 'Deutsch sprechen ohne Angst! Jeden Donnerstag ab 18 Uhr treffen sich Menschen aus aller Welt im Café Linde. Kein Unterricht, keine Anmeldung, keine Kosten – nur Gespräche.' },
          { key: 'b', title: 'Business-Deutsch kompakt', body: 'Telefonieren, präsentieren, verhandeln: Intensivkurs für Berufstätige ab B2. Fünf Tage, Montag bis Freitag, 9–16 Uhr. 590 €.' },
          { key: 'c', title: 'Schreibwerkstatt', body: 'Sie schreiben gern Geschichten? Autorin Nina Falk zeigt Ihnen, wie aus einer Idee ein Text wird. Sechs Abende, 95 €.' },
          { key: 'd', title: 'Prüfungstraining B1', body: 'In vier Wochen fit für die Prüfung! Kleine Gruppen, samstags 10–14 Uhr, mit Modelltests und Tipps zu allen Teilen. 180 €.' },
          { key: 'e', title: 'Deutsch lernen und kochen', body: 'Wir kochen zusammen typische Gerichte und lernen dabei neue Wörter. Für Anfänger (A1/A2). Jeden zweiten Freitag, 15 € pro Abend.' },
          { key: 'f', title: 'Online-Nachhilfe für Schüler', body: 'Schlechte Noten in Deutsch? Lehramtsstudenten helfen Schülern der Klassen 5 bis 10, auch kurzfristig vor Klassenarbeiten. 18 € pro Stunde.' },
          { key: 'g', title: 'Bewerbung? Kein Problem!', body: 'Wir lesen Ihren Lebenslauf und Ihr Anschreiben, korrigieren Fehler und geben Tipps. Antwort in 48 Stunden per E-Mail. Ab 35 €.' },
          { key: 'h', title: 'Mama lernt Deutsch', body: 'Vormittagskurs für Mütter (A1–B1) im Familienzentrum. Während des Unterrichts betreuen wir Ihre Kinder von 0 bis 5 Jahren.' },
          { key: 'i', title: 'Tandempartner gesucht', body: 'Ich (27, Muttersprache Deutsch) lerne Spanisch und suche jemanden, der mit mir Spanisch spricht. Dafür helfe ich beim Deutschlernen.' },
          { key: 'j', title: 'Theater auf Deutsch', body: 'Unsere Gruppe sucht neue Mitspieler! Wir proben mittwochs und spielen im Sommer vor Publikum. Gute Deutschkenntnisse (ab B2) nötig.' },
        ],
        items: [
          { id: 'l3.1', situation: 'Carmen aus Madrid möchte ihr Deutsch verbessern und dabei mit nur einer Person üben. Sie möchte nichts bezahlen.', answer: 'i' },
          { id: 'l3.2', situation: 'Yusuf hat in fünf Wochen eine B1-Prüfung. Unter der Woche muss er arbeiten.', answer: 'd' },
          { id: 'l3.3', situation: 'Olena sucht eine Stelle und möchte, dass jemand ihre Unterlagen auf Fehler prüft.', answer: 'g' },
          { id: 'l3.4', situation: 'Priya hat eine zweijährige Tochter und möchte vormittags einen Deutschkurs besuchen.', answer: 'h' },
          { id: 'l3.5', situation: 'Marco möchte abends in einer Gruppe Deutsch sprechen. Er kann nicht immer und möchte sich nicht anmelden.', answer: 'a' },
          { id: 'l3.6', situation: 'Li möchte sich auf eine Prüfung auf dem Niveau C1 vorbereiten.', answer: 'x' },
          { id: 'l3.7', situation: 'Familie Rahimi sucht Hilfe für ihren Sohn. Er ist in der siebten Klasse und schreibt nächste Woche einen Deutschtest.', answer: 'f' },
        ],
      },
      teil4: {
        question: 'Ist die Person dafür, dass man in der Innenstadt keine Autos mehr fahren lässt?',
        items: [
          { id: 'l4.1', text: { title: 'Sabine, 44, Dresden', body: 'Ich habe ein kleines Schuhgeschäft im Zentrum. Viele meiner Kunden kommen vom Land und haben gar keine andere Möglichkeit als das Auto. Wenn sie nicht mehr in die Stadt fahren dürfen, bestellen sie eben im Internet. Dann kann ich meinen Laden bald schließen.' }, answer: false },
          { id: 'l4.2', text: { title: 'Emre, 29, Köln', body: 'Früher habe ich gedacht, dass so etwas nie funktioniert. Dann war ich in einer Stadt, die das schon macht: Kinder spielten auf der Straße, die Cafés waren voll, und die Luft war sauber. Seitdem frage ich mich, worauf wir hier eigentlich noch warten.' }, answer: true },
          { id: 'l4.3', text: { title: 'Hannelore, 71, Bremen', body: 'Alle reden vom Fahrrad. Aber wer denkt an Menschen wie mich? Ich kann nicht mehr gut laufen, und die nächste Haltestelle ist weit weg. Mein Sohn fährt mich zum Arzt, direkt bis vor die Tür. So soll es bitte auch bleiben.' }, answer: false },
          { id: 'l4.4', text: { title: 'Jan, 35, Münster', body: 'Natürlich ist es bequem, bis vor das Geschäft zu fahren. Aber ich wohne an einer Hauptstraße und kann nachts das Fenster nicht öffnen, so laut ist es. Für etwas mehr Ruhe würde ich gern ein paar Minuten zu Fuß gehen – und das kann man auch von anderen verlangen.' }, answer: true },
          { id: 'l4.5', text: { title: 'Vera, 52, Augsburg', body: 'Die Idee klingt schön, das gebe ich zu. Aber zuerst müssten Busse und Bahnen öfter fahren und billiger werden. Das verspricht man uns seit zwanzig Jahren, und nichts ist passiert. Solange das so ist, halte ich ein Verbot für falsch.' }, answer: false },
          { id: 'l4.6', text: { title: 'Tobias, 23, Hannover', body: 'Ich höre immer, dass dann die Geschäfte sterben. In unserer Fußgängerzone ist aber viel mehr los als in den Straßen mit Verkehr. Wer in Ruhe bummeln kann, kauft auch mehr. Also: Warum nicht im ganzen Zentrum?' }, answer: true },
          { id: 'l4.7', text: { title: 'Miriam, 38, Stuttgart', body: 'Mein Mann ist Handwerker und braucht sein Auto für die Arbeit. Für solche Fälle muss es Ausnahmen geben, das ist klar. Aber alle anderen können doch am Stadtrand parken und mit der Bahn fahren. Die Stadt gehört den Menschen und nicht den Autos.' }, answer: true },
        ],
      },
      teil5: {
        text: {
          title: 'Hausordnung – Studentenwohnheim am Kanal',
          body:
            'Ruhezeiten: Von 22 bis 7 Uhr sowie an Sonn- und Feiertagen ganztägig ist Musik nur in Zimmerlautstärke erlaubt. Feiern im Gemeinschaftsraum müssen Sie mindestens eine Woche vorher bei der Hausverwaltung anmelden. Sie enden spätestens um 1 Uhr.\n\nKüche: Die Küchen werden von jeweils acht Personen genutzt. Bitte spülen Sie Ihr Geschirr sofort nach dem Essen. Lebensmittel im Kühlschrank müssen mit Ihrem Namen versehen sein; Lebensmittel ohne Namen werden jeden Montag weggeworfen.\n\nGäste: Besuch darf bis zu drei Nächte bleiben. Wenn Ihr Gast länger bleiben möchte, brauchen Sie eine schriftliche Erlaubnis der Hausverwaltung.\n\nWaschmaschinen: Die Maschinen im Keller können Sie täglich zwischen 8 und 21 Uhr benutzen. Tragen Sie sich bitte vorher in die Liste an der Tür ein. Waschmünzen bekommen Sie beim Hausmeister.\n\nFahrräder: Fahrräder gehören in den Fahrradkeller und nicht in den Flur. Der Flur ist ein Fluchtweg und muss immer frei bleiben.\n\nSchäden: Melden Sie Schäden im Zimmer sofort dem Hausmeister. Wenn Sie einen Schaden selbst verursacht haben, müssen Sie die Reparatur bezahlen.',
        },
        items: [
          { id: 'l5.1', question: 'Wer im Wohnheim eine Party machen möchte, …', options: ['muss um 22 Uhr aufhören.', 'muss das rechtzeitig mitteilen.', 'darf nur am Wochenende feiern.'], answer: 1 },
          { id: 'l5.2', question: 'Lebensmittel im Kühlschrank …', options: ['darf man höchstens eine Woche lagern.', 'sind für alle acht Personen da.', 'muss man mit dem eigenen Namen kennzeichnen.'], answer: 2 },
          { id: 'l5.3', question: 'Gäste …', options: ['dürfen ohne Erlaubnis bis zu drei Nächte bleiben.', 'müssen sich beim Hausmeister anmelden.', 'dürfen nicht im Wohnheim übernachten.'], answer: 0 },
          { id: 'l5.4', question: 'Wenn man Wäsche waschen will, …', options: ['braucht man einen Schlüssel vom Hausmeister.', 'muss man sich vorher eintragen.', 'kann man das rund um die Uhr machen.'], answer: 1 },
        ],
      },
    },

    hoeren: {
      teil1: {
        groups: [
          {
            audio: [
              { s: 'f', de: 'Hallo Markus, hier ist Julia. Du, es geht um unseren Ausflug am Samstag. Im Radio haben sie gerade gesagt, dass es den ganzen Tag regnen soll. Wandern macht da ja keinen Spaß. Ich schlage vor, dass wir stattdessen ins Technikmuseum gehen, da wolltest du doch schon immer mal hin. Treffen können wir uns trotzdem um zehn am Bahnhof. Ruf mich bitte heute Abend kurz zurück, dann reserviere ich die Karten. Bis dann!' },
            ],
            items: [
              { id: 'h1.1', kind: 'tf', statement: 'Julia möchte den Ausflug auf einen anderen Tag verschieben.', answer: false },
              { id: 'h1.2', kind: 'mc', question: 'Was soll Markus tun?', options: ['Karten reservieren.', 'Julia anrufen.', 'Den Wetterbericht hören.'], answer: 1 },
            ],
          },
          {
            audio: [
              { s: 'n', de: 'Meine Damen und Herren auf Gleis sieben, leider hat der Intercity nach Hamburg heute etwa vierzig Minuten Verspätung. Grund dafür ist ein technisches Problem an einem Signal. Reisende nach Hannover nehmen bitte den Regionalexpress um vierzehn Uhr zwölf von Gleis drei. Ihre Fahrkarten gelten auch in diesem Zug. Wir bitten um Entschuldigung.' },
            ],
            items: [
              { id: 'h1.3', kind: 'tf', statement: 'Der Zug nach Hamburg fährt heute später.', answer: true },
              { id: 'h1.4', kind: 'mc', question: 'Was sollen Reisende nach Hannover machen?', options: ['Eine neue Fahrkarte kaufen.', 'Auf Gleis sieben warten.', 'Einen anderen Zug nehmen.'], answer: 2 },
            ],
          },
          {
            audio: [
              { s: 'm', de: 'Guten Tag, Sie sind verbunden mit der Zahnarztpraxis Doktor Seidel. Wegen einer Fortbildung bleibt unsere Praxis vom dritten bis zum siebten Juni geschlossen. In dringenden Fällen hilft Ihnen die Praxis Doktor Braun in der Gartenstraße. Wenn Sie einen Termin vereinbaren möchten, können Sie das jederzeit auf unserer Internetseite tun. Ab dem zehnten Juni sind wir wieder persönlich für Sie da.' },
            ],
            items: [
              { id: 'h1.5', kind: 'tf', statement: 'Doktor Seidel macht gerade Urlaub.', answer: false },
              { id: 'h1.6', kind: 'mc', question: 'Wie bekommt man in dieser Woche einen Termin bei Doktor Seidel?', options: ['Über das Internet.', 'Am Telefon.', 'In der Praxis in der Gartenstraße.'], answer: 0 },
            ],
          },
          {
            audio: [
              { s: 'f2', de: 'Und jetzt noch ein Tipp für alle, die gern draußen sind: Am Sonntag öffnet der Botanische Garten zum ersten Mal in diesem Jahr seine Türen. Um elf Uhr führt die Gärtnerin Frau Brandt durch die neue Kräuterabteilung. Der Eintritt ist an diesem Tag für alle frei, nur für die Führung zahlen Erwachsene drei Euro. Kommen Sie am besten mit dem Bus, denn der Parkplatz wird gerade umgebaut.' },
            ],
            items: [
              { id: 'h1.7', kind: 'tf', statement: 'Der Besuch des Gartens kostet am Sonntag drei Euro.', answer: false },
              { id: 'h1.8', kind: 'mc', question: 'Warum soll man mit dem Bus fahren?', options: ['Weil die Busfahrt an diesem Tag kostenlos ist.', 'Weil man dort zurzeit nicht parken kann.', 'Weil die Straße gesperrt ist.'], answer: 1 },
            ],
          },
          {
            audio: [
              { s: 'm2', de: 'Guten Tag, Frau Yilmaz, hier spricht Peter Hoffmann von der Firma Lichtblick. Vielen Dank für Ihre Bewerbung, die uns sehr gut gefallen hat. Wir möchten Sie gern persönlich kennenlernen. Passt es Ihnen am Mittwoch um halb drei? Bringen Sie bitte Ihre Zeugnisse im Original mit, die Kopien haben wir ja schon. Wenn der Termin für Sie nicht geht, schreiben Sie meiner Kollegin Frau Lenz bitte eine E-Mail. Auf Wiederhören!' },
            ],
            items: [
              { id: 'h1.9', kind: 'tf', statement: 'Frau Yilmaz ist zu einem Gespräch eingeladen.', answer: true },
              { id: 'h1.10', kind: 'mc', question: 'Was soll Frau Yilmaz mitbringen?', options: ['Kopien von ihren Zeugnissen.', 'Ihre Bewerbung.', 'Ihre Originalzeugnisse.'], answer: 2 },
            ],
          },
        ],
      },
      teil2: {
        audio: [
          { s: 'f', de: 'Herzlich willkommen in der Schokoladenfabrik Morath! Mein Name ist Katrin Sommer, und ich begleite Sie in den nächsten neunzig Minuten durch unser Haus.' },
          { s: 'f', de: 'Zuerst ein paar Worte zur Geschichte. Gegründet wurde die Firma achtzehnhundertsechsundneunzig von Wilhelm Morath. Er war eigentlich Apotheker und verkaufte Schokolade zunächst als Medizin gegen Husten. Erst als seine Tochter Elise die Leitung übernahm, wurde daraus eine richtige Schokoladenfabrik.' },
          { s: 'f', de: 'Heute arbeiten hier hundertzwanzig Menschen. Bis vor fünf Jahren haben wir vor allem Tafelschokolade hergestellt. Inzwischen verdienen wir aber das meiste Geld mit Pralinen, die wir in vierzehn Länder verkaufen.' },
          { s: 'f', de: 'Wir gehen jetzt gleich in die Produktion. Dort ist es ziemlich warm, Ihre Jacken können Sie also hier lassen. Aus hygienischen Gründen bekommen Sie von mir alle eine Haube für die Haare. Fotografieren dürfen Sie überall, aber bitte fassen Sie die Maschinen nicht an.' },
          { s: 'f', de: 'Danach kommt der schönste Teil: In unserer kleinen Werkstatt dürfen Sie selbst eine Tafel Schokolade machen und mit Nüssen, Früchten oder Gewürzen dekorieren. Die Tafel muss dann etwa eine halbe Stunde kühlen. In dieser Zeit zeige ich Ihnen einen kurzen Film über unsere Kakaobauern in Ghana.' },
          { s: 'f', de: 'Am Ende können Sie noch in unserem Laden einkaufen. Mit Ihrer Eintrittskarte bekommen Sie dort heute zehn Prozent Rabatt. Heben Sie die Karte also gut auf! So, haben Sie noch Fragen? Dann gehen wir los.' },
        ],
        items: [
          { id: 'h2.1', question: 'Der Gründer der Firma …', options: ['wollte mit Schokolade Kranken helfen.', 'hat die Firma zusammen mit seiner Tochter gegründet.', 'war vorher Bäcker.'], answer: 0 },
          { id: 'h2.2', question: 'Die Firma lebt heute vor allem …', options: ['vom Verkauf im eigenen Laden.', 'von Tafelschokolade.', 'vom Geschäft mit Pralinen.'], answer: 2 },
          { id: 'h2.3', question: 'In der Produktion müssen die Besucher …', options: ['eine warme Jacke tragen.', 'etwas auf dem Kopf tragen.', 'die Kamera ausschalten.'], answer: 1 },
          { id: 'h2.4', question: 'Während die Schokolade kühlt, …', options: ['sehen die Besucher einen Film.', 'gibt es eine Pause mit Kaffee.', 'gehen die Besucher einkaufen.'], answer: 0 },
          { id: 'h2.5', question: 'Die Besucher sollen die Eintrittskarte behalten, weil …', options: ['sie damit noch einmal kommen können.', 'sie damit im Laden weniger bezahlen.', 'man sie am Ausgang kontrolliert.'], answer: 1 },
        ],
      },
      teil3: {
        audio: [
          { s: 'f', de: 'Mensch, Daniel! Das ist ja eine Überraschung. Fährst du jetzt auch mit diesem Bus?' },
          { s: 'm', de: 'Hallo Nina! Ja, seit zwei Wochen. Wir sind umgezogen, in die Neubausiedlung am Waldrand.' },
          { s: 'f', de: 'Ach, wie schön! Ihr habt doch so lange gesucht.' },
          { s: 'm', de: 'Über ein Jahr. Am Ende hatten wir Glück: Eine Kollegin von meiner Frau ist nach Berlin gegangen, und wir konnten ihre Wohnung übernehmen. Vier Zimmer und ein kleiner Garten.' },
          { s: 'f', de: 'Da freuen sich die Kinder sicher.' },
          { s: 'm', de: 'Die Kleine schon. Der Große ist noch ein bisschen traurig, weil seine Freunde jetzt so weit weg wohnen. Aber er wollte unbedingt auf seiner alten Schule bleiben, deshalb fährt er jeden Morgen vierzig Minuten mit der Straßenbahn.' },
          { s: 'f', de: 'Das ist ganz schön weit. Und du, arbeitest du noch im Krankenhaus?' },
          { s: 'm', de: 'Ja, aber seit Januar nur noch vier Tage in der Woche. Ich verdiene zwar weniger, aber dafür habe ich endlich Zeit für meine Weiterbildung. Und wie geht es dir? Du wolltest doch ein Café aufmachen.' },
          { s: 'f', de: 'Den Plan habe ich aufgegeben. Die Mieten in der Innenstadt sind einfach verrückt. Dafür backe ich jetzt zu Hause Torten auf Bestellung, für Hochzeiten und Geburtstage. Das läuft so gut, dass ich am Wochenende kaum noch frei habe.' },
          { s: 'm', de: 'Das ist ja toll! Meine Tochter wird nächsten Monat sechs. Machst du auch Torten mit Dinosauriern?' },
          { s: 'f', de: 'Klar, das ist gerade sehr beliebt! Schreib mir einfach das Datum, dann bringe ich sie euch vorbei. Ich möchte sowieso eure neue Wohnung sehen.' },
          { s: 'm', de: 'Sehr gern! Dann bleibst du aber zum Kaffee. Oh, hier muss ich aussteigen. Ich melde mich morgen bei dir!' },
        ],
        items: [
          { id: 'h3.1', statement: 'Daniel fährt schon lange mit diesem Bus.', answer: false },
          { id: 'h3.2', statement: 'Daniels Familie hat die Wohnung über eine Kollegin seiner Frau bekommen.', answer: true },
          { id: 'h3.3', statement: 'Daniels Sohn hat die Schule gewechselt.', answer: false },
          { id: 'h3.4', statement: 'Daniel arbeitet jetzt weniger als früher.', answer: true },
          { id: 'h3.5', statement: 'Nina hat in der Innenstadt ein Café eröffnet.', answer: false },
          { id: 'h3.6', statement: 'Nina hat am Wochenende viel zu tun.', answer: true },
          { id: 'h3.7', statement: 'Daniel holt die Torte bei Nina ab.', answer: false },
        ],
      },
      teil4: {
        prompt: 'Das Thema der Sendung: „Sollen Kinder Taschengeld bekommen?“ Ordnen Sie die Aussagen zu: Wer sagt was?',
        audio: [
          { s: 'f', de: 'Guten Abend und willkommen bei „Thema des Tages“. Heute sprechen wir über Taschengeld. Im Studio begrüße ich Frau Doktor Renate Vogt, sie ist Psychologin, und Herrn Stefan Kruse, Vater von drei Kindern. Ich habe als Kind übrigens nie Taschengeld bekommen und musste immer fragen. Herr Kruse, wie ist das bei Ihnen zu Hause?' },
          { s: 'm', de: 'Bei uns bekommt jedes Kind Taschengeld, sobald es in die Schule geht. Am Anfang ist es ein Euro pro Woche. Mein ältester Sohn ist fünfzehn und bekommt dreißig Euro im Monat.' },
          { s: 'f2', de: 'Das finde ich einen guten Zeitpunkt. Wenn Kinder in der Schule rechnen lernen, verstehen sie auch, was Geld wert ist. Wichtig ist aber, dass das Geld regelmäßig kommt, immer am gleichen Tag.' },
          { s: 'f', de: 'Und dürfen die Kinder damit wirklich alles kaufen, was sie wollen? Auch jede Woche Süßigkeiten?' },
          { s: 'm', de: 'Da mische ich mich ehrlich gesagt manchmal ein. Als meine Tochter ihr ganzes Geld für Sammelkarten ausgegeben hat, habe ich ihr das verboten. Das war ein ziemlicher Streit.' },
          { s: 'f2', de: 'Das kann ich verstehen, aber ich würde es anders machen. Kinder müssen Fehler machen dürfen. Wer mit acht Jahren einmal kein Geld mehr hat, der macht mit achtzehn nicht so leicht Schulden.' },
          { s: 'f', de: 'Viele unserer Hörer schreiben, dass Kinder für ihr Geld auch etwas tun sollten, zum Beispiel im Haushalt helfen. Was halten Sie davon?' },
          { s: 'm', de: 'Bei uns gibt es Geld nur für besondere Arbeiten, zum Beispiel das Auto waschen. Den Tisch decken oder das Zimmer aufräumen, das gehört einfach dazu. Dafür bekomme ich ja auch nichts.' },
          { s: 'f2', de: 'So sehe ich das auch. Und noch etwas: Man sollte das Taschengeld nie als Strafe streichen, zum Beispiel wegen schlechter Noten. Das eine hat mit dem anderen nichts zu tun.' },
          { s: 'f', de: 'Früher lag das Geld in der Sparbüchse, heute bezahlen schon Jugendliche mit dem Handy. Ist das ein Problem?' },
          { s: 'f2', de: 'Für jüngere Kinder schon. Münzen kann man anfassen und zählen. Eine Zahl auf dem Bildschirm ist für sie nur eine Zahl.' },
          { s: 'm', de: 'Mein Sohn hat seit einem Jahr ein eigenes Konto. Ich war zuerst dagegen, aber ich muss sagen: Seitdem spart er viel mehr als vorher.' },
          { s: 'f', de: 'Das ist doch ein schönes Schlusswort. Vielen Dank Ihnen beiden! Und Sie, liebe Hörerinnen und Hörer, können uns Ihre Meinung wie immer auf unserer Internetseite schreiben.' },
        ],
        choices: [
          { key: 'a', title: 'Moderatorin' },
          { key: 'b', title: 'Frau Dr. Vogt (Psychologin)' },
          { key: 'c', title: 'Herr Kruse (Vater)' },
        ],
        items: [
          { id: 'h4.1', situation: 'Ich hatte als Kind kein eigenes Geld.', answer: 'a' },
          { id: 'h4.2', situation: 'Taschengeld soll es immer am selben Tag geben.', answer: 'b' },
          { id: 'h4.3', situation: 'Ich habe einem Kind schon einmal verboten, etwas zu kaufen.', answer: 'c' },
          { id: 'h4.4', situation: 'Kinder lernen aus ihren Fehlern beim Geldausgeben.', answer: 'b' },
          { id: 'h4.5', situation: 'Für normale Aufgaben im Haushalt gibt es kein Geld.', answer: 'c' },
          { id: 'h4.6', situation: 'Schlechte Noten sind kein Grund, weniger Taschengeld zu geben.', answer: 'b' },
          { id: 'h4.7', situation: 'Mit einem eigenen Konto geht ein Jugendlicher besser mit Geld um.', answer: 'c' },
          { id: 'h4.8', situation: 'Das Publikum kann im Internet mitdiskutieren.', answer: 'a' },
        ],
      },
    },

    schreiben: {
      teil1: {
        situation: 'Sie haben vor einer Woche eine neue Arbeitsstelle angefangen. Eine Freundin / Ein Freund möchte wissen, wie es Ihnen geht. Schreiben Sie eine E-Mail.',
        register: 'informal',
        points: [
          { de: 'Beschreiben Sie: Wie war Ihr erster Tag?', en: 'Describe your first day.', keys: ['ersten tag', 'erste tag', 'am anfang', 'am montag', 'nervös', 'aufgeregt'] },
          { de: 'Begründen Sie: Was gefällt Ihnen an der neuen Stelle besonders und warum?', en: 'Say what you especially like about the job, and why.', keys: ['gefällt', 'gefallen', 'weil', 'denn', 'toll', 'besonders'] },
          { de: 'Machen Sie einen Vorschlag für ein Treffen.', en: 'Suggest a meeting.', keys: ['treffen', 'besuch', 'wochenende', 'hast du zeit', 'wollen wir', 'sollen wir', 'könnten wir'] },
        ],
        sample:
          'Liebe Anna,\n\nvielen Dank für deine Nachricht! Seit einer Woche arbeite ich nun bei der neuen Firma. Am ersten Tag war ich sehr nervös, aber alle waren freundlich, und mein Chef hat mir das ganze Büro gezeigt. Mittags haben wir zusammen gegessen.\n\nBesonders gut gefällt mir mein Team, weil wir viel zusammen lachen und uns gegenseitig helfen. Außerdem kann ich zweimal pro Woche zu Hause arbeiten.\n\nIch möchte dir gern mehr erzählen. Wollen wir uns am Samstag im Café am Markt treffen?\n\nLiebe Grüße\n{name}',
      },
      teil2: {
        situation: 'Sie haben im Fernsehen eine Diskussion zum Thema „Online einkaufen oder im Geschäft?“ gesehen. Im Gästebuch schreibt Uwe: „Ich verstehe nicht, warum noch jemand in ein Geschäft geht. Im Internet ist alles billiger und bequemer!“ Schreiben Sie Ihre Meinung.',
        register: 'neutral',
        points: [
          { de: 'Sagen Sie Ihre Meinung zum Thema.', en: 'State your opinion.', keys: ['meiner meinung', 'ich finde', 'ich denke', 'ich glaube', 'meine meinung'] },
          { de: 'Nennen Sie Vorteile und Nachteile.', en: 'Give advantages and disadvantages.', keys: ['vorteil', 'nachteil', 'einerseits', 'andererseits', 'aber', 'allerdings'] },
          { de: 'Schreiben Sie über Ihre eigene Erfahrung.', en: 'Write about your own experience.', keys: ['ich habe', 'ich kaufe', 'ich bestelle', 'ich selbst', 'erfahrung', 'bei mir'] },
        ],
        sample:
          'Ich kann Uwe nur zum Teil zustimmen. Einerseits ist es sehr praktisch, wenn man abends auf dem Sofa einkaufen kann. Oft sind die Preise auch niedriger. Andererseits hat das Einkaufen im Internet große Nachteile: Man kann nichts anprobieren, und es entsteht viel Müll durch die Pakete. Ich selbst habe letztes Jahr Schuhe bestellt und musste sie dreimal zurückschicken. Meiner Meinung nach brauchen wir die Geschäfte in der Stadt, denn dort bekommt man eine gute Beratung. Ohne Läden wären unsere Städte außerdem ziemlich leer.',
      },
      teil3: {
        situation: 'Ihr Deutschlehrer, Herr Wagner, hat Sie zu einem Treffen mit dem ganzen Kurs eingeladen. Sie können aber nicht kommen. Schreiben Sie an Herrn Wagner.',
        register: 'formal',
        points: [
          { de: 'Bedanken Sie sich für die Einladung.', en: 'Thank him for the invitation.', keys: ['dank', 'danke', 'gefreut'] },
          { de: 'Entschuldigen Sie sich höflich.', en: 'Apologise politely.', keys: ['leider', 'tut mir leid', 'entschuldig', 'bedaure'] },
          { de: 'Berichten Sie, warum Sie nicht kommen können.', en: 'Explain why you can’t come.', keys: ['weil', 'denn', 'da ich', 'muss', 'arbeit', 'termin', 'besuch'] },
        ],
        sample:
          'Sehr geehrter Herr Wagner,\n\nvielen Dank für die Einladung zu unserem Kurstreffen. Leider kann ich am Freitag nicht kommen, weil ich an diesem Abend arbeiten muss. Das tut mir sehr leid. Ich wünsche Ihnen und der Gruppe einen schönen Abend.\n\nMit freundlichen Grüßen\n{name}',
      },
    },

    sprechen: {
      teil1: {
        task: 'Ihre Kollegin Frau Berger geht nach dreißig Jahren in Rente. Sie möchten mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner eine kleine Abschiedsfeier in der Firma planen.',
        prompts: ['Wann und wo feiern? (Tag, Uhrzeit, Raum)', 'Essen und Getränke?', 'Geschenk?', 'Wer macht was?', 'Wie bleibt es eine Überraschung?'],
        turns: [
          { partner: 'Frau Berger geht Ende des Monats in Rente. Wir sollten für sie eine Feier organisieren. Wann passt es am besten, was meinst du?', sample: 'Ich schlage vor, dass wir am letzten Freitag im Monat feiern, so gegen 15 Uhr. Dann haben alle Zeit. Was hältst du davon?' },
          { partner: 'Freitag ist gut, aber um 15 Uhr sind einige Kollegen schon weg. Sollen wir nicht lieber mittags feiern?', sample: 'Stimmt, daran habe ich nicht gedacht. Dann treffen wir uns doch um 12 Uhr im großen Besprechungsraum. Dort ist genug Platz für alle.' },
          { partner: 'Einverstanden. Und was machen wir mit dem Essen? Wir könnten etwas bestellen.', sample: 'Das wäre einfach, aber ich finde es persönlicher, wenn jeder etwas mitbringt. Ich könnte zum Beispiel einen Salat machen, und du backst einen Kuchen.' },
          { partner: 'Gut, dann backe ich einen Apfelkuchen. Hast du eine Idee für ein Geschenk?', sample: 'Frau Berger arbeitet gern im Garten. Wie wäre es mit einem Gutschein für das Gartencenter? Außerdem könnten alle Kollegen eine Karte unterschreiben.' },
          { partner: 'Tolle Idee! Aber wie schaffen wir es, dass sie vorher nichts merkt?', sample: 'Wir schreiben allen eine E-Mail, nur ihr nicht. Und am Freitag sage ich ihr, dass wir eine kurze Besprechung haben. Dann kommt sie bestimmt pünktlich!' },
        ],
      },
      teil2: {
        topic: '„Sollen Schüler im Unterricht Handys benutzen dürfen?“',
        prompts: [
          { de: 'Folie 1 – Stellen Sie Ihr Thema vor. Erklären Sie den Inhalt und die Struktur Ihrer Präsentation.', keys: ['thema', 'präsentation', 'zuerst', 'ich möchte über', 'ich spreche über'] },
          { de: 'Folie 2 – Berichten Sie von Ihrer Situation oder einem Erlebnis zum Thema.', keys: ['ich habe', 'als ich', 'meine erfahrung', 'bei mir', 'mein sohn', 'meine tochter'] },
          { de: 'Folie 3 – Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele.', keys: ['in meinem land', 'in meiner heimat', 'heimatland', 'bei uns', 'in indien'] },
          { de: 'Folie 4 – Nennen Sie Vor- und Nachteile und sagen Sie dazu Ihre Meinung.', keys: ['vorteil', 'nachteil', 'meiner meinung', 'einerseits', 'ich finde'] },
          { de: 'Folie 5 – Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörern.', keys: ['danke', 'dank', 'zum schluss', 'fragen'] },
        ],
        sample:
          'Guten Tag! Das Thema meiner Präsentation ist: „Sollen Schüler im Unterricht Handys benutzen dürfen?“ Zuerst erzähle ich von meiner eigenen Erfahrung, dann von der Situation in meinem Heimatland. Danach spreche ich über Vorteile und Nachteile und sage meine Meinung.\n\nAls ich zur Schule ging, hatte noch niemand in meiner Klasse ein Handy. Heute benutze ich im Deutschkurs jeden Tag eine App für neue Wörter. Das hilft mir sehr.\n\nIn meinem Heimatland sind Handys an den meisten Schulen verboten. Die Schüler müssen sie zu Hause lassen. Einige private Schulen arbeiten aber schon mit Tablets.\n\nEin großer Vorteil ist, dass man schnell Informationen finden kann. Ein Nachteil ist, dass viele Schüler lieber spielen oder Nachrichten schreiben. Meiner Meinung nach sollte der Lehrer entscheiden, wann man das Handy benutzen darf.\n\nDamit bin ich am Ende meiner Präsentation. Vielen Dank fürs Zuhören! Haben Sie noch Fragen?',
        followQ: 'Vielen Dank für die interessante Präsentation! Ab welchem Alter sollte ein Kind Ihrer Meinung nach ein eigenes Handy haben?',
        followA: 'Ich denke, mit zehn oder elf Jahren, wenn das Kind allein zur Schule fährt. Dann kann es in einem Notfall die Eltern anrufen.',
      },
      teil3: {
        task: 'Ihre Partnerin / Ihr Partner hat gerade das Thema „Brauchen wir jeden Tag Fleisch?“ präsentiert. Geben Sie eine Rückmeldung, stellen Sie eine Frage und antworten Sie dann auf eine Frage zu Ihrer Präsentation.',
        turns: [
          { partner: 'Damit bin ich am Ende. Ich esse also nur noch einmal pro Woche Fleisch, und es geht mir gut damit. Vielen Dank fürs Zuhören! Wie hat Ihnen meine Präsentation gefallen?', sample: 'Vielen Dank, Ihre Präsentation hat mir sehr gut gefallen. Besonders interessant fand ich, dass Sie von Ihrer eigenen Erfahrung erzählt haben.' },
          { partner: 'Das freut mich. Haben Sie noch eine Frage dazu?', sample: 'Ja, ich habe noch eine Frage: Was kochen Sie, wenn Sie Gäste haben, die gern Fleisch essen?' },
          { partner: 'Dann mache ich meistens zwei Gerichte, eins mit und eins ohne Fleisch. Jetzt habe ich auch eine Frage an Sie: Haben Sie im Unterricht schon einmal schlechte Erfahrungen mit Handys gemacht?', sample: 'Ja, in meinem Kurs hat einmal mitten in einer Prüfung ein Handy geklingelt. Das hat alle gestört. Seitdem müssen wir die Handys bei Prüfungen abgeben.' },
        ],
      },
    },
  },
}
