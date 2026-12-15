const QUESTIONS = [
  {
    "domain": "lesen_hauptaussage",
    "question": "Lesen Sie den Textausschnitt.\n\n„Seit Jahren klagen Städte über Leerstand in den Innenstädten. Nun zeigt eine Studie, dass nicht allein der Onlinehandel schuld ist: Mieten, die für kleine Läden kaum zu tragen sind, und fehlende Aufenthaltsqualität schrecken Kundschaft ebenso ab. Erst wenn beides angegangen wird, so die Autoren, kann sich der Handel erholen.“\n\nWelche Aussage gibt die Hauptaussage des Textes am besten wieder?",
    "options": {
      "A": "Der Leerstand hat mehrere Ursachen, die gemeinsam bekämpft werden müssen.",
      "B": "Kleine Läden sollten ihre Mieten selbst deutlich senken, um zu überleben.",
      "C": "Städte haben das Problem des Leerstands durch neue Konzepte weitgehend gelöst.",
      "D": "Der Onlinehandel ist die entscheidende Ursache für die leeren Innenstädte."
    },
    "answer": "A",
    "explanation": "Der Text nennt neben dem Onlinehandel auch hohe Mieten und geringe Aufenthaltsqualität und fordert, beides anzugehen. Die Behauptung, der Onlinehandel sei allein schuld, widerspricht dem ersten Satz der Studie. Dass die Städte das Problem gelöst hätten, steht nirgends; sie klagen weiterhin.",
    "id": 1
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Die Digitalisierung verspricht Effizienz, doch in vielen Behörden führt sie zunächst zu Mehrarbeit: Formulare werden eingescannt, danach aber weiterhin ausgedruckt, weil die Abläufe nicht angepasst wurden. Der Fehler liegt selten in der Technik, sondern in der Organisation, die am Gewohnten festhält.“\n\nWas ist die zentrale These des Textes?",
    "options": {
      "A": "Die eingesetzte Software ist in den meisten Behörden mangelhaft.",
      "B": "Mitarbeitende sperren sich gegen neue Software, weil sie Veränderung scheuen.",
      "C": "Behörden sollten wieder verstärkt auf Papierakten und persönliche Schalter setzen.",
      "D": "Digitale Technik bringt wenig, solange Arbeitsabläufe unverändert bleiben."
    },
    "answer": "D",
    "explanation": "Der Text führt das Scheitern auf die Organisation zurück, die Abläufe nicht anpasst, und nicht auf die Technik. Ein Verzicht auf Digitalisierung wird nicht gefordert. Von mangelhafter Software oder ablehnenden Mitarbeitenden ist keine Rede.",
    "id": 2
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "Ein Zeitungskommentar beginnt mit dem Satz: „Der neue Radweg ist gut gemeint, aber schlecht gemacht.“ Im weiteren Verlauf lobt der Autor das Ziel, mehr Menschen aufs Rad zu bringen, kritisiert dann aber die gefährlichen Kreuzungen und die fehlende Beleuchtung.\n\nWie ist der Kommentar aufgebaut?",
    "options": {
      "A": "Er vergleicht den Radweg mit Beispielen aus anderen europäischen Ländern.",
      "B": "Er schildert chronologisch die Planung des Radwegs von Anfang an.",
      "C": "Er beginnt mit einer Statistik und leitet daraus eine Handlungsempfehlung für die Stadtverwaltung ab.",
      "D": "Er stellt eine Wertung voran und begründet sie anschließend mit Zustimmung und Kritik."
    },
    "answer": "D",
    "explanation": "Der erste Satz enthält bereits das Urteil, danach folgen das Lob für das Ziel und die konkrete Kritik. Eine Statistik, eine Chronologie oder ein Ländervergleich werden nicht erwähnt.",
    "id": 3
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Wer glaubt, Mehrsprachigkeit verwirre Kinder, irrt. Neuere Untersuchungen belegen, dass Kinder, die zwei Sprachen gleichzeitig lernen, zwar anfangs etwas später sprechen, dafür aber flexibler denken und Aufgaben mit wechselnden Regeln besser lösen. Der vermeintliche Nachteil erweist sich als langfristiger Vorteil.“\n\nWelche Überschrift passt am besten zum Text?",
    "options": {
      "A": "Sprachverwirrung im Kinderzimmer: Warum zwei Sprachen Eltern überfordern",
      "B": "Neue Regeln für den Spracherwerb: Was Grundschulen jetzt umsetzen müssen",
      "C": "Kurzer Rückstand, langer Gewinn: Zweisprachigkeit stärkt das Denken",
      "D": "Spätes Sprechen als Pflicht: Warum Kinder mit zwei Sprachen warten müssen"
    },
    "answer": "C",
    "explanation": "Der Text widerlegt das Vorurteil der Verwirrung und betont den späteren kognitiven Vorteil nach einem kurzen Rückstand. Die anderen Überschriften setzen den Fokus auf Pflicht, Schule oder Überforderung, was im Text nicht vorkommt.",
    "id": 4
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "Im letzten Absatz eines Essays heißt es: „Man mag einwenden, Verzicht sei unbequem. Doch wer den Preis des Nichtstuns einmal gegen den Preis des Handelns rechnet, wird die Bequemlichkeit bald als die teurere Option erkennen.“\n\nWelche Funktion hat dieser Absatz im Essay?",
    "options": {
      "A": "Er beschreibt den Ablauf eines wissenschaftlichen Experiments.",
      "B": "Er greift einen möglichen Einwand auf und entkräftet ihn.",
      "C": "Er führt ein neues Thema ein, das später vertieft wird.",
      "D": "Er fasst die Biografie des Autors zum Schluss zusammen."
    },
    "answer": "B",
    "explanation": "Der Absatz nennt den Einwand der Unbequemlichkeit und widerlegt ihn mit einer Kostenüberlegung. Ein neues Thema, Biografisches oder ein Experiment kommen nicht vor.",
    "id": 5
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„In der Forschung zur Schlafdauer galt lange die Regel, acht Stunden seien für alle ideal. Inzwischen weiß man, dass der Bedarf individuell schwankt, abhängig von Alter, Genetik und Lebensumständen. Entscheidend sei weniger die Stundenzahl als das Gefühl, am Tag leistungsfähig zu sein.“\n\nWelche Aussage trifft laut Text zu?",
    "options": {
      "A": "Der ideale Schlafbedarf unterscheidet sich von Mensch zu Mensch.",
      "B": "Acht Stunden Schlaf sind der wissenschaftlich belegte Richtwert für Erwachsene.",
      "C": "Wer weniger als sieben Stunden schläft, ist am Tag leistungsschwächer.",
      "D": "Der Schlafbedarf hängt laut Text vom Alter ab, die Genetik bleibt unerwähnt."
    },
    "answer": "A",
    "explanation": "Der Text spricht von individuellem Bedarf, der von Alter, Genetik und Umständen abhängt. Die starre Acht-Stunden-Regel wird als überholt dargestellt. Die Genetik wird ausdrücklich als Einflussfaktor genannt.",
    "id": 6
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "Ein Abschnitt aus einem Fachaufsatz lautet: „Die Autorin untersucht, wie Gemeinden mit schrumpfender Bevölkerung ihre Infrastruktur erhalten. Sie unterscheidet drei Strategien: Rückbau, Umnutzung und Kooperation mit Nachbargemeinden. Ihr Fazit: Keine Strategie funktioniert ohne frühe Beteiligung der Einwohner.“\n\nWorum geht es in dem Aufsatz vorrangig?",
    "options": {
      "A": "Um die Kosten und die Finanzierung beim Ausbau des Straßennetzes in Gemeinden",
      "B": "Um die Ursachen der Landflucht junger Menschen in Mitteleuropa",
      "C": "Um Strategien für den Umgang mit sinkender Einwohnerzahl in Gemeinden",
      "D": "Um Erfolgsgeschichten wachsender Großstädte und ihre Planung neuer Infrastruktur"
    },
    "answer": "C",
    "explanation": "Gegenstand ist der Umgang schrumpfender Gemeinden mit ihrer Infrastruktur, belegt durch die drei genannten Strategien. Ursachen der Abwanderung, wachsende Städte oder Straßenbaukosten werden nicht behandelt.",
    "id": 7
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Das Museum zeigt in seiner neuen Ausstellung nicht die großen Namen, sondern die Handwerker, die ihre Werke nie signierten. Wer durch die Räume geht, begreift, dass Kunstgeschichte auch eine Geschichte der Anonymen ist.“\n\nWelche Aussage fasst die Rezension zusammen?",
    "options": {
      "A": "Die Ausstellung kritisiert den Kunstmarkt und die hohen Preise für berühmte Gemälde.",
      "B": "Die Ausstellung rückt ungenannte Handwerker statt berühmter Künstler in den Mittelpunkt.",
      "C": "Die Ausstellung zeigt Werke bekannter Meister, die schon zu Lebzeiten berühmt waren.",
      "D": "Die Besucher werden aufgefordert, die Signaturen der Werke selbst zu entziffern."
    },
    "answer": "B",
    "explanation": "Der Text betont ausdrücklich, dass die Handwerker, die nie signierten, gezeigt werden. Bekannte Meister, Marktkritik oder Signaturen als Aufgabe für Besucher kommen nicht vor.",
    "id": 8
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Die Verfasser des Berichts warnen: Wenn die Löhne in der Pflege nicht steigen, werden bis 2035 mehrere Hunderttausend Stellen unbesetzt bleiben. Mehr Auszubildende allein genügten nicht, weil viele Fachkräfte den Beruf nach wenigen Jahren verlassen.“\n\nWas ist die Kernaussage des Textes?",
    "options": {
      "A": "Ohne bessere Bezahlung droht ein dauerhafter Mangel an Pflegekräften.",
      "B": "Der Bericht empfiehlt vor allem mehr Ausbildungsplätze, um den Mangel zu beheben.",
      "C": "Die Zahl der Auszubildenden in der Pflege ist bereits ausreichend hoch.",
      "D": "Viele Pflegekräfte wechseln freiwillig in besser bezahlte Berufe der Industrie."
    },
    "answer": "A",
    "explanation": "Der Bericht verknüpft den künftigen Stellenmangel mit zu niedrigen Löhnen und weist darauf hin, dass mehr Auszubildende das Problem nicht lösen. Ein Wechsel in die Industrie wird nicht genannt, und mehr Ausbildungsplätze gelten gerade nicht als ausreichende Lösung.",
    "id": 9
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Viele Unternehmen setzen auf Homeoffice, weil es Bürokosten spart. Doch die Beschäftigten berichten von einem unerwarteten Problem: Die Grenze zwischen Arbeit und Freizeit verschwimmt, und wer nie ‚nach Hause kommt‘, kann auch nicht abschalten.“\n\nWelche Überschrift passt am besten?",
    "options": {
      "A": "Gespart und gewonnen? Die versteckten Kosten des Homeoffice",
      "B": "Homeoffice wird abgeschafft: Unternehmen rufen alle zurück",
      "C": "Technische Probleme im Homeoffice: Das Internet ist zu langsam",
      "D": "Bürokosten sinken: Wie Firmen mit Immobilien Gewinne machen"
    },
    "answer": "A",
    "explanation": "Der Text nennt den wirtschaftlichen Vorteil und stellt ihm die psychische Belastung durch fehlende Trennung von Arbeit und Freizeit gegenüber. Abschaffung, Immobiliengewinne oder Netzprobleme werden nicht thematisiert.",
    "id": 10
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "Ein Kommentar zur Tempolimit-Debatte endet mit den Worten: „Es wäre schön, wenn die Diskussion einmal ohne Schlagworte auskäme. Die Daten liegen auf dem Tisch; was fehlt, ist der Mut, sie zu lesen.“\n\nWelche Haltung nimmt der Autor zur Debatte ein?",
    "options": {
      "A": "Er begrüßt es, dass die Debatte so lebhaft und emotional geführt wird.",
      "B": "Er fordert, zunächst weitere Studien in Auftrag zu geben, bevor man entscheidet.",
      "C": "Er ist unsicher, welche Seite in der Debatte die besseren Argumente hat.",
      "D": "Er ist enttäuscht, dass vorhandene Daten zu wenig sachlich genutzt werden."
    },
    "answer": "D",
    "explanation": "Der Autor kritisiert Schlagworte und sagt, die Daten lägen vor, aber niemand lese sie. Daher fordert er keine neuen Studien und begrüßt auch keine Emotionalität.",
    "id": 11
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Der Roman erzählt in drei Zeitebenen: 1945, 1968 und der Gegenwart. Zunächst wirkt das Springen verwirrend, doch nach etwa hundert Seiten fügen sich die Ebenen zu einem Bild, in dem jede Generation die Schweigsamkeit der vorigen erbt.“\n\nWas ist die Hauptaussage der Buchbesprechung?",
    "options": {
      "A": "Die Handlung spielt im Wesentlichen in der Gegenwart und kommt ohne Rückblenden aus.",
      "B": "Die anfangs unübersichtliche Struktur ergibt am Ende ein stimmiges Gesamtbild.",
      "C": "Die Figuren des Romans sprechen meist über ihre Vergangenheit und ihre Schuld.",
      "D": "Der Roman ist wegen seiner drei Zeitebenen für Leser kaum verständlich und lesbar."
    },
    "answer": "B",
    "explanation": "Die Rezension räumt anfängliche Verwirrung ein, betont aber, dass sich die Ebenen später zusammenfügen. Dass die Figuren viel reden, widerspricht der Rede von ererbter Schweigsamkeit.",
    "id": 12
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Bienensterben ist nicht gleich Bienensterben. Während die Honigbiene von Imkern betreut wird und ihre Bestände stabil sind, gehen die Bestände vieler Wildbienenarten dramatisch zurück. Wer nur über Honig spricht, übersieht das eigentliche Problem.“\n\nWas will der Autor mit diesem Text vor allem erreichen?",
    "options": {
      "A": "Er kritisiert die Imker, weil ihre Betreuung der Honigbienen nicht ausreiche.",
      "B": "Er will die Imker für ihre Betreuung der Honigbienen würdigen.",
      "C": "Er will auf den Rückgang der wild lebenden Arten aufmerksam machen.",
      "D": "Er will nachweisen, dass der Bienenbestand in Wahrheit stabil bleibt."
    },
    "answer": "C",
    "explanation": "Der Autor unterscheidet zwischen stabilen Honigbienen und bedrohten Wildbienen und lenkt den Blick auf Letztere. Er leugnet das Sterben nicht und kritisiert auch die Imker nicht.",
    "id": 13
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "Ein Absatz beginnt: „Dem Fortschritt wird häufig Tempo unterstellt.“ Es folgen Beispiele langsamer, aber folgenreicher Entwicklungen, etwa die Verbreitung der Schrift, und der Absatz schließt: „Revolutionen sind meist nur die sichtbare Spitze langer Prozesse.“\n\nWie hängen Anfang und Schluss des Absatzes zusammen?",
    "options": {
      "A": "Die Eingangsbehauptung wird durch Beispiele relativiert und im Schlusssatz zugespitzt.",
      "B": "Anfang und Schluss behandeln zwei voneinander unabhängige Themen.",
      "C": "Der Anfang stellt eine Frage, die im Schluss unbeantwortet bleibt.",
      "D": "Der Schluss wiederholt wörtlich die Annahme vom Beginn, ohne die Beispiele zu berücksichtigen."
    },
    "answer": "A",
    "explanation": "Der erste Satz nennt eine verbreitete Vorstellung, die Beispiele zeigen das Gegenteil, und der Schlusssatz verdichtet dies zu einer Aussage. Eine bloße Wiederholung oder ein Themenwechsel liegt nicht vor.",
    "id": 14
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Auf dem Wohnungsmarkt stehen sich zwei Positionen gegenüber: Die einen fordern strengere Mietpreisgrenzen, die anderen mehr Neubau. Der Beitrag plädiert für eine dritte Lösung, die beides verbindet: Preisgrenzen für Bestandswohnungen, Steuererleichterungen für Neubauten.“\n\nWelche Position vertritt der Beitrag?",
    "options": {
      "A": "Er fordert, den Neubau in Städten zu begrenzen und Bestände zu schützen.",
      "B": "Er schlägt eine Kombination aus Regulierung und Bauanreizen vor.",
      "C": "Er unterstützt strengere Mietpreisgrenzen und lehnt Anreize für Neubau ab.",
      "D": "Er lehnt staatliche Eingriffe am Wohnungsmarkt ab und setzt auf den Markt."
    },
    "answer": "B",
    "explanation": "Der Text nennt eine dritte Lösung, die beide Ansätze zusammenführt. Eine einseitige Unterstützung, eine Ablehnung staatlicher Eingriffe oder ein Neubauverbot steht nicht im Text.",
    "id": 15
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Der Verfasser betont, dass die Kluft zwischen Wissenschaft und Öffentlichkeit nicht an mangelndem Interesse liege. Vielmehr fehle es an Forschenden, die bereit und in der Lage seien, ihre Ergebnisse verständlich darzustellen. Das gehöre bislang nicht zur Ausbildung.“\n\nWelche Aussage trifft den Kern des Textes?",
    "options": {
      "A": "Forschende wollen ihre Ergebnisse bewusst zurückhalten, um Konkurrenz zu vermeiden.",
      "B": "Die Verständigung scheitert vor allem an fehlender Vermittlungskompetenz der Forschenden.",
      "C": "Die Öffentlichkeit zeigt wenig Interesse an Wissenschaft und liest deshalb kaum Studien.",
      "D": "Wissenschaftliche Themen sind für ein Fachpublikum zu einfach und werden deshalb gemieden."
    },
    "answer": "B",
    "explanation": "Der Verfasser verneint ausdrücklich mangelndes Interesse und nennt stattdessen fehlende Vermittlungsfähigkeit, die nicht ausgebildet wird. Von bewusster Geheimhaltung ist nicht die Rede.",
    "id": 16
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Zwischen 2010 und 2020 ist die Zahl der Lieferdienste in deutschen Großstädten stark gestiegen. Ob das ein Gewinn für die Verbraucher ist, hängt davon ab, wen man fragt: Die Kunden schätzen die Bequemlichkeit, die Fahrer klagen über Druck und niedrige Bezahlung.“\n\nWie lässt sich der Text charakterisieren?",
    "options": {
      "A": "Er wirbt für die Dienste der Lieferplattformen und lobt ihre Zuverlässigkeit.",
      "B": "Er belegt mit Zahlen den Niedergang der Gastronomie in deutschen Großstädten.",
      "C": "Er stellt gegensätzliche Sichtweisen auf ein Phänomen nebeneinander.",
      "D": "Er fordert ein Verbot von Lieferdiensten, um Fahrer besser zu schützen."
    },
    "answer": "C",
    "explanation": "Der Text zeigt die Sicht der Kunden und die der Fahrer, ohne sich festzulegen. Werbung, ein Gastronomieniedergang oder ein Verbot kommen nicht vor.",
    "id": 17
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Jeder kennt das Gefühl, am Ende des Tages beschäftigt gewesen zu sein und doch nichts geschafft zu haben. Die Psychologin erklärt es damit, dass ständige Unterbrechungen Aufgaben zerstückeln. Ihr Rat: feste Zeitfenster, in denen Nachrichten und Anrufe warten müssen.“\n\nWelche Funktion hat der letzte Satz im Text?",
    "options": {
      "A": "Er beschreibt einen persönlichen Rückblick der Autorin auf ihren Arbeitsalltag.",
      "B": "Er widerlegt die Erklärung der Psychologin mit einem Gegenbeispiel.",
      "C": "Er gibt eine praktische Empfehlung, die sich aus der Erklärung ergibt.",
      "D": "Er verweist auf eine weitere Studie, die den Befund der Psychologin stützt."
    },
    "answer": "C",
    "explanation": "Auf die Erklärung mit den Unterbrechungen folgt ein konkreter Rat. Eine Widerlegung, ein Verweis auf andere Studien oder ein Rückblick sind nicht erkennbar.",
    "id": 18
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Die Gemeinde plant, den alten Bahnhof in ein Kulturzentrum umzuwandeln. Die Kosten liegen bei etwa vier Millionen Euro, wovon die Hälfte aus Fördermitteln kommen soll. Kritiker bemängeln, das Geld fehle an anderer Stelle, etwa bei der Sanierung der Schule.“\n\nWelche Aussage gibt den Inhalt des Textes am besten wieder?",
    "options": {
      "A": "Ein Umbauprojekt wird vorgestellt und von Einwänden zur Mittelverwendung begleitet.",
      "B": "Ein Umbauprojekt wird vorgestellt und von der Bevölkerung mehrheitlich unterstützt.",
      "C": "Ein Umbauprojekt wird vorgestellt, dessen Kosten die Fördermittel in voller Höhe decken.",
      "D": "Ein Umbauprojekt wird vorgestellt, doch die Kritik richtet sich gegen den Standort."
    },
    "answer": "A",
    "explanation": "Der Text beschreibt Plan, Kosten, Förderung und die Kritik, das Geld fehle bei der Schule. Mehrheitliche Unterstützung, eine volle Kostendeckung durch Fördermittel oder Kritik am Standort stehen nicht im Text.",
    "id": 19
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Das Wort ‚Nachhaltigkeit‘ stammt ursprünglich aus der Forstwirtschaft: Man sollte nur so viel Holz schlagen, wie nachwachsen kann. Heute wird der Begriff so vielfältig benutzt, dass er fast alles und damit nichts mehr bedeutet. Der Autor plädiert für eine präzisere Verwendung.“\n\nWas kritisiert der Autor vor allem?",
    "options": {
      "A": "Wissenschaftler verwenden das Wort im Vergleich zur Politik zu selten.",
      "B": "Die ungenaue, inflationäre Verwendung eines ursprünglich klaren Begriffs",
      "C": "Die Forstwirtschaft schlägt heute mehr Holz, als wieder nachwachsen kann.",
      "D": "Der Begriff ist zu fremd und sollte durch ein deutsches Wort ersetzt werden."
    },
    "answer": "B",
    "explanation": "Der Autor beschreibt den Ursprung als klar und die heutige Verwendung als beliebig und fordert Präzision. Er will den Begriff nicht ersetzen und kritisiert auch nicht die Forstwirtschaft.",
    "id": 20
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Die Studie befragte 2.000 Berufstätige nach ihrer Zufriedenheit. Überraschend war: Nicht das Gehalt, sondern das Gefühl, gebraucht zu werden, stand an erster Stelle. Erst auf Platz drei folgte die Bezahlung, hinter flexiblen Arbeitszeiten.“\n\nWas ist das wichtigste Ergebnis der Studie?",
    "options": {
      "A": "Das Gehalt steht für Berufstätige an erster Stelle der Zufriedenheitsfaktoren.",
      "B": "Flexible Arbeitszeiten spielen für Berufstätige eine Nebenrolle.",
      "C": "Zufriedenheit lässt sich mit Umfragen unter Berufstätigen nicht zuverlässig erfassen.",
      "D": "Für die Zufriedenheit zählt das Gefühl der Wertschätzung mehr als das Gehalt."
    },
    "answer": "D",
    "explanation": "Als wichtigster Faktor wird das Gefühl, gebraucht zu werden, genannt, die Bezahlung folgt erst auf Platz drei. Flexible Arbeitszeiten stehen sogar vor dem Gehalt.",
    "id": 21
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Wer Geschichte als bloße Abfolge von Daten lernt, verfehlt ihren Sinn. Geschichtsunterricht soll nicht Jahreszahlen abfragen, sondern die Fähigkeit schulen, Quellen zu prüfen und Zusammenhänge zu erkennen. Genau diese Kompetenz brauche eine Demokratie.“\n\nWelche Forderung steht im Mittelpunkt des Textes?",
    "options": {
      "A": "Quellen sind für den Unterricht zu schwierig und sollten Lehrbuchtexten weichen.",
      "B": "Der Geschichtsunterricht soll kritisches Denken statt Faktenwissen fördern.",
      "C": "Jahreszahlen sollen im Geschichtsunterricht künftig strenger geprüft werden.",
      "D": "Geschichte soll als eigenes Fach aus dem Lehrplan gestrichen und ersetzt werden."
    },
    "answer": "B",
    "explanation": "Der Autor wendet sich gegen das reine Auswendiglernen und fordert die Quellenprüfung und das Erkennen von Zusammenhängen. Eine Streichung des Faches oder die Ablehnung von Quellen wird nicht gefordert.",
    "id": 22
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "In einem Interviewauszug sagt eine Architektin: „Ein Gebäude ist erst dann gelungen, wenn man vergisst, dass man darin ist. Gute Räume drängen sich nicht auf; sie tragen das Leben, das in ihnen stattfindet.“\n\nWelche Auffassung vertritt die Architektin?",
    "options": {
      "A": "Gebäude gelten als gelungen, wenn die Nutzer sie bewusst wahrnehmen und bewundern.",
      "B": "Ein Gebäude soll vor allem durch auffällige Formen beeindrucken und Aufmerksamkeit erregen.",
      "C": "Gute Räume sollen das Leben der Nutzer lenken und deren Alltag bestimmen.",
      "D": "Gelungene Architektur tritt im Alltag zurück und unterstützt das Leben der Nutzer."
    },
    "answer": "D",
    "explanation": "Sie sagt, gute Räume drängen sich nicht auf und tragen das Leben darin, also unterstützen sie die Nutzer unauffällig. Auffällige Formen, bewusste Bewunderung und eine Lenkung des Alltags widersprechen dem.",
    "id": 23
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Als die ersten Bankautomaten aufgestellt wurden, prophezeiten Skeptiker das Ende der Bankfiliale. Heute, Jahrzehnte später, gibt es sie noch immer, wenn auch in verringerter Zahl und mit veränderten Aufgaben. Der Wandel verlief langsamer und leiser, als es die Prognosen vermuten ließen.“\n\nWelche Aussage passt zum Text?",
    "options": {
      "A": "Die Prognosen der Skeptiker haben sich im Wesentlichen als zutreffend erwiesen.",
      "B": "Es gibt heute sogar mehr Filialen als vor der Einführung der ersten Automaten.",
      "C": "Technische Neuerungen verändern Branchen oft weniger radikal als vorhergesagt.",
      "D": "Bankfilialen sind durch die Automaten innerhalb weniger Jahre weitgehend verschwunden."
    },
    "answer": "C",
    "explanation": "Die Filialen existieren noch, nur verändert und in geringerer Zahl, der Wandel war leiser als prophezeit. Ein rasches Verschwinden oder eine höhere Zahl an Filialen widerspricht dem Text.",
    "id": 24
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Von Ökonomen wird häufig behauptet, Märkte regelten sich selbst. Die Autorin hält dagegen, dass jeder Markt auf Regeln beruht, die jemand gesetzt hat: Eigentumsrechte, Verträge, Haftung. Der freie Markt ohne Staat sei daher eine Fiktion.“\n\nWelche Aussage entspricht der These der Autorin?",
    "options": {
      "A": "Ökonomen haben mit ihrer Behauptung über selbstregulierende Märkte recht.",
      "B": "Der Staat sollte seine Eingriffe in die Wirtschaft deutlich verringern.",
      "C": "Märkte funktionieren nur auf der Grundlage staatlich gesetzter Regeln.",
      "D": "Verträge und Eigentumsrechte behindern den Markt und gehören abgeschafft."
    },
    "answer": "C",
    "explanation": "Die Autorin nennt Eigentumsrechte, Verträge und Haftung als notwendige Regeln und bezeichnet den Markt ohne Staat als Fiktion. Ein Rückzug des Staates oder schädliche Verträge sind nicht gemeint.",
    "id": 25
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Der Artikel beginnt mit einer Szene am Frankfurter Flughafen, in der ein Reisender stundenlang auf sein Gepäck wartet. Von dort aus entwickelt der Autor eine Analyse der Logistikketten im Luftverkehr und zeigt, wie einzelne Verzögerungen sich aufschaukeln.“\n\nWelche Funktion hat die Anfangsszene?",
    "options": {
      "A": "Sie belegt, dass der Flughafen Frankfurt besonders schlecht organisiert ist.",
      "B": "Sie erzählt die Lebensgeschichte des Reisenden und ordnet sie historisch ein.",
      "C": "Sie ersetzt die spätere Analyse der Logistikketten durch ein Einzelbeispiel.",
      "D": "Sie dient als anschauliches Beispiel für das später analysierte Problem."
    },
    "answer": "D",
    "explanation": "Die Szene führt in das Thema ein, von dem aus die Analyse entwickelt wird. Sie ersetzt die Analyse nicht und behauptet keine besondere Schwäche eines Flughafens.",
    "id": 26
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Wenn Unternehmen von Diversität sprechen, meinen sie oft Quoten. Die Forscherin argumentiert, dass es um mehr geht: Unterschiedliche Erfahrungen verbessern Entscheidungen, aber nur, wenn abweichende Meinungen auch gehört werden.“\n\nWas ist die Kernaussage?",
    "options": {
      "A": "Quoten sind das einzige Mittel, das nachweislich für mehr Vielfalt im Unternehmen sorgt.",
      "B": "Vielfalt nützt erst dann, wenn unterschiedliche Sichtweisen tatsächlich Gehör finden.",
      "C": "Diversität verbessert Entscheidungen, sobald ein Unternehmen eine feste Quote einführt.",
      "D": "Diversität ist für Unternehmen vor allem eine Frage des öffentlichen Ansehens."
    },
    "answer": "B",
    "explanation": "Die Forscherin geht über Quoten hinaus und knüpft den Nutzen an das Hören abweichender Meinungen. Quoten als einziges Mittel, Quoten als Garantie für bessere Entscheidungen oder Diversität als Imagefrage widerspricht dem Text.",
    "id": 27
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Die Zahl der Haushalte, die komplett auf Bargeld verzichten, bleibt in Deutschland gering. Während in Skandinavien Münzen nahezu verschwunden sind, hängen viele Deutsche am Bargeld, aus Gewohnheit, aber auch aus Misstrauen gegenüber digitalen Zahlungswegen.“\n\nWelche Aussage gibt den Inhalt des Textes wieder?",
    "options": {
      "A": "Die meisten deutschen Haushalte zahlen inzwischen überwiegend digital.",
      "B": "Skandinavien führt derzeit das Bargeld wieder ein, weil Münzen fehlen.",
      "C": "Misstrauen gegenüber Bargeld prägt in Deutschland das Zahlungsverhalten.",
      "D": "In Deutschland ist die Bargeldnutzung stärker verbreitet als in Skandinavien."
    },
    "answer": "D",
    "explanation": "Der Text kontrastiert Deutschland mit Skandinavien, wo Münzen fast verschwunden sind. Das Misstrauen richtet sich in Deutschland gegen digitale, nicht gegen Bargeldzahlung.",
    "id": 28
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Der Verfasser des Leitartikels warnt vor Alarmismus. Zwar sei die Lage ernst, doch Panik führe selten zu klugen Entscheidungen. Er verlangt eine nüchterne Bestandsaufnahme, bevor politische Maßnahmen beschlossen werden.“\n\nWie lässt sich die Haltung des Verfassers beschreiben?",
    "options": {
      "A": "Zurückhaltend: Er hält die Lage für ernst, will aber gar nichts unternehmen.",
      "B": "Sachlich besonnen: Er hält die Lage für ernst, will aber keine Panikreaktion.",
      "C": "Beschwichtigend: Er hält die Lage für weniger ernst, als viele behaupten.",
      "D": "Alarmistisch: Er hält die Lage für ernst und verlangt sofortige Notmaßnahmen."
    },
    "answer": "B",
    "explanation": "Der Verfasser erkennt den Ernst an, warnt aber vor Panik und fordert Nüchternheit. Untätigkeit, Beschwichtigung oder Alarmismus lassen sich im Text nicht finden.",
    "id": 29
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Die Studierenden der Informatik werden in Deutschland immer jünger, die der Philosophie immer älter. Das liegt, so die Autorin, nicht an unterschiedlicher Begabung, sondern daran, dass das Studium der Geisteswissenschaften häufig als zweiter Bildungsweg gewählt wird.“\n\nWie erklärt die Autorin den Altersunterschied?",
    "options": {
      "A": "Informatik lässt sich erst in höherem Alter wirklich gut lernen.",
      "B": "Geisteswissenschaften werden öfter später im Leben aufgenommen.",
      "C": "Philosophie gilt als leichteres Fach und ist daher bei Älteren beliebt.",
      "D": "Informatiker sind für ihr Fach meist begabter als Philosophen."
    },
    "answer": "B",
    "explanation": "Die Autorin erklärt den Unterschied ausdrücklich nicht mit Begabung, sondern mit dem zweiten Bildungsweg bei den Geisteswissenschaften. Leichtigkeit oder späteres Lernen von Informatik werden nicht behauptet.",
    "id": 30
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Dass Lesen die Fantasie anregt, ist ein Gemeinplatz. Weniger bekannt ist, dass es auch Empathie fördert: Wer sich in Romanfiguren hineinversetzt, übt, die Perspektive anderer zu übernehmen. Der Effekt sei messbar, aber klein, räumt der Autor ein.“\n\nWie geht der Autor mit seiner Behauptung um?",
    "options": {
      "A": "Er verzichtet auf eine Begründung und stellt die Behauptung als bekannt hin.",
      "B": "Er übertreibt den Effekt bewusst, um das Lesen als Freizeitbeschäftigung zu bewerben.",
      "C": "Er bestreitet, dass Lesen die Fantasie anregt, und sieht darin einen Mythos.",
      "D": "Er stützt sie auf eine Untersuchung und schränkt ihre Bedeutung ehrlich ein."
    },
    "answer": "D",
    "explanation": "Der Autor nennt den Effekt messbar, aber klein, und gibt damit eine Einschränkung zu. Er übertreibt nicht, bestreitet die Fantasie nicht und begründet seine These durchaus.",
    "id": 31
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Immer mehr Menschen kaufen gebrauchte Kleidung, weil sie Ressourcen schonen wollen. Allerdings, so ein Marktforscher, kaufen viele zusätzlich zu ihrem bisherigen Konsum, statt ihn zu ersetzen. Der ökologische Nutzen falle daher geringer aus als erhofft.“\n\nWelche Aussage gibt die Pointe des Textes wieder?",
    "options": {
      "A": "Gebrauchtkauf hilft der Umwelt weniger, wenn er nur zusätzlichen Konsum bedeutet.",
      "B": "Ressourcenschonung spielt für die meisten Käufer beim Gebrauchtkauf keine Rolle.",
      "C": "Der Markt für Secondhandmode bricht derzeit ein, weil die Nachfrage sinkt.",
      "D": "Gebrauchte Kleidung ist für die Umwelt schädlicher als neu produzierte Ware."
    },
    "answer": "A",
    "explanation": "Der Marktforscher sagt, dass der Kauf oft zusätzlich erfolgt und so der Nutzen sinkt. Von Schädlichkeit oder einem Marktzusammenbruch ist nicht die Rede, und die Käufer nennen Ressourcenschonung als Motiv.",
    "id": 32
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "Ein Absatz lautet: „Erstens verringert ein Lärmschutzwall den Straßenlärm um bis zu zehn Dezibel. Zweitens bindet er Feinstaub. Drittens, und das wird oft vergessen, gibt er Vögeln und Insekten Lebensraum.“\n\nWie ist der Absatz aufgebaut?",
    "options": {
      "A": "Er stellt zwei Meinungen gegenüber und urteilt nicht.",
      "B": "Er zählt Vorteile auf und hebt den letzten besonders hervor.",
      "C": "Er erzählt in zeitlicher Reihenfolge die Entstehung des Walls.",
      "D": "Er beginnt mit einem Einwand und widerlegt ihn danach."
    },
    "answer": "B",
    "explanation": "Der Absatz ordnet drei Vorteile mit Ziffernwörtern an und betont den dritten durch den Zusatz, er werde oft vergessen. Eine Gegenüberstellung, eine Chronologie oder ein Einwand kommen nicht vor.",
    "id": 33
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Die Gewerkschaft fordert eine Vier-Tage-Woche bei vollem Lohn. Die Arbeitgeber halten das für unfinanzierbar. Ein Pilotprojekt in mehreren Betrieben deutet an, dass die Produktivität kaum sinkt; ob sich das verallgemeinern lässt, bleibt aber offen.“\n\nWas ist laut Text der aktuelle Stand?",
    "options": {
      "A": "Die Vier-Tage-Woche ist inzwischen in allen Betrieben verpflichtend eingeführt worden.",
      "B": "Das Pilotprojekt hat die Forderung eindeutig widerlegt.",
      "C": "Erste Ergebnisse sprechen für die Idee, sind aber noch nicht verallgemeinerbar.",
      "D": "Die Arbeitgeber haben der Forderung bereits zugestimmt."
    },
    "answer": "C",
    "explanation": "Das Pilotprojekt deutet auf geringe Produktivitätsverluste hin, doch der Text sagt, die Übertragbarkeit sei offen. Pflicht, Widerlegung oder Zustimmung der Arbeitgeber stehen nicht im Text.",
    "id": 34
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Seine Ausführungen sind hochgelehrt, aber so verschachtelt, dass man als Leser mehrfach neu ansetzen muss. Wer sich durchbeißt, wird mit originellen Gedanken belohnt, wer nicht, legt das Buch bald beiseite.“\n\nWelches Urteil fällt der Rezensent?",
    "options": {
      "A": "Leicht lesbar, aber inhaltlich eher dürftig und wenig neu",
      "B": "Humorvoll geschrieben und für Anfänger gut geeignet",
      "C": "Unverständlich geschrieben und ohne Originalität",
      "D": "Inhaltlich wertvoll, aber sprachlich anstrengend"
    },
    "answer": "D",
    "explanation": "Der Rezensent lobt die originellen Gedanken und kritisiert die verschachtelte Darstellung. Die übrigen Urteile widersprechen entweder dem Lob oder der Kritik.",
    "id": 35
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Viele Stadtplaner setzen heute auf die ‚Stadt der kurzen Wege‘: Wohnen, Arbeiten und Einkaufen sollen im Umkreis weniger Minuten erreichbar sein. Das spart Verkehr, stellt aber Städte vor die Herausforderung, bezahlbaren Wohnraum in zentralen Lagen zu schaffen.“\n\nWelche Aussage fasst den Text zusammen?",
    "options": {
      "A": "Das Konzept ist gescheitert und wird von den Stadtplanern inzwischen weitgehend wieder aufgegeben.",
      "B": "Kurze Wege erhöhen den Autoverkehr in den Städten.",
      "C": "Ein beliebtes Planungsideal bringt Vorteile, aber auch eine neue Schwierigkeit mit sich.",
      "D": "Planer lehnen zentrale Lagen für Wohnungen ab."
    },
    "answer": "C",
    "explanation": "Der Text nennt als Vorteil weniger Verkehr und als Problem die Schaffung bezahlbaren Wohnraums. Ein Scheitern, mehr Autoverkehr oder Ablehnung zentraler Lagen sind nicht belegt.",
    "id": 36
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Ein Philosoph hat einmal gesagt, Neugier sei der Anfang aller Erkenntnis. Der Autor widerspricht: Am Anfang stehe nicht die Neugier, sondern das Staunen darüber, dass etwas überhaupt so ist, wie es ist. Neugier sei bereits die Antwort auf dieses Staunen.“\n\nWas behauptet der Autor?",
    "options": {
      "A": "Dem Staunen kommt zeitlich und gedanklich Vorrang vor der Neugier zu.",
      "B": "Der Philosoph hat mit seiner Aussage über den Anfang der Erkenntnis recht.",
      "C": "Erkenntnis ist auch dann möglich, wenn Neugier und Staunen fehlen.",
      "D": "Neugier und Staunen bezeichnen im Text im Kern dieselbe Haltung."
    },
    "answer": "A",
    "explanation": "Der Autor kehrt die Reihenfolge um: Das Staunen komme zuerst, die Neugier sei die Reaktion darauf. Gleichsetzung und völlige Zustimmung zum Philosophen schließt der Text aus.",
    "id": 37
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Das Unternehmen kündigte an, bis 2030 klimaneutral zu sein. Bei genauerem Hinsehen stellt sich heraus, dass die Zusage vor allem auf Kompensationszahlungen beruht, während der eigene Ausstoß kaum sinkt. Kritiker sprechen von Etikettenschwindel.“\n\nWelche Haltung nimmt der Text zur Ankündigung ein?",
    "options": {
      "A": "Er zweifelt an ihrer Glaubwürdigkeit.",
      "B": "Er hält sie für technisch nicht umsetzbar.",
      "C": "Er lobt sie als mutigen ersten Schritt.",
      "D": "Er hält sie für zu zurückhaltend formuliert."
    },
    "answer": "A",
    "explanation": "Der Text deckt auf, dass die Zusage auf Kompensation beruht, und zitiert den Vorwurf des Etikettenschwindels. Eine Beurteilung als technisch undurchführbar, mutig oder zu zurückhaltend wird nicht ausgesprochen.",
    "id": 38
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Während die Mehrheit der Bevölkerung strengere Regeln für soziale Netzwerke befürwortet, sind sich die Experten uneins: Manche halten Gesetze für notwendig, andere befürchten Eingriffe in die Meinungsfreiheit. Der Beitrag fordert eine breitere Debatte, bevor entschieden wird.“\n\nWas ist die Position des Beitrags?",
    "options": {
      "A": "Er hält eine Regulierung sozialer Netzwerke für verfassungsrechtlich bedenklich.",
      "B": "Er verlangt eine ausführliche Diskussion, bevor Regeln erlassen werden.",
      "C": "Er verteidigt die Meinung der Bevölkerungsmehrheit gegen die Experten.",
      "D": "Er verlangt strenge Gesetze gegen soziale Netzwerke noch in diesem Jahr."
    },
    "answer": "B",
    "explanation": "Der Beitrag nennt die Uneinigkeit der Experten und fordert Debatte vor der Entscheidung. Er legt sich weder auf Gesetze noch auf deren Ablehnung fest.",
    "id": 39
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Im ersten Teil des Buches beschreibt der Autor seine Kindheit auf dem Land, im zweiten Teil seine Jahre als Journalist in Südamerika. Der dritte Teil schließlich reflektiert, wie beide Lebensabschnitte seine Sicht auf Heimat prägten.“\n\nWas gilt für die Struktur des Buches?",
    "options": {
      "A": "Es folgt dem Lebenslauf und schließt mit einer deutenden Rückschau.",
      "B": "Es besteht aus drei voneinander getrennten Erzählungen mit eigenen Figuren.",
      "C": "Es beginnt mit einer Rückschau auf das Alter und endet mit der Kindheit.",
      "D": "Es enthält Reflexionen über Heimat, aber keine Berichte über Erlebnisse."
    },
    "answer": "A",
    "explanation": "Die Teile folgen der Lebenszeit, und der dritte deutet die beiden ersten. Eine umgekehrte Reihenfolge, Unabhängigkeit oder reine Reflexion widerspricht der Beschreibung.",
    "id": 40
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Der Begriff ‚Heimat‘ ist politisch aufgeladen. Dennoch zeigt die Umfrage, dass die meisten Befragten ihn nicht mit Nation, sondern mit Menschen verbinden: mit Familie, Freunden und vertrauten Gerüchen.“\n\nWelche Aussage fasst das Ergebnis der Umfrage?",
    "options": {
      "A": "Heimat ist für die meisten der Nationalstaat.",
      "B": "Der Begriff wird von den Befragten fast ausnahmslos abgelehnt.",
      "C": "Heimat hängt für die Befragten vom Einkommen ab.",
      "D": "Heimat bedeutet für die meisten vor allem persönliche Bindungen."
    },
    "answer": "D",
    "explanation": "Die Umfrage zeigt Verbindungen mit Familie, Freunden und Vertrautem, nicht mit der Nation. Eine Ablehnung des Begriffs oder ein Einfluss des Einkommens werden nicht genannt.",
    "id": 41
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Es wäre ein Irrtum, aus dem Erfolg einzelner Gründer zu schließen, jeder könne ein Unternehmen aufbauen. Erfolgsgeschichten werden erzählt, die vielen Gescheiterten nicht. Wer nur die Gewinner betrachtet, überschätzt die Chancen.“\n\nWelche Denkweise warnt der Autor?",
    "options": {
      "A": "Aus Misserfolgen zu lernen und sie später sorgfältig im eigenen Betrieb auszuwerten",
      "B": "Erfolgreiche Gründer nicht zu bewundern",
      "C": "Aus bekannten Erfolgen vorschnell auf allgemeine Erfolgschancen zu schließen",
      "D": "Unternehmensgründung für zu riskant zu halten"
    },
    "answer": "C",
    "explanation": "Der Autor beschreibt einen Verzerrungseffekt: Nur Gewinner werden sichtbar, die Chancen werden überschätzt. Er rät nicht davon ab, aus Misserfolgen zu lernen, und verlangt keine Geringschätzung der Gründer.",
    "id": 42
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„In ländlichen Regionen fehlen vielerorts Hausärzte. Als Lösung wird diskutiert, Medizinstudierende durch Stipendien an eine spätere Niederlassung auf dem Land zu binden. Kritiker bemängeln, dass dies die Ursachen nicht behebe: schlechte Verkehrsanbindung und fehlende Arbeitsplätze für Partner.“\n\nWelche Aussage trifft zu?",
    "options": {
      "A": "Die Stipendien gelten den Kritikern als zu hoch dotiert und deshalb zu teuer.",
      "B": "Hausärzte lassen sich laut Text vor allem wegen des Gehalts nicht auf dem Land nieder.",
      "C": "Die Kritiker verlangen zunächst eine bessere Bezahlung der Hausärzte auf dem Land.",
      "D": "Der vorgeschlagene Ansatz wird kritisiert, weil er die tieferen Ursachen auslässt."
    },
    "answer": "D",
    "explanation": "Die Kritiker sagen, die Stipendien behöben nicht die Ursachen wie schlechte Verkehrsanbindung. Weder das Gehalt noch die Kosten der Stipendien werden als Kritikpunkt genannt.",
    "id": 43
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Die Redaktion bat Leser um Beiträge zum Thema ‚Mein schönstes Fehlerlebnis‘. Eingegangen sind Geschichten über verpasste Züge, falsch gebuchte Hotels und ein Klavier, das nie ankam. Auffällig: Fast alle Einsender erzählen die Panne rückblickend mit Humor.“\n\nWas ist die zentrale Beobachtung?",
    "options": {
      "A": "Die Einsender sind mit der Themenwahl der Redaktion unzufrieden.",
      "B": "Reisepannen kommen heute häufiger vor als früher.",
      "C": "Die Redaktion hat deutlich zu wenige Einsendungen erhalten.",
      "D": "Missgeschicke werden im Rückblick meist heiter erzählt."
    },
    "answer": "D",
    "explanation": "Die Beobachtung im letzten Satz lautet, dass die Pannen rückblickend mit Humor erzählt werden. Eine Mengenangabe, eine Zunahme von Pannen oder Unzufriedenheit werden nicht genannt.",
    "id": 44
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Dass Städte wärmer sind als ihr Umland, ist lange bekannt. Neu ist die Erkenntnis, dass schon wenige Bäume pro Straße die Temperatur messbar senken. Die Forscher empfehlen daher, nicht nur große Parks zu planen, sondern auch kleine Grünflächen in dichten Vierteln.“\n\nWas empfehlen die Forscher?",
    "options": {
      "A": "Kleine Grünflächen durch wenige große Parks am Stadtrand zu ersetzen",
      "B": "Auch kleine Grünflächen in dicht bebauten Vierteln anzulegen",
      "C": "Auf Bäume in dichten Straßen zugunsten der Fahrbahnen zu verzichten",
      "D": "Die Temperatur im Umland der Städte gezielt zu erhöhen"
    },
    "answer": "B",
    "explanation": "Die Forscher raten nicht nur zu großen Parks, sondern auch zu kleinen Grünflächen, weil schon wenige Bäume wirken. Ein Verzicht auf Bäume widerspricht dem Befund.",
    "id": 45
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Die Autorin schildert zunächst die gängige Meinung, Kinder lernten am besten durch Wiederholung. Dann führt sie Experimente an, in denen Kinder, die Aufgaben variierten, bessere Ergebnisse erzielten. Zuletzt zieht sie daraus Konsequenzen für den Unterricht.“\n\nWelche Gliederung hat der Text?",
    "options": {
      "A": "Definition, Beispiel, Wiederholung",
      "B": "Anekdote, Zitat, Zusammenfassung",
      "C": "Gängige Meinung, Gegenbefund, Folgerung",
      "D": "Problem, Ursache, Prognose ohne Schlussfolgerung"
    },
    "answer": "C",
    "explanation": "Der Text stellt erst die verbreitete Ansicht vor, belegt dann das Gegenteil durch Experimente und folgert daraus für die Praxis. Die anderen Gliederungen passen nicht zu diesem Ablauf.",
    "id": 46
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Der Verkehrsminister räumte ein, dass der Termin für die Eröffnung der Strecke nicht zu halten sei. Er versicherte jedoch, dass die Bauqualität wichtiger sei als Schnelligkeit. Opposition und Verbände sprachen von einem weiteren Beispiel für schlechtes Projektmanagement.“\n\nWelche Aussage fasst den Text am besten zusammen?",
    "options": {
      "A": "Die Strecke wurde pünktlich eröffnet.",
      "B": "Die Eröffnung verzögert sich, was der Minister rechtfertigt und andere kritisieren.",
      "C": "Die Opposition lobt das Projektmanagement ausdrücklich und verteidigt den Minister im Parlament.",
      "D": "Der Minister tritt wegen der Verzögerung zurück."
    },
    "answer": "B",
    "explanation": "Der Minister gibt die Verzögerung zu und verteidigt sie mit der Bauqualität, die Opposition kritisiert. Pünktliche Eröffnung, Rücktritt oder Lob kommen nicht vor.",
    "id": 47
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Die Quantenphysik gilt als unanschaulich, weil sie Vorgänge beschreibt, die sich unserem Alltagsverstand entziehen. Der Physiker argumentiert, dass dies kein Mangel der Theorie sei, sondern unserer Intuition, die in einer Welt der mittleren Größen entstand.“\n\nWelche Aussage entspricht seiner Argumentation?",
    "options": {
      "A": "Die Unanschaulichkeit liegt an den Grenzen unserer Vorstellungskraft, nicht an der Theorie.",
      "B": "Unsere Intuition ist ein zuverlässiger Maßstab dafür, was in der Physik möglich ist.",
      "C": "Der Alltagsverstand reicht aus, um die Quantenphysik zu verstehen, wenn man sich Mühe gibt.",
      "D": "Die Unanschaulichkeit entsteht, weil die Theorie noch unvollständig formuliert ist."
    },
    "answer": "A",
    "explanation": "Er führt die Unanschaulichkeit auf unsere Intuition zurück, die an mittlere Größen angepasst ist. Eine unvollständige Theorie oder ein zuverlässiger Alltagsverstand wird nicht behauptet.",
    "id": 48
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Es ist erstaunlich, wie wenig Aufmerksamkeit der Dauerlärm in Großstädten erhält, obwohl er nachweislich das Herz-Kreislauf-System belastet. Verglichen mit Luftverschmutzung führt das Thema ein Schattendasein, vermutlich, weil Lärm sich nicht fotografieren lässt.“\n\nWas kritisiert der Autor?",
    "options": {
      "A": "Die geringe öffentliche Beachtung eines gesundheitsschädlichen Problems",
      "B": "Die Arbeit der Fotografen, die Lärm als Thema nicht abbilden",
      "C": "Die mangelhafte Versorgung durch die Herz-Kreislauf-Medizin in Großstädten",
      "D": "Die überzogene öffentliche Beachtung der Luftverschmutzung in Großstädten"
    },
    "answer": "A",
    "explanation": "Der Autor wundert sich über die geringe Aufmerksamkeit für Lärm trotz nachgewiesener Gesundheitsfolgen. Er kritisiert weder Fotografen noch die Medizin und sagt nicht, Luftverschmutzung werde zu stark beachtet.",
    "id": 49
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Die Redakteurin erinnert in ihrem Beitrag an die Zeit, als es noch Telefonzellen gab: das Warten in der Schlange, das Kleingeld, die flüchtigen Gespräche. Sie vermisst das nicht aus Nostalgie, sondern weil dadurch Kommunikation bewusster war.“\n\nWas ist die Pointe des Textes?",
    "options": {
      "A": "Die Autorin vermisst die Telefonzellen aus reiner Nostalgie.",
      "B": "Die Telefonzelle sollte als Denkmal der Stadtgeschichte erhalten bleiben.",
      "C": "Früher war das Telefonieren günstiger und deshalb häufiger.",
      "D": "Frühere Umstände haben das Kommunizieren bewusster gemacht."
    },
    "answer": "D",
    "explanation": "Die Autorin betont, dass sie nicht aus Nostalgie vermisst, sondern wegen der bewussteren Kommunikation. Nostalgie, Kostenargumente oder eine Forderung nach Denkmalschutz kommen nicht vor.",
    "id": 50
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Die Erfindung des Buchdrucks wird oft als plötzlicher Bruch beschrieben. Tatsächlich, so die Historikerin, verbreitete sich die Technik nur zögerlich, und handschriftliche Bücher blieben noch Jahrzehnte in Gebrauch. Ihr Schluss: Medienwandel verläuft schleichend und nicht abrupt.“\n\nWelche Aussage gibt die Position der Historikerin wieder?",
    "options": {
      "A": "Neue Medien lösen alte meist allmählich ab.",
      "B": "Neue Medien lösen alte meist binnen Jahren ab.",
      "C": "Handschriftliche Bücher verloren rasch an Wert.",
      "D": "Der Buchdruck wurde sofort überall begrüßt."
    },
    "answer": "A",
    "explanation": "Die Historikerin betont die zögerliche Verbreitung und das Fortbestehen handschriftlicher Bücher. Plötzliche Durchsetzung und sofortige Wertlosigkeit widersprechen dem.",
    "id": 51
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Sport im Schulunterricht gilt manchen als überflüssig. Der Artikel hält dagegen: Bewegung verbessert nicht nur die Fitness, sondern auch Konzentration und Stimmung. Wer Sportstunden kürzt, spare am falschen Ende.“\n\nWie ist der Text einzuordnen?",
    "options": {
      "A": "Er ist ein Plädoyer für den Erhalt des Schulsports.",
      "B": "Er ist eine neutrale Zusammenfassung von Lehrplänen.",
      "C": "Er ist eine Anleitung für Trainingsprogramme.",
      "D": "Er ist ein Bericht über Sportunfälle in Schulen."
    },
    "answer": "A",
    "explanation": "Der Artikel widerspricht der Ansicht, Schulsport sei überflüssig, und warnt vor Kürzungen, ist also ein Plädoyer. Unfälle, Trainingspläne oder Lehrpläne werden nicht behandelt.",
    "id": 52
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Das Besondere an der Erzählung ist ihr Erzähler: Er weiß weniger als der Leser. Während der Erzähler die Anzeichen für das Scheitern der Ehe übersieht, erkennt man als Leser sie längst. Daraus bezieht der Text seine leise Komik und seine Tragik.“\n\nWas ist das zentrale Stilmittel der Erzählung?",
    "options": {
      "A": "Ein allwissender Erzähler, der den Ausgang der Ehe früh vorwegnimmt",
      "B": "Ein Erzähler, der sich mehrfach direkt an den Leser wendet",
      "C": "Ein Erzähler, dessen Wissen hinter dem des Lesers zurückbleibt",
      "D": "Ein Wechsel zwischen mehreren Erzählern mit unterschiedlichem Wissen"
    },
    "answer": "C",
    "explanation": "Das Stilmittel besteht darin, dass der Erzähler weniger weiß als der Leser, wodurch Komik und Tragik entstehen. Ein allwissender oder wechselnder Erzähler wird nicht beschrieben.",
    "id": 53
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Über Jahre hinweg ist der Anteil der Fachhochschulabsolventen in der Wirtschaft gestiegen. Dennoch bleibt in vielen Konzernen die Promotion Voraussetzung für Führungspositionen. Der Autor sieht darin eine Schieflage: Praxisnähe werde gelobt, aber nicht belohnt.“\n\nWelche Kritik äußert der Autor?",
    "options": {
      "A": "Fachhochschulabsolventen verdienen in Konzernen weniger als Promovierte.",
      "B": "Die Zahl der Promovierten in der Wirtschaft ist in den letzten Jahren deutlich gestiegen.",
      "C": "Praxisnahe Abschlüsse werden bei Aufstiegschancen noch zu wenig gewürdigt.",
      "D": "Konzerne bevorzugen Fachhochschulabsolventen bei der Besetzung von Führungspositionen."
    },
    "answer": "C",
    "explanation": "Der Autor beobachtet, dass Praxisnähe gelobt, aber bei Führungspositionen nicht belohnt wird. Gehaltsunterschiede, ein Anstieg der Promovierten oder eine Bevorzugung der Fachhochschulabsolventen werden nicht genannt.",
    "id": 54
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„Viele Verbraucher achten beim Einkauf auf Siegel. Doch die Fülle der Zeichen überfordert: Allein im Lebensmittelbereich kursieren mehr als hundert, deren Kriterien kaum jemand kennt. Die Verbraucherzentrale fordert ein einheitliches System mit klaren Maßstäben.“\n\nWas fordert die Verbraucherzentrale?",
    "options": {
      "A": "Mehr Siegel mit strengeren Kriterien für Lebensmittel",
      "B": "Eine Pflicht zum Einkauf regionaler Produkte im Handel",
      "C": "Die Abschaffung der Siegel für Lebensmittel im Handel",
      "D": "Ein übersichtliches, einheitliches Siegelsystem"
    },
    "answer": "D",
    "explanation": "Gefordert wird ein einheitliches System mit klaren Maßstäben als Antwort auf die Zeichenflut. Mehr Siegel würden das Problem verschärfen, und eine Regionalpflicht wird nicht erwähnt.",
    "id": 55
  },
  {
    "domain": "lesen_hauptaussage",
    "question": "„In der Debatte um die Verkehrswende wird oft der Gegensatz zwischen Auto und Fahrrad betont. Der Autor hält diesen Gegensatz für künstlich: Entscheidend sei, ob Menschen für jeden Weg das jeweils sinnvollste Verkehrsmittel wählen können. Dafür brauche es vor allem verlässliche Alternativen.“\n\nWelche Aussage entspricht der Haltung des Autors?",
    "options": {
      "A": "Er hält Fahrräder im Stadtverkehr für ungeeignet und wünscht mehr Autospuren.",
      "B": "Er sieht den Gegensatz zwischen Auto und Rad als Kern des Verkehrsproblems.",
      "C": "Er will Wahlfreiheit durch gute Alternativen statt eines Lagerdenkens.",
      "D": "Er verlangt ein Fahrverbot für Autos in den Zentren größerer Städte."
    },
    "answer": "C",
    "explanation": "Er nennt den Gegensatz künstlich und verlangt verlässliche Alternativen, damit jeder sinnvoll wählen kann. Verbote oder die Ablehnung des Fahrrads vertritt er nicht.",
    "id": 56
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Stadtbibliothek verlängert ab März ihre Öffnungszeiten am Samstag bis 18 Uhr, streicht dafür aber den Dienstagvormittag. Die Leitung begründet den Schritt mit Umfragen, nach denen Berufstätige das Wochenende bevorzugen.“ Welche Schlussfolgerung ist dem Text zu entnehmen?",
    "options": {
      "A": "Die Bibliothek spart insgesamt Personalkosten und schließt deshalb dienstags.",
      "B": "Die Bibliothek richtet sich stärker nach den Gewohnheiten Berufstätiger aus.",
      "C": "Die Samstagsöffnung wurde von den Mitarbeitenden selbst gefordert.",
      "D": "Berufstätige nutzen die Bibliothek bisher gar nicht."
    },
    "answer": "B",
    "explanation": "Der Text nennt Umfragen unter Berufstätigen als Grund für die Verschiebung. Von Kosteneinsparungen oder Forderungen der Belegschaft ist nicht die Rede, und dass Berufstätige die Bibliothek nie nutzen, widerspricht der Begründung.",
    "id": 57
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Obwohl das Unternehmen im vergangenen Jahr seinen Umsatz um acht Prozent steigern konnte, sank der Gewinn, weil die Rohstoffpreise deutlich stärker anzogen.“ Was geht aus dem Text hervor?",
    "options": {
      "A": "Der Gewinn stieg um acht Prozent, weil weniger produziert wurde.",
      "B": "Der Umsatz sank, während der Gewinn dank billiger Rohstoffe wuchs.",
      "C": "Die Rohstoffpreise blieben stabil, der Absatz brach aber ein.",
      "D": "Höhere Einkaufskosten verringerten den Gewinn trotz wachsender Verkäufe."
    },
    "answer": "D",
    "explanation": "Umsatz und Gewinn entwickelten sich gegenläufig, weil die Rohstoffe teurer wurden. Die anderen Aussagen verdrehen entweder die Richtung des Umsatzes oder die der Preise.",
    "id": 58
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Der Gemeinderat hat den Bau der Umgehungsstraße nicht abgelehnt, sondern lediglich auf die Zeit nach der Haushaltsberatung vertagt.“ Was trifft zu?",
    "options": {
      "A": "Das Projekt wurde endgültig gestoppt.",
      "B": "Die Haushaltsberatung hat das Projekt bereits genehmigt.",
      "C": "Über das Projekt wird später erneut beraten.",
      "D": "Der Bau beginnt unmittelbar nach der Sitzung."
    },
    "answer": "C",
    "explanation": "„Vertagt“ bedeutet, dass die Entscheidung nur verschoben wurde. Eine Ablehnung wird ausdrücklich verneint, und ein Baubeginn oder eine Genehmigung wird nicht erwähnt.",
    "id": 59
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Dass Homeoffice die Produktivität steigert, gilt in der Fachliteratur keineswegs als gesichert; die meisten Studien sprechen eher von Unterschieden je nach Tätigkeit.“ Welche Aussage lässt sich daraus ableiten?",
    "options": {
      "A": "Homeoffice senkt die Produktivität nach den meisten Studien in vielen Berufen.",
      "B": "Der Nutzen von Homeoffice hängt nach den Studien von der Art der Arbeit ab.",
      "C": "Die Fachliteratur bestätigt übereinstimmend einen Produktivitätsgewinn.",
      "D": "Zu den Folgen von Homeoffice liegen bisher keine aussagekräftigen Studien vor."
    },
    "answer": "B",
    "explanation": "Der Text beschreibt die Befundlage als uneinheitlich und tätigkeitsabhängig. Weder ein einhelliger Gewinn noch ein allgemeiner Verlust noch das Fehlen von Studien ist belegt.",
    "id": 60
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Messwerte lagen im Mittel bei 42 Mikrogramm pro Kubikmeter, der Grenzwert beträgt 40. Lediglich an zwei der fünfzehn Messstellen wurde er überschritten.“ Wie ist die Situation zu beschreiben?",
    "options": {
      "A": "An den meisten Messstellen wurde der Grenzwert von 40 Mikrogramm überschritten.",
      "B": "Der Mittelwert liegt knapp unter dem Grenzwert von 40, und zwei der fünfzehn Stellen weichen ab.",
      "C": "Der Durchschnitt liegt über dem Grenzwert, die Überschreitung betrifft aber nur wenige Stellen.",
      "D": "Die fünfzehn Messstellen blieben bei den Messungen im zulässigen Bereich unter 40 Mikrogramm."
    },
    "answer": "C",
    "explanation": "Ein Mittelwert von 42 liegt über 40; trotzdem sind nur zwei von fünfzehn Stellen auffällig. Die übrigen Aussagen widersprechen den genannten Zahlen.",
    "id": 61
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Der Autor räumt ein, dass seine Stichprobe klein war, hält die Tendenz aber für aussagekräftig genug, um weitere Forschung zu rechtfertigen.“ Was folgt daraus?",
    "options": {
      "A": "Der Autor hält die Stichprobe für repräsentativ und den Fall damit für abgeschlossen und geklärt.",
      "B": "Der Autor schränkt die Reichweite seiner Ergebnisse ein, hält sie aber für relevant.",
      "C": "Der Autor zieht seine Ergebnisse zurück, weil die Stichprobe zu klein war.",
      "D": "Der Autor lehnt weitere Forschung ab, weil die Tendenz ohnehin eindeutig sei."
    },
    "answer": "B",
    "explanation": "„Räumt ein“ und „aussagekräftig genug“ zeigen eine eingeschränkte, aber positive Bewertung. Rücknahme, Abgeschlossenheit oder Ablehnung weiterer Forschung stehen nicht im Text.",
    "id": 62
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Bei Bewerbungen zählt längst nicht mehr nur die Note; Personalverantwortliche achten zunehmend auf Praktika und ehrenamtliches Engagement.“ Welche Aussage ist korrekt?",
    "options": {
      "A": "Praktika gelten als wichtiger als jede Berufserfahrung.",
      "B": "Noten spielen bei Bewerbungen keine Rolle mehr.",
      "C": "Noten verlieren als alleiniges Auswahlkriterium an Gewicht.",
      "D": "Ehrenamtliches Engagement wird bei Bewerbungen ausgeschlossen."
    },
    "answer": "C",
    "explanation": "„Nicht mehr nur“ heißt, dass Noten weiter zählen, aber ergänzt werden. Totale Bedeutungslosigkeit oder ein Ausschluss von Engagement wird nicht behauptet.",
    "id": 63
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Das Museum rechnet für die Sonderausstellung mit 30 000 Besuchern, hat die Räume jedoch nur für höchstens 400 Personen gleichzeitig zugelassen. Deshalb sind Zeitfenster-Tickets vorgesehen.“ Warum gibt es Zeitfenster-Tickets?",
    "options": {
      "A": "Weil das Museum mit eher wenigen Besuchern in der Sonderausstellung rechnet.",
      "B": "Wegen der begrenzten Personenzahl, die sich gleichzeitig in den Räumen aufhalten darf.",
      "C": "Weil die Sonderausstellung an einem einzigen Wochenende im Herbst stattfinden soll.",
      "D": "Weil Tickets mit festem Zeitfenster für die Besucher deutlich günstiger angeboten werden als ohne."
    },
    "answer": "B",
    "explanation": "Der Text verbindet die erwartete hohe Besucherzahl mit der Obergrenze von 400 gleichzeitig. Daraus ergibt sich die zeitliche Steuerung; Preise oder Dauer werden nicht genannt.",
    "id": 64
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Man könnte meinen, die neue Regelung entlaste die Mieter. Tatsächlich profitieren vor allem Eigentümer, die künftig Modernisierungskosten leichter umlegen dürfen.“ Was ist die Kernaussage des Textes?",
    "options": {
      "A": "Eigentümer und Mieter profitieren von der Regelung in ähnlichem Maß.",
      "B": "Die Regelung entlastet die Mieter bei den Wohnkosten erheblich und spürbar.",
      "C": "Modernisierungskosten dürfen künftig nicht mehr auf die Mieter umgelegt werden.",
      "D": "Die Regelung nützt entgegen dem ersten Eindruck vor allem den Eigentümern."
    },
    "answer": "D",
    "explanation": "Die Wendung „man könnte meinen … Tatsächlich“ korrigiert einen ersten Eindruck. Der Text hält die Eigentümer für die Hauptprofiteure.",
    "id": 65
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Von den 120 befragten Pendlern nutzen 45 regelmäßig das Fahrrad, 30 die Bahn, der Rest das Auto.“ Wie viele Befragte fahren überwiegend Auto?",
    "options": {
      "A": "30 Befragte",
      "B": "120 Befragte",
      "C": "75 Befragte",
      "D": "45 Befragte"
    },
    "answer": "D",
    "explanation": "Zieht man 45 und 30 von 120 ab, bleiben 45 Personen für das Auto. 75 wäre die Summe von Fahrrad und Bahn, 30 allein die Bahnnutzer.",
    "id": 66
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Sollte der Antrag bis zum 31. Mai nicht vollständig vorliegen, wird er ohne Rückfrage zurückgewiesen.“ Welche Folge ist im Text genannt?",
    "options": {
      "A": "Der Antragsteller erhält vorab eine Mahnung und eine Nachfrist.",
      "B": "Unvollständige Anträge nach dem Stichtag werden automatisch abgelehnt.",
      "C": "Fehlende Unterlagen können bis zu vier Wochen später nachgereicht werden.",
      "D": "Unvollständige Anträge werden vom Amt nach Rücksprache selbst ergänzt."
    },
    "answer": "B",
    "explanation": "„Ohne Rückfrage zurückgewiesen“ schließt Nachfragen, Nachfristen und Ergänzungen durch das Amt aus.",
    "id": 67
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Autorin kritisiert nicht die Digitalisierung als solche, sondern die Art, wie sie in den Schulen ohne pädagogisches Konzept eingeführt wird.“ Woran übt die Autorin Kritik?",
    "options": {
      "A": "An der zu geringen Ausstattung der Schulen mit digitalen Geräten.",
      "B": "An der Digitalisierung der Schulen als Ganzes und ihren Folgen.",
      "C": "An der konzeptlosen Umsetzung der Digitalisierung im Unterricht.",
      "D": "An Lehrkräften, die digitale Medien im Unterricht ablehnen."
    },
    "answer": "C",
    "explanation": "Die Konstruktion „nicht …, sondern …“ benennt das eigentliche Ziel der Kritik: das fehlende pädagogische Konzept. Geräte oder die Haltung der Lehrkräfte werden nicht erwähnt.",
    "id": 68
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Der Zug fiel nicht etwa wegen Schnees aus, sondern weil ein Teil der Besatzung kurzfristig erkrankte.“ Was war der Grund des Ausfalls?",
    "options": {
      "A": "Ein Streik der Gewerkschaft",
      "B": "Ein technischer Defekt am Zug",
      "C": "Personalmangel durch Krankheit",
      "D": "Winterliche Witterung"
    },
    "answer": "C",
    "explanation": "Der Text verneint die Witterung ausdrücklich und nennt die Erkrankung der Besatzung. Ein Defekt oder Streik kommt nicht vor.",
    "id": 69
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Zwar ist die Erdbeerernte in diesem Jahr früher angelaufen, doch die Erträge liegen wegen der Trockenheit um etwa ein Fünftel unter dem Durchschnitt.“ Was lässt sich folgern?",
    "options": {
      "A": "Die Ernte begann spät und fällt überdurchschnittlich aus.",
      "B": "Die Ernte fällt wegen Dauerregens aus.",
      "C": "Die Ernte begann zeitig, fällt mengenmäßig aber geringer aus.",
      "D": "Die Erträge sind dank der Trockenheit um ein Fünftel gestiegen."
    },
    "answer": "C",
    "explanation": "„Zwar … doch“ stellt den frühen Beginn dem geringeren Ertrag gegenüber. Ursache ist Trockenheit, nicht Regen.",
    "id": 70
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Wer innerhalb von vierzehn Tagen nach Erhalt der Ware widerruft, bekommt den Kaufpreis erstattet; die Rücksendekosten trägt, sofern nichts anderes vereinbart ist, der Käufer.“ Wer zahlt grundsätzlich das Rückporto?",
    "options": {
      "A": "Das Transportunternehmen, das die Ware zugestellt hat.",
      "B": "Der Verkäufer, wenn die Ware fristgerecht widerrufen wurde.",
      "C": "Beide Seiten zu gleichen Teilen, wenn der Preis erstattet wird.",
      "D": "Der Käufer, wenn keine abweichende Vereinbarung besteht."
    },
    "answer": "D",
    "explanation": "Der Nebensatz „sofern nichts anderes vereinbart ist“ macht den Käufer zum Standardzahler. Eine Kostenteilung wird nicht erwähnt.",
    "id": 71
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Kein Experte bestreitet, dass der Meeresspiegel steigt; strittig ist allein, wie schnell.“ Worüber herrscht Uneinigkeit?",
    "options": {
      "A": "Über die Ursache des Anstiegs",
      "B": "Darüber, ob der Meeresspiegel überhaupt steigt",
      "C": "Über das Ausmaß der Folgen",
      "D": "Über das Tempo des Anstiegs"
    },
    "answer": "D",
    "explanation": "Der Anstieg selbst gilt als unbestritten; nur die Geschwindigkeit ist umstritten.",
    "id": 72
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Hätte die Gemeinde die Brücke rechtzeitig saniert, wären die Kosten nur halb so hoch ausgefallen.“ Was ist tatsächlich geschehen?",
    "options": {
      "A": "Die Brücke wurde rechtzeitig saniert und kostete die Hälfte.",
      "B": "Die Gemeinde hat die Sanierung gänzlich unterlassen und spart Geld.",
      "C": "Die Sanierung kostete doppelt so viel wie geplant, obwohl sie früh begann.",
      "D": "Die Brücke wurde nicht rechtzeitig saniert, und es wurde teurer."
    },
    "answer": "D",
    "explanation": "Der irreale Konjunktiv II der Vergangenheit drückt aus, dass die Sanierung nicht rechtzeitig erfolgte. Die höheren Kosten sind die Folge.",
    "id": 73
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Der Entwurf stieß im Plenum auf wenig Gegenliebe, wurde aber nach kleineren Änderungen mit knapper Mehrheit angenommen.“ Welche Aussage ist richtig?",
    "options": {
      "A": "Der Entwurf wurde unverändert abgelehnt.",
      "B": "Der Entwurf wurde einstimmig angenommen.",
      "C": "Der Entwurf wurde an eine Kommission zurückverwiesen.",
      "D": "Der Entwurf wurde in geänderter Form knapp angenommen."
    },
    "answer": "D",
    "explanation": "Trotz anfänglicher Skepsis ergab die Abstimmung eine knappe Mehrheit nach kleineren Änderungen.",
    "id": 74
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Lebensdauer des Akkus beträgt laut Hersteller bis zu zehn Stunden; im Praxistest hielt er bei hoher Helligkeit gerade einmal sechs.“ Was zeigt der Vergleich?",
    "options": {
      "A": "Der Test wurde ohne Einstellung der Helligkeit und mit Standardwerten durchgeführt.",
      "B": "Der Hersteller macht keine verbindlichen Angaben zur Laufzeit des Akkus.",
      "C": "Die Herstellerangabe wird unter anspruchsvollen Bedingungen nicht erreicht.",
      "D": "Der Akku hält unter Praxisbedingungen länger als vom Hersteller angegeben."
    },
    "answer": "C",
    "explanation": "Zehn Stunden sind eine Obergrenze („bis zu“); der Test lieferte sechs. Daraus folgt die Diskrepanz.",
    "id": 75
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Hälfte der Teilnehmenden sprach sich für die Wahlpflicht aus, ein Drittel dagegen, der Rest blieb unentschieden.“ Welcher Anteil ist unentschieden?",
    "options": {
      "A": "Etwa ein Viertel",
      "B": "Etwa ein Sechstel",
      "C": "Etwa die Hälfte",
      "D": "Etwa ein Drittel"
    },
    "answer": "B",
    "explanation": "1/2 + 1/3 = 5/6, also bleibt 1/6 übrig.",
    "id": 76
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Der Verfasser spart nicht mit Seitenhieben auf die Branche, bleibt in der Sache aber erstaunlich nüchtern.“ Wie ist der Text einzuordnen?",
    "options": {
      "A": "Polemisch im Ton und ebenso in der Argumentation",
      "B": "Sachlich im Ton und frei von Spitzen gegen die Branche",
      "C": "Polemisch im Ton, aber sachlich in der Argumentation",
      "D": "Unverständlich im Aufbau und in sich widersprüchlich"
    },
    "answer": "C",
    "explanation": "„Seitenhiebe“ meint spitze Bemerkungen; „in der Sache nüchtern“ beschreibt den Inhalt.",
    "id": 77
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Mit dem Gesetz entfällt die Pflicht zur Vorlage des Originals; eine beglaubigte Kopie genügt künftig.“ Was ändert sich?",
    "options": {
      "A": "Es genügt eine einfache unbeglaubigte Kopie.",
      "B": "Dokumente müssen gar nicht mehr vorgelegt werden.",
      "C": "Es reicht künftig eine beglaubigte Kopie.",
      "D": "Das Original muss zusätzlich hinterlegt werden."
    },
    "answer": "C",
    "explanation": "Das Original entfällt, die Beglaubigung bleibt.",
    "id": 78
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Nicht jeder, der den Nachbarn grüßt, kennt ihn auch; Höflichkeit ersetzt keine Nähe.“ Worauf zielt die Aussage?",
    "options": {
      "A": "Man sollte Nachbarn erst dann grüßen, wenn man sie wirklich näher kennt.",
      "B": "Wer seinen Nachbarn grüßt, kennt ihn auch gut und pflegt Nähe.",
      "C": "Höfliche Menschen sind im Umgang mit anderen oft unaufrichtig.",
      "D": "Freundliches Verhalten bedeutet nicht automatisch enge Beziehung."
    },
    "answer": "D",
    "explanation": "Der Satz trennt Umgangsformen von persönlicher Nähe.",
    "id": 79
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Bahn plant, die Strecke bis 2030 zu elektrifizieren, falls der Bund die Finanzierung zusagt.“ Unter welcher Bedingung wird elektrifiziert?",
    "options": {
      "A": "Wenn die Strecke bis 2030 fertig ist",
      "B": "Wenn der Bund die Finanzierung zusagt",
      "C": "Wenn die Fahrgastzahlen steigen",
      "D": "Wenn die Länder zustimmen"
    },
    "answer": "B",
    "explanation": "Der Konditionalsatz mit „falls“ nennt die Finanzierungszusage als Voraussetzung.",
    "id": 80
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Rezensentin lobt die Schauspieler, bemängelt aber die Regie, die ihrer Meinung nach das Potenzial des Stücks verschenkt.“ Wie fällt die Kritik insgesamt aus?",
    "options": {
      "A": "Durchweg ablehnend",
      "B": "Gemischt: Darsteller positiv, Regie negativ",
      "C": "Rundum begeistert",
      "D": "Die Regie wird gelobt, die Darsteller getadelt"
    },
    "answer": "B",
    "explanation": "Lob und Tadel sind auf verschiedene Bereiche verteilt.",
    "id": 81
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Zahl der Neuzulassungen von Elektroautos hat sich binnen zwölf Monaten fast verdoppelt, liegt aber immer noch unter zehn Prozent aller Neuwagen.“ Was folgt daraus?",
    "options": {
      "A": "Das Wachstum ist stark, der Marktanteil aber weiterhin klein.",
      "B": "Der Marktanteil liegt inzwischen bei über zehn Prozent der Neuwagen.",
      "C": "Elektroautos machen inzwischen die Mehrheit der Neuzulassungen aus.",
      "D": "Die Zulassungen sind im Jahresvergleich leicht gesunken."
    },
    "answer": "A",
    "explanation": "Verdopplung beschreibt das Wachstum, „unter zehn Prozent“ den Anteil.",
    "id": 82
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Der Vermieter muss die Betriebskostenabrechnung spätestens zwölf Monate nach Ende des Abrechnungszeitraums vorlegen; danach kann er Nachforderungen in der Regel nicht mehr geltend machen.“ Welche Folge hat eine verspätete Abrechnung?",
    "options": {
      "A": "Der Mietvertrag endet mit Ablauf der Frist zur Betriebskostenabrechnung.",
      "B": "Der Vermieter verliert grundsätzlich seinen Anspruch auf Nachzahlung.",
      "C": "Der Mieter muss die Nachzahlung zum doppelten Betrag leisten.",
      "D": "Die Frist zur Abrechnung verlängert sich um ein weiteres Jahr."
    },
    "answer": "B",
    "explanation": "Nach Ablauf der Frist sind Nachforderungen regelmäßig ausgeschlossen.",
    "id": 83
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Statt auf Verbote setzt die Stadt auf Anreize: Wer sein Dach begrünt, erhält einen Zuschuss.“ Welche Strategie verfolgt die Stadt?",
    "options": {
      "A": "Sie überlässt das Thema den Eigentümern ohne Unterstützung.",
      "B": "Sie verbietet unbegrünte Dächer.",
      "C": "Sie erhebt Strafen für fehlende Begrünung.",
      "D": "Sie fördert Begrünung durch finanzielle Anreize."
    },
    "answer": "D",
    "explanation": "„Statt auf Verbote“ schließt Verbote aus, der Zuschuss ist der Anreiz.",
    "id": 84
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Studie wurde von einem Unternehmen finanziert, das von den Ergebnissen profitiert. Das muss nichts bedeuten, sollte aber bei der Bewertung bedacht werden.“ Was legt der Text nahe?",
    "options": {
      "A": "Man sollte die Studie wegen möglicher Interessenkonflikte kritisch lesen.",
      "B": "Die Studie ist wegen der Finanzierung nachweislich gefälscht worden.",
      "C": "Die Finanzierung durch das Unternehmen spielt für die Bewertung keine Rolle.",
      "D": "Von Unternehmen finanzierte Studien sind für die Forschung wertlos."
    },
    "answer": "A",
    "explanation": "Der Text mahnt zur Vorsicht, ohne Fälschung zu unterstellen.",
    "id": 85
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Je länger die Verhandlungen dauerten, desto geringer wurde die Bereitschaft, Kompromisse einzugehen.“ Wie entwickelte sich die Kompromissbereitschaft?",
    "options": {
      "A": "Sie blieb über die Dauer hinweg gleich.",
      "B": "Sie nahm mit der Dauer zu.",
      "C": "Sie nahm mit der Dauer der Gespräche ab.",
      "D": "Sie stieg erst an und fiel danach wieder."
    },
    "answer": "C",
    "explanation": "Die Je-desto-Struktur verbindet Dauer und sinkende Bereitschaft.",
    "id": 86
  },
  {
    "domain": "lesen_detail",
    "question": "Lesen Sie den Ausschnitt: „Die Genossenschaft verkaufte 2022 noch 1 200 Wohnungen, im folgenden Jahr nur noch 800 und zuletzt 650.“ Um wie viel Prozent ging der Verkauf von 2022 bis zuletzt ungefähr zurück?",
    "options": {
      "A": "Um etwa 35 Prozent",
      "B": "Um etwa 46 Prozent",
      "C": "Um etwa 54 Prozent",
      "D": "Um etwa 650 Prozent"
    },
    "answer": "B",
    "explanation": "Der Rückgang beträgt 550 von 1 200, also rund 46 Prozent. 54 Prozent wäre der Restanteil, 35 Prozent liegt nahe am Rückgang von 1 200 auf 800.",
    "id": 87
  },
  {
    "domain": "lesen_detail",
    "question": "Welche Aussage über den folgenden Text ist FALSCH? „Das Festival findet jährlich im Juli statt, zieht seit 2018 mehr als 20 000 Gäste an und wird zu einem Drittel aus Eintrittsgeldern finanziert; der Rest stammt aus Förderungen und Sponsoring.“",
    "options": {
      "A": "Das Festival wird überwiegend durch Eintrittsgelder finanziert.",
      "B": "Das Festival wird jährlich veranstaltet und findet im Sommer statt.",
      "C": "Seit dem Jahr 2018 zieht das Festival mehr als 20 000 Gäste an.",
      "D": "Ein Teil der Mittel stammt aus Förderungen und von Sponsoren."
    },
    "answer": "A",
    "explanation": "Eintrittsgelder decken nur ein Drittel, also nicht den überwiegenden Teil. Die anderen Aussagen stehen im Text.",
    "id": 88
  },
  {
    "domain": "lesen_detail",
    "question": "„Der Bericht stellt fest, dass 70 Prozent der Betriebe die Fachkräftesuche als schwierig empfinden, dass aber nur 20 Prozent ihre Ausbildungsplätze besetzen können.“ Welche Schlussfolgerung ist naheliegend?",
    "options": {
      "A": "Viele Betriebe suchen Personal, haben aber Probleme, Auszubildende zu finden.",
      "B": "Die meisten Betriebe haben bei der Suche nach Personal keine nennenswerten Probleme.",
      "C": "Lediglich 20 Prozent der Betriebe bieten Ausbildungsplätze an.",
      "D": "Betriebe bauen Ausbildungsplätze ab, weil sie den Nachwuchs lieber extern rekrutieren."
    },
    "answer": "A",
    "explanation": "Die Zahlen belegen Engpässe bei Personal und Nachwuchs. Ob Betriebe überhaupt ausbilden, steht nicht im Text.",
    "id": 89
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Der Bürgermeister hielt sich bedeckt, ob er im Herbst erneut antreten wird.“ Was bedeutet das?",
    "options": {
      "A": "Er verbarg sich vor der Presse und wich Fragen aus.",
      "B": "Er trat bereits zurück und kandidiert nicht mehr.",
      "C": "Er machte keine klare Aussage zu seiner Kandidatur.",
      "D": "Er kündigte seine erneute Kandidatur offiziell an."
    },
    "answer": "C",
    "explanation": "„Sich bedeckt halten“ heißt, sich nicht festlegen.",
    "id": 90
  },
  {
    "domain": "lesen_detail",
    "question": "Aus einem Zeitungskommentar: „Dass die Preise sinken, ist weniger dem Wettbewerb zu verdanken als der schwachen Nachfrage.“ Was wird als Hauptgrund für sinkende Preise genannt?",
    "options": {
      "A": "Gestiegene Produktionskosten",
      "B": "Der verschärfte Wettbewerb",
      "C": "Die geringe Nachfrage",
      "D": "Staatliche Preisobergrenzen"
    },
    "answer": "C",
    "explanation": "Der Vergleich „weniger … als …“ gewichtet die Nachfrage höher als den Wettbewerb.",
    "id": 91
  },
  {
    "domain": "lesen_detail",
    "question": "Eine Pressemitteilung: „Die Hochschule bietet ab dem Wintersemester einen berufsbegleitenden Masterstudiengang an. Die Vorlesungen finden freitagabends und samstags statt, Präsenzpflicht besteht nur bei Prüfungen.“ Was gilt für die Teilnehmenden?",
    "options": {
      "A": "Sie studieren an Werktagen tagsüber im Hörsaal der Hochschule.",
      "B": "Sie müssen nur zu den Prüfungen zwingend vor Ort sein.",
      "C": "Sie legen die Prüfungen schriftlich von zu Hause aus ab.",
      "D": "Sie müssen an den Vorlesungen persönlich vor Ort teilnehmen."
    },
    "answer": "B",
    "explanation": "Präsenz ist laut Text nur bei Prüfungen Pflicht.",
    "id": 92
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Der Hersteller räumte Mängel bei der Qualitätskontrolle ein, wies aber den Vorwurf zurück, bewusst Risiken in Kauf genommen zu haben.“ Was streitet der Hersteller ab?",
    "options": {
      "A": "Dass er die betroffenen Produkte hergestellt hat",
      "B": "Dass es Mängel in der Qualitätskontrolle gab",
      "C": "Dass eine Qualitätskontrolle im Betrieb stattfand",
      "D": "Dass er Gefahren absichtlich akzeptiert habe"
    },
    "answer": "D",
    "explanation": "Mängel gibt er zu; Vorsatz dementiert er.",
    "id": 93
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Wasserqualität des Sees gilt als gut, wenngleich nach den Starkregenfällen im Juni kurzfristig erhöhte Keimwerte auftraten.“ Wie lautet die Gesamtaussage?",
    "options": {
      "A": "Die Wasserqualität ist insgesamt gut, mit einer zeitweisen Verschlechterung.",
      "B": "Der See wurde nach den Starkregenfällen wegen erhöhter Keimwerte für Badende gesperrt.",
      "C": "Es gab bei den Messungen nach den Starkregenfällen keine Auffälligkeiten.",
      "D": "Der See ist wegen erhöhter Keimwerte seit Juni stark verunreinigt."
    },
    "answer": "A",
    "explanation": "„Wenngleich“ leitet eine Einschränkung ein, die das positive Gesamturteil nicht aufhebt.",
    "id": 94
  },
  {
    "domain": "lesen_detail",
    "question": "„Wer Fördermittel erhalten will, muss einen Eigenanteil von mindestens 20 Prozent der Projektkosten tragen.“ Ein Projekt kostet 50 000 Euro. Wie viel muss der Antragsteller mindestens selbst aufbringen?",
    "options": {
      "A": "20 000 Euro",
      "B": "40 000 Euro",
      "C": "5 000 Euro",
      "D": "10 000 Euro"
    },
    "answer": "D",
    "explanation": "20 Prozent von 50 000 Euro sind 10 000 Euro.",
    "id": 95
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Opposition kritisierte den Haushalt als unsozial, die Regierung hielt dagegen, er setze notwendige Prioritäten.“ Wie ist das Verhältnis der beiden Seiten?",
    "options": {
      "A": "Sie bewerten denselben Haushalt gegensätzlich.",
      "B": "Beide lehnen den Haushalt ab.",
      "C": "Die Opposition schlägt einen eigenen Haushalt vor.",
      "D": "Beide Seiten loben den Haushalt."
    },
    "answer": "A",
    "explanation": "Kritik der einen Seite steht der Verteidigung der anderen gegenüber.",
    "id": 96
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Erst nachdem mehrere Anwohner Beschwerde eingelegt hatten, ließ die Verwaltung den Lärmschutz prüfen.“ Was war der Auslöser der Prüfung?",
    "options": {
      "A": "Eine Anordnung der Regierung",
      "B": "Beschwerden von Anwohnern",
      "C": "Eine neue Gesetzgebung",
      "D": "Ein Unfall auf der Straße"
    },
    "answer": "B",
    "explanation": "„Erst nachdem“ nennt die Beschwerden als zeitlichen und ursächlichen Auslöser.",
    "id": 97
  },
  {
    "domain": "lesen_detail",
    "question": "Aus einem Bericht: „Rund 15 Prozent der Beschäftigten arbeiten mehr als 48 Stunden pro Woche; in der Gastronomie liegt der Anteil dagegen bei knapp 30 Prozent.“ Was geht aus der Aussage hervor?",
    "options": {
      "A": "In der Gastronomie sind lange Arbeitszeiten überdurchschnittlich häufig.",
      "B": "Der Anteil langer Arbeitszeiten liegt in den meisten Branchen bei 30 Prozent.",
      "C": "Die Gastronomie hat im Branchenvergleich die kürzesten Arbeitszeiten.",
      "D": "Die Beschäftigten arbeiten im Durchschnitt über 48 Stunden pro Woche."
    },
    "answer": "A",
    "explanation": "30 Prozent in der Gastronomie liegen doppelt so hoch wie der Durchschnitt von 15 Prozent.",
    "id": 98
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Autorin vertritt die Ansicht, dass ein Verbot kaum durchsetzbar sei und daher Aufklärung wirksamer wäre.“ Was empfiehlt die Autorin?",
    "options": {
      "A": "Strafen für Verstöße",
      "B": "Ein striktes Verbot mit Kontrollen",
      "C": "Aufklärungsmaßnahmen statt Verbot",
      "D": "Gar keine Maßnahmen"
    },
    "answer": "C",
    "explanation": "Aus der Skepsis gegenüber dem Verbot folgt der Vorschlag der Aufklärung.",
    "id": 99
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Das Vorhaben scheiterte nicht an der Technik, sondern an der Finanzierung und, wie man hört, an Eifersüchteleien unter den Beteiligten.“ Was sind die Ursachen des Scheiterns?",
    "options": {
      "A": "Fehlende Genehmigungen und Behördenstreit",
      "B": "Geldprobleme und persönliche Konflikte",
      "C": "Technische Mängel und Planungsfehler",
      "D": "Mangelndes öffentliches Interesse und Kritik"
    },
    "answer": "B",
    "explanation": "Technik wird ausgeschlossen; Finanzierung und Rivalitäten bleiben.",
    "id": 100
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Im Gegensatz zu früheren Jahren fiel der Jahresbericht diesmal ungewöhnlich knapp aus.“ Was ist über den Jahresbericht zu sagen?",
    "options": {
      "A": "Er ist kürzer als frühere Berichte.",
      "B": "Er ist ausführlicher als in den Vorjahren.",
      "C": "Er ist genauso lang wie die früheren.",
      "D": "Er ist gründlicher als frühere Berichte."
    },
    "answer": "A",
    "explanation": "„Im Gegensatz zu früheren Jahren“ markiert den Kontrast zu früher.",
    "id": 101
  },
  {
    "domain": "lesen_detail",
    "question": "„Sollte es zu Verzögerungen kommen, bitten wir um Verständnis; bereits gebuchte Termine behalten ihre Gültigkeit.“ Was bedeutet das für Kunden mit einem Termin?",
    "options": {
      "A": "Sie müssen wegen der Verzögerungen einen neuen Termin buchen.",
      "B": "Ihr Termin bleibt trotz möglicher Verzögerungen bestehen.",
      "C": "Sie erhalten für die Wartezeit eine Entschädigung vom Anbieter.",
      "D": "Ihr Termin verfällt, sobald es zu Verzögerungen kommt."
    },
    "answer": "B",
    "explanation": "Die Gültigkeit bereits gebuchter Termine wird ausdrücklich bestätigt.",
    "id": 102
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Zahl der Studienanfänger stieg zwar leicht, die der Absolventen jedoch nicht im gleichen Maß; viele brechen das Studium vorzeitig ab.“ Worauf deutet die Entwicklung hin?",
    "options": {
      "A": "Auf stabile Studierendenzahlen im ersten Semester",
      "B": "Auf einen deutlichen Anstieg der Absolventenzahlen",
      "C": "Auf eine nicht zu vernachlässigende Abbrecherquote",
      "D": "Auf eine sinkende Zahl der Studienanfänger im Land"
    },
    "answer": "C",
    "explanation": "Wenn Absolventen weniger zunehmen als Anfänger, sind Abbrüche wahrscheinlich.",
    "id": 103
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Er galt als Pedant, doch gerade seine Gründlichkeit rettete das Projekt, als ein Rechenfehler aufflog.“ Welche Eigenschaft erweist sich als nützlich?",
    "options": {
      "A": "Seine Genauigkeit",
      "B": "Seine Schnelligkeit",
      "C": "Seine Erfahrung",
      "D": "Seine Hartnäckigkeit"
    },
    "answer": "A",
    "explanation": "„Pedant“ und „Gründlichkeit“ verweisen auf Genauigkeit.",
    "id": 104
  },
  {
    "domain": "lesen_detail",
    "question": "„Die Gebühr entfällt, sofern der Antrag online gestellt und der Betrag per Lastschrift beglichen wird.“ Wann entfällt die Gebühr?",
    "options": {
      "A": "Schon dann, wenn der Antrag online gestellt worden ist",
      "B": "Bei Barzahlung des Betrags direkt im Amt vor Ort",
      "C": "Bei Anträgen von Studierenden und Auszubildenden vor Ort",
      "D": "Wenn beides, Online-Antrag und Lastschrift, erfüllt ist"
    },
    "answer": "D",
    "explanation": "Der Nebensatz verbindet beide Bedingungen mit „und“.",
    "id": 105
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Ein Rückgang der Geburtenrate lässt sich nicht allein mit Einkommen erklären; auch Wohnraum und Betreuungsangebote spielen eine Rolle.“ Was wird behauptet?",
    "options": {
      "A": "Das Einkommen ist der entscheidende Faktor.",
      "B": "Wohnraum spielt für die Geburtenrate keine Rolle.",
      "C": "Die Geburtenrate steigt in den letzten Jahren wieder.",
      "D": "Mehrere Faktoren beeinflussen die Geburtenrate."
    },
    "answer": "D",
    "explanation": "„Nicht allein“ öffnet die Erklärung für weitere Faktoren.",
    "id": 106
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Der Preis liegt um 12 Prozent über dem Vorjahr; bereinigt um die Inflation von 7 Prozent bleibt ein realer Anstieg von rund 5 Prozent.“ Was wird mit der Bereinigung gezeigt?",
    "options": {
      "A": "Ein Teil der Verteuerung entspricht der allgemeinen Teuerung.",
      "B": "Der Preis sinkt real, wenn man die Inflation abzieht.",
      "C": "Der Preis ist nach der Bereinigung real unverändert.",
      "D": "Die Inflation ist höher als der gemessene Preisanstieg im Vorjahr."
    },
    "answer": "A",
    "explanation": "Von 12 Prozent gehen etwa 7 auf die Inflation zurück.",
    "id": 107
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Viele Ärzte raten zur Impfung, doch ob sie für jede Altersgruppe gleichermaßen sinnvoll ist, bleibt Gegenstand der Debatte.“ Was ist umstritten?",
    "options": {
      "A": "Ob die Impfung für alle Altersgruppen gleich nützlich ist",
      "B": "Ob Ärzte die Impfung ihren Patienten tatsächlich empfehlen",
      "C": "Ob die Kosten der Impfung von den Kassen getragen werden",
      "D": "Ob es für diese Krankheit bereits eine Impfung gibt"
    },
    "answer": "A",
    "explanation": "Strittig ist die altersspezifische Sinnhaftigkeit, nicht die ärztliche Empfehlung selbst.",
    "id": 108
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Ihre Bewerbung überzeugte nicht durch Noten, sondern durch ein außergewöhnliches Engagement im Ausland.“ Wodurch überzeugte die Bewerberin?",
    "options": {
      "A": "Durch ihr Auslandsengagement",
      "B": "Durch ein Empfehlungsschreiben",
      "C": "Durch ihre Berufserfahrung im Inland",
      "D": "Durch gute Noten"
    },
    "answer": "A",
    "explanation": "Die Konstruktion „nicht …, sondern …“ nennt das Auslandsengagement.",
    "id": 109
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Die Messe wird, wie bereits angekündigt, um eine Woche verschoben; neuer Termin ist der 14. Oktober.“ Was ist mit dem Termin passiert?",
    "options": {
      "A": "Er wurde gestrichen und nicht neu angesetzt.",
      "B": "Er blieb trotz der Ankündigung unverändert.",
      "C": "Er wurde um eine Woche vorgezogen.",
      "D": "Er wurde um sieben Tage nach hinten verlegt."
    },
    "answer": "D",
    "explanation": "„Verschoben“ meint eine spätere Verlegung.",
    "id": 110
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Wer die Hausordnung wiederholt missachtet, riskiert nach einer Abmahnung die Kündigung.“ Wann droht die Kündigung?",
    "options": {
      "A": "Bei wiederholten Verstößen nach einer Abmahnung",
      "B": "Schon beim ersten Verstoß gegen die Hausordnung",
      "C": "Auch ohne vorherige Abmahnung bei einem Verstoß",
      "D": "Bei Beschwerden anderer Mieter über die Hausordnung"
    },
    "answer": "A",
    "explanation": "Die Reihenfolge ist: wiederholter Verstoß, Abmahnung, dann Kündigung.",
    "id": 111
  },
  {
    "domain": "lesen_detail",
    "question": "Text: „Das Gutachten kommt zu dem Schluss, dass die Fassade zwar Risse aufweist, die Standsicherheit des Gebäudes aber nicht gefährdet ist.“ Welche Gefahr besteht laut Gutachten?",
    "options": {
      "A": "Keine Gefahr für die Standsicherheit",
      "B": "Gefahr für die Kellerdecke des Gebäudes",
      "C": "Gefahr durch frühere Brandschäden am Dach",
      "D": "Akute Gefahr für die Standsicherheit"
    },
    "answer": "A",
    "explanation": "Risse werden eingeräumt, die Statik gilt jedoch als unbedenklich.",
    "id": 112
  },
  {
    "domain": "lesen_haltung",
    "question": "Lesen Sie den Textausschnitt.\n\n„Die Stadt feiert ihr neues Fahrradnetz als Meilenstein. Dabei enden die breiten Wege nach zwei Kilometern abrupt an einer Kreuzung, wo Radfahrer sich wieder zwischen Lastwagen zwängen müssen. Von einem Netz zu sprechen, ist reichlich großzügig.“\n\nWelche Haltung nimmt die Autorin gegenüber der Selbstdarstellung der Stadt ein?",
    "options": {
      "A": "Sie schließt sich der Begeisterung an und würdigt die Leistung der Planer.",
      "B": "Sie sieht das Lob der Stadt skeptisch und kommentiert es mit leiser Ironie.",
      "C": "Sie berichtet neutral über das Projekt und verzichtet auf jede Wertung.",
      "D": "Sie zeigt Verständnis für die Planer und verteidigt die abrupten Enden."
    },
    "answer": "B",
    "explanation": "Das Wort „großzügig“ ist hier ironisch gemeint, denn zwei Kilometer ergeben kein Netz. Von Zustimmung, Neutralität oder Verteidigung der Planer kann keine Rede sein, weil die Mängel deutlich hervorgehoben werden.",
    "id": 113
  },
  {
    "domain": "lesen_haltung",
    "question": "„Man kann der Behörde nicht vorwerfen, sie habe nichts getan. Sie hat Formulare entworfen, Arbeitsgruppen gegründet und Stellungnahmen eingeholt. Nur geändert hat sich seither erstaunlich wenig.“\n\nWas ist die Funktion des letzten Satzes?",
    "options": {
      "A": "Er führt ein neues Thema ein, das mit der Behörde nichts zu tun hat.",
      "B": "Er relativiert das scheinbare Lob und enthüllt, dass die Aktivität folgenlos blieb.",
      "C": "Er belegt mit einer Statistik, wie viele Reformen tatsächlich umgesetzt wurden.",
      "D": "Er fasst die Erfolge der Behörde zusammen und schließt den Gedankengang positiv ab."
    },
    "answer": "B",
    "explanation": "Der Satz mit „Nur“ und „erstaunlich wenig“ kehrt die Aussage um: Aufwand ist nicht gleich Wirkung. Ein positiver Abschluss oder eine Statistik liegen nicht vor, und das Thema bleibt dasselbe.",
    "id": 114
  },
  {
    "domain": "lesen_haltung",
    "question": "„Selbstverständlich ist es zu begrüßen, dass der Konzern nun Nachhaltigkeit entdeckt hat. Man fragt sich allerdings, warum die Erkenntnis ausgerechnet nach dem Rückgang der Verkaufszahlen kam.“\n\nWie ist der Ton dieses Textes am besten zu beschreiben?",
    "options": {
      "A": "Er ist aggressiv und beschimpft die Verantwortlichen des Konzerns offen und ausdauernd.",
      "B": "Er ist anerkennend im Ton und sieht keinen Anlass, an den Absichten des Konzerns zu zweifeln.",
      "C": "Er ist höflich im Wortlaut, enthält aber einen deutlichen Zweifel an den Motiven.",
      "D": "Er ist emotionslos und beschränkt sich auf Zahlen und überprüfbare Fakten."
    },
    "answer": "C",
    "explanation": "„Selbstverständlich“ und „zu begrüßen“ klingen zunächst zustimmend, doch „allerdings“ und die Frage nach dem Zeitpunkt legen Misstrauen offen. Beschimpfungen oder reine Zahlen finden sich nicht.",
    "id": 115
  },
  {
    "domain": "lesen_haltung",
    "question": "„Die Studie will belegen, dass Homeoffice die Produktivität steigert. Wer genauer hinsieht, bemerkt, dass nur Beschäftigte befragt wurden, die ohnehin freiwillig von zu Hause arbeiten.“\n\nWas zeigt die Formulierung „will belegen“?",
    "options": {
      "A": "Der Autor gibt zu, dass er das Thema selbst nicht ausreichend beurteilen kann.",
      "B": "Der Autor distanziert sich von der Absicht der Studie und stellt deren Aussagekraft infrage.",
      "C": "Der Autor bestätigt, dass die Studie ihr Ziel erreicht hat, und lobt ihre Methode ausdrücklich.",
      "D": "Der Autor erklärt lediglich, welche Methode die Forscher gewählt haben, ohne sie zu bewerten."
    },
    "answer": "B",
    "explanation": "„Will belegen“ drückt aus, dass etwas bewiesen werden soll, aber noch nicht bewiesen ist. Der folgende Satz über die Stichprobe bestätigt die kritische Distanz.",
    "id": 116
  },
  {
    "domain": "lesen_haltung",
    "question": "„Nach dem dritten gescheiterten Versuch, die Brücke zu sanieren, hat der Bürgermeister angekündigt, nun werde man ‚grundsätzlich neu denken‘. Die Anwohner haben das schon bei den ersten beiden Malen gehört.“\n\nWas drückt die letzte Aussage aus?",
    "options": {
      "A": "Sie zeigt, dass die Anwohner dem Bürgermeister besonders großes Vertrauen entgegenbringen.",
      "B": "Sie kündigt an, dass die Sanierung nun endgültig und zuverlässig gelingen wird.",
      "C": "Sie lässt erkennen, dass die Ankündigung wenig Vertrauen weckt und wie eine Floskel wirkt.",
      "D": "Sie erklärt sachlich, wie viele Anwohner insgesamt an der Brücke wohnen."
    },
    "answer": "C",
    "explanation": "Die Anwohner kennen die Formel bereits, also gilt sie als leeres Versprechen. Vertrauen, reine Sachinformation oder Zuversicht lassen sich aus dem Satz nicht ablesen.",
    "id": 117
  },
  {
    "domain": "lesen_haltung",
    "question": "Lesen Sie.\n\n„Dass jüngere Menschen kaum noch Zeitung lesen, wird gern beklagt. Dabei informieren sie sich vielfältiger als jede Generation vor ihnen, nur eben nicht auf Papier.“\n\nWelche Position vertritt der Autor?",
    "options": {
      "A": "Er widerspricht der gängigen Klage und sieht im veränderten Medienverhalten keinen Mangel.",
      "B": "Er hält junge Menschen für schlecht informiert und für gedankenlos im Umgang mit Medien.",
      "C": "Er bildet sich keine eigene Meinung und gibt die Ansichten anderer neutral wieder.",
      "D": "Er bedauert den Rückgang des Zeitungslesens und fordert die Rückkehr zu mehr Printmedien an Schulen."
    },
    "answer": "A",
    "explanation": "Mit „Dabei“ setzt er einen Gegensatz zur Klage und lobt die Vielfalt der Information. Bedauern oder Verurteilung wäre das Gegenteil, und eine bloße Wiedergabe fremder Meinungen liegt nicht vor.",
    "id": 118
  },
  {
    "domain": "lesen_haltung",
    "question": "„Es mag sein, dass die neue Regelung Vorteile bringt. Die Betroffenen jedenfalls, mit denen ich gesprochen habe, spüren bislang nur zusätzliche Wartezeiten.“\n\nWelche Funktion hat der erste Satz?",
    "options": {
      "A": "Er beschreibt die persönlichen Gefühle des Autors gegenüber der Regierung und ihrer Politik.",
      "B": "Er beweist mit überzeugenden Zahlen und Quellen, dass die Regelung ein voller Erfolg ist.",
      "C": "Er leitet ein langes Zitat ein, das die Hauptaussage des Textes zusätzlich belegt.",
      "D": "Er räumt eine mögliche Gegenposition ein, um sie anschließend zu entkräften."
    },
    "answer": "D",
    "explanation": "„Es mag sein, dass“ ist ein typisches Zugeständnis, dem ein „jedenfalls“ mit der Gegenerfahrung folgt. Einen Beweis liefert der erste Satz nicht.",
    "id": 119
  },
  {
    "domain": "lesen_haltung",
    "question": "„Das Museum präsentiert sich seit dem Umbau als Ort der Begegnung. Wer allerdings samstags kommt, begegnet vor allem einer Warteschlange.“\n\nWelcher Tonfall prägt den Text?",
    "options": {
      "A": "Ein verzweifelter Tonfall, der das baldige Ende aller Museen in dieser Stadt ankündigt.",
      "B": "Ein spöttischer Tonfall, der den Anspruch des Museums mit der Realität konfrontiert.",
      "C": "Ein belehrender Tonfall, der den Besuchern auf höfliche Weise Verhaltensregeln erklärt.",
      "D": "Ein feierlicher Tonfall, der den Umbau als großen Triumph der gesamten Stadtkultur würdigt."
    },
    "answer": "B",
    "explanation": "Das Wortspiel mit „Begegnung“ und „Warteschlange“ ist spöttisch. Feierlichkeit, Verzweiflung und Belehrung sind im Text nicht erkennbar.",
    "id": 120
  },
  {
    "domain": "lesen_haltung",
    "question": "„Wer behauptet, ein Studium sei heute nur noch Zeitverschwendung, hat entweder nie studiert oder lange nicht mehr nachgeschaut, welche Berufe ohne Abschluss kaum zugänglich sind.“\n\nWie ist die Haltung des Autors zu beschreiben?",
    "options": {
      "A": "Er weist die Behauptung scharf zurück und unterstellt den Gegnern mangelnde Kenntnis.",
      "B": "Er bittet seine Leser höflich, die Frage noch einmal in Ruhe zu überdenken.",
      "C": "Er bleibt bewusst neutral und lässt beide Positionen als gleichberechtigt nebeneinander gelten.",
      "D": "Er gibt der Behauptung recht, rät ausdrücklich von einem Studium ab und bietet Alternativen an."
    },
    "answer": "A",
    "explanation": "Die Alternative „nie studiert oder lange nicht nachgeschaut“ ist eine polemische Unterstellung. Von Neutralität oder einer sanften Bitte ist der Satz weit entfernt.",
    "id": 121
  },
  {
    "domain": "lesen_haltung",
    "question": "„Der Bericht kommt zu dem Schluss, die Lage habe sich ‚deutlich verbessert‘. Wer die Tabellen im Anhang liest, findet Zuwächse zwischen 0,2 und 0,4 Prozent.“\n\nWas will der Autor damit zeigen?",
    "options": {
      "A": "Die Daten im Anhang sind offensichtlich gefälscht worden.",
      "B": "Das Urteil des Berichts ist im Vergleich zu den Daten überzogen.",
      "C": "Prozentzahlen eignen sich für Vergleiche zwischen Berichten nicht.",
      "D": "Der Bericht untertreibt den Erfolg der Maßnahmen erheblich."
    },
    "answer": "B",
    "explanation": "Kleine Zuwächse rechtfertigen kaum das Wort „deutlich“. Der Autor wirft dem Bericht Übertreibung vor, nicht Fälschung oder Untertreibung.",
    "id": 122
  },
  {
    "domain": "lesen_haltung",
    "question": "„Natürlich hat jeder das Recht auf seine Meinung. Nur sollte man gelegentlich prüfen, ob sie auch dem Praxistest standhält.“\n\nWelche Wirkung hat „Natürlich“ am Satzanfang?",
    "options": {
      "A": "Es kennzeichnet den folgenden Satz als wörtliches Zitat.",
      "B": "Es drückt aus, dass der Autor jede Meinung vorbehaltlos akzeptiert.",
      "C": "Es zeigt Ungeduld und beendet die Diskussion sofort.",
      "D": "Es leitet ein Zugeständnis ein, auf das eine Einschränkung folgt."
    },
    "answer": "D",
    "explanation": "Das Satzadverb eröffnet ein Zugeständnis, das „Nur“ gleich wieder begrenzt. Eine vorbehaltlose Akzeptanz widerspräche dem zweiten Satz.",
    "id": 123
  },
  {
    "domain": "lesen_haltung",
    "question": "„Der Autor will uns glauben machen, die Geschichte sei völlig neu. Dabei erinnert sie in ihrem Aufbau verdächtig an einen Roman, der vor fünfzig Jahren erschienen ist.“\n\nWelche Haltung hat der Rezensent?",
    "options": {
      "A": "Er bleibt unentschieden, weil ihm das Buch zu kompliziert erscheint.",
      "B": "Er lobt die Originalität des Autors in höchsten Tönen.",
      "C": "Er wirft dem Autor mangelnde Originalität vor und äußert sich kritisch.",
      "D": "Er empfiehlt das Buch Lesern, die alte Romane mögen."
    },
    "answer": "C",
    "explanation": "„Will uns glauben machen“ und „verdächtig“ zeigen Skepsis, der Verweis auf den älteren Roman belegt den Vorwurf der Nachahmung.",
    "id": 124
  },
  {
    "domain": "lesen_haltung",
    "question": "„Die Firma betont, man nehme die Sorgen der Anwohner ernst. Gleichzeitig wurde die Genehmigung für die dritte Erweiterung bereits beantragt.“\n\nWas legt der Text nahe?",
    "options": {
      "A": "Die Firma hat ihre Pläne wegen der Anwohner aufgegeben.",
      "B": "Die Anwohner haben die Erweiterung ausdrücklich gewünscht.",
      "C": "Die Genehmigung wurde von der Stadt nach langer Prüfung abgelehnt.",
      "D": "Die Worte der Firma stehen im Widerspruch zu ihrem Handeln."
    },
    "answer": "D",
    "explanation": "Das Wort „Gleichzeitig“ stellt Aussage und Handlung nebeneinander. Weder der Verzicht noch ein Wunsch der Anwohner noch eine Ablehnung wird erwähnt.",
    "id": 125
  },
  {
    "domain": "lesen_haltung",
    "question": "„Manche Kritiker sprechen von einem Skandal. Ich halte das für übertrieben, ohne die Fehler beschönigen zu wollen: Ein Skandal verlangt Vorsatz, und dafür gibt es keine Anhaltspunkte.“\n\nWie lässt sich die Position der Autorin beschreiben?",
    "options": {
      "A": "Sie sieht Fehler, lehnt aber den Begriff „Skandal“ differenziert ab.",
      "B": "Sie kann sich nicht entscheiden und wechselt ständig die Meinung.",
      "C": "Sie hält den Vorfall für einen klaren Skandal und fordert Rücktritte.",
      "D": "Sie verharmlost alle Fehler und streitet jede Verantwortung ab."
    },
    "answer": "A",
    "explanation": "Die Autorin erkennt Fehler an, begründet aber, warum der Begriff nicht passt. Das ist eine abwägende, differenzierte Haltung.",
    "id": 126
  },
  {
    "domain": "lesen_haltung",
    "question": "„Ob das Konzept wirklich aufgeht, werden die nächsten Jahre zeigen. Bis dahin sollte man weder in Jubel noch in Untergangsstimmung verfallen.“\n\nWelche Haltung zeigt der Autor?",
    "options": {
      "A": "Er mahnt zu abwartender Gelassenheit und vermeidet ein vorschnelles Urteil.",
      "B": "Er ist überzeugt, dass das Konzept mit hoher Wahrscheinlichkeit scheitern wird, und warnt davor.",
      "C": "Er lehnt es ab, sich mit dem Konzept überhaupt noch zu beschäftigen.",
      "D": "Er hält das Konzept bereits für erfolgreich bewiesen und verlangt eine rasche Ausweitung."
    },
    "answer": "A",
    "explanation": "Beide Extreme, Jubel und Untergang, werden ausdrücklich abgelehnt. Der Autor möchte erst Ergebnisse abwarten.",
    "id": 127
  },
  {
    "domain": "lesen_haltung",
    "question": "Welche Formulierung drückt am deutlichsten Distanz des Autors zu einer fremden Behauptung aus?",
    "options": {
      "A": "Der Hersteller will das Gerät angeblich noch vor Jahresende liefern.",
      "B": "Der Hersteller muss das Gerät laut Vertrag noch vor dem Jahresende liefern.",
      "C": "Der Hersteller hat das Gerät nach Angaben des Autors bereits ausgeliefert.",
      "D": "Der Hersteller liefert das Gerät, wie bekannt, noch vor Jahresende aus."
    },
    "answer": "A",
    "explanation": "„Angeblich“ zusammen mit „will“ kennzeichnet die Behauptung als nicht überprüft. Die anderen Sätze stellen Tatsachen oder eine Verpflichtung dar.",
    "id": 128
  },
  {
    "domain": "lesen_haltung",
    "question": "„Wer den Wald vor lauter Bäumen nicht sieht, sollte vielleicht einmal die Statistik beiseitelegen und mit den Menschen reden, um die es geht.“\n\nWas ist die Absicht dieses Satzes?",
    "options": {
      "A": "Er rät dazu, sich nicht in Daten zu verlieren, sondern die Betroffenen einzubeziehen.",
      "B": "Er beschreibt einen längeren Waldspaziergang, an dem mehrere Personen teilgenommen haben.",
      "C": "Er lehnt Gespräche mit den Betroffenen aus Prinzip und Überzeugung ab.",
      "D": "Er fordert, künftig vor allem Statistiken zu verwenden und auf Gespräche zu verzichten."
    },
    "answer": "A",
    "explanation": "Die Redewendung wird übertragen gebraucht und mündet in den Rat, mit den Menschen zu sprechen. Eine wörtliche Waldszene liegt nicht vor.",
    "id": 129
  },
  {
    "domain": "lesen_haltung",
    "question": "Welche Aussage über die Haltung des Autors trifft zu?\n\n„Dass die Gemeinde das Freibad schließen will, mag finanziell nachvollziehbar sein. Doch wer an der falschen Stelle spart, zahlt später doppelt: mit Gesundheit, mit Gemeinschaft und am Ende auch mit Geld.“",
    "options": {
      "A": "Er zeigt Verständnis für das Motiv, hält die Entscheidung aber langfristig für falsch.",
      "B": "Er hält die Schließung für unwichtig, weil kaum noch jemand in dem Bad schwimmt.",
      "C": "Er hat Angst vor Wasser und lehnt deshalb Freibäder aus persönlicher Überzeugung ab.",
      "D": "Er findet die Schließung ausdrücklich richtig und hält sie auch langfristig für notwendig."
    },
    "answer": "A",
    "explanation": "Das Zugeständnis „nachvollziehbar“ wird durch „Doch“ eingeschränkt, und die Folgekosten werden aufgezählt. Der Autor ist also gegen die Schließung.",
    "id": 130
  },
  {
    "domain": "lesen_haltung",
    "question": "„Die Veranstalter sprachen von einem vollen Erfolg. Das Publikum, das nach der Pause leere Stuhlreihen vorfand, sah es offenbar anders.“\n\nWelche Wirkung erzielt „offenbar“?",
    "options": {
      "A": "Es bestätigt, dass das Publikum von der Veranstaltung begeistert war und gern wiederkommt.",
      "B": "Es teilt mit, dass die Pause besonders lange gedauert und viele Besucher verärgert hat.",
      "C": "Es deutet an, dass das Urteil der Veranstalter von den Beobachtungen widerlegt wird.",
      "D": "Es zeigt, dass der Autor die Beobachtung selbst kaum glauben kann und sie anzweifelt."
    },
    "answer": "C",
    "explanation": "„Offenbar“ verweist hier auf den sichtbaren Hinweis der leeren Reihen. Er widerspricht der Erfolgsmeldung der Veranstalter.",
    "id": 131
  },
  {
    "domain": "lesen_haltung",
    "question": "„Es wäre ein Leichtes, die Schuld bei den Lieferanten zu suchen. Doch die Mängel liegen im eigenen Haus, und das sollte man endlich offen aussprechen.“\n\nWas ist die Funktion des Konjunktivs „wäre“?",
    "options": {
      "A": "Er beschreibt ein Ereignis, das nach Ansicht des Autors bereits eingetreten ist.",
      "B": "Er weist eine bequeme Möglichkeit zurück, die der Autor für unredlich hält.",
      "C": "Er kennzeichnet ein wörtliches Zitat aus einem früheren internen Bericht.",
      "D": "Er gibt den Lieferanten eine klare Anweisung, wie sie künftig vorgehen sollen."
    },
    "answer": "B",
    "explanation": "Der Konjunktiv II steht für Irreales oder Abgelehntes: Es wäre einfach, aber der Autor lehnt es ab. Mit dem Wort „Doch“ wird das deutlich.",
    "id": 132
  },
  {
    "domain": "lesen_haltung",
    "question": "„Der Kandidat versprach, die Steuern zu senken, die Schulden abzubauen und gleichzeitig mehr zu investieren. Wer rechnen kann, hört hier vor allem Hoffnung.“\n\nWie bewertet der Autor das Wahlversprechen?",
    "options": {
      "A": "Er lehnt es ab, weil der Kandidat zu jung ist.",
      "B": "Er erklärt es für verfassungswidrig.",
      "C": "Er hält es für kaum einlösbar und deutet das spöttisch an.",
      "D": "Er hält es für ein durchdachtes, realistisches Programm."
    },
    "answer": "C",
    "explanation": "„Wer rechnen kann“ spielt darauf an, dass die drei Ziele sich widersprechen. Alter oder Verfassungsrecht werden nicht erwähnt.",
    "id": 133
  },
  {
    "domain": "lesen_haltung",
    "question": "Welche Funktion hat das Beispiel?\n\n„Technik allein löst keine sozialen Probleme. In einer Schule, die ich besuchte, standen zwanzig neue Tablets im Schrank, weil niemand wusste, wie man sie im Unterricht einsetzt.“",
    "options": {
      "A": "Es fasst die gesamte Argumentation des Textes in einem einzigen Satz zusammen.",
      "B": "Es widerlegt die These, dass Technik keine sozialen Probleme lösen könne.",
      "C": "Es veranschaulicht die zuvor aufgestellte These an einem konkreten Fall.",
      "D": "Es leitet ein neues Thema ein, das mit der aufgestellten These nichts zu tun hat."
    },
    "answer": "C",
    "explanation": "Das Beispiel illustriert die These vom Nutzlosen der Technik ohne Konzept. Es widerlegt sie nicht und schließt auch keinen Text ab.",
    "id": 134
  },
  {
    "domain": "lesen_haltung",
    "question": "„So bemerkenswert die Leistung der Forscher ist: Ein Durchbruch, wie er in der Pressemitteilung verkündet wird, ist es noch lange nicht.“\n\nWelche Haltung zeigt der Text?",
    "options": {
      "A": "Er übernimmt die Wortwahl der Pressemitteilung unverändert.",
      "B": "Er bestreitet, dass die Forscher überhaupt etwas geleistet haben.",
      "C": "Er lässt offen, ob es sich um Forschung handelt.",
      "D": "Er würdigt die Leistung, weist aber die überzogene Bewertung zurück."
    },
    "answer": "D",
    "explanation": "Die Einleitung „So bemerkenswert“ erkennt das Ergebnis an, der Hauptsatz verneint den Begriff „Durchbruch“. Das ist eine differenzierte Position.",
    "id": 135
  },
  {
    "domain": "lesen_haltung",
    "question": "„In der Debatte um das Tempolimit werden Emotionen gern als Argumente ausgegeben. Dabei ließen sich die Fakten in zwei Sätzen darstellen.“\n\nWas kritisiert der Autor?",
    "options": {
      "A": "Er kritisiert, dass es im Land noch zu wenige Verkehrsschilder und Messgeräte gibt.",
      "B": "Er wirft der Regierung vor, das Tempolimit bereits ohne Debatte abgeschafft zu haben.",
      "C": "Er bemängelt, dass die Fakten zum Tempolimit für Laien viel zu kompliziert seien.",
      "D": "Er kritisiert, dass die Debatte weniger sachlich als emotional geführt wird."
    },
    "answer": "D",
    "explanation": "Emotionen werden „als Argumente ausgegeben“, also fälschlich als Begründung genutzt. Die Fakten gelten dem Autor sogar als einfach.",
    "id": 136
  },
  {
    "domain": "lesen_haltung",
    "question": "„Auf die Frage nach den Kosten antwortete der Direktor mit einem langen Vortrag über Kultur. Zahlen nannte er nicht.“\n\nWas deutet der Autor damit an?",
    "options": {
      "A": "Der Vortrag war für die Zuhörer besonders lehrreich.",
      "B": "Der Direktor kennt die Zahlen nicht, weil er neu im Amt ist.",
      "C": "Der Direktor hat die Frage nach den Kosten nicht verstanden.",
      "D": "Der Direktor weicht einer unangenehmen Frage aus."
    },
    "answer": "D",
    "explanation": "Der Kontrast zwischen langer Antwort und fehlender Zahl legt Ausweichen nahe. Dass er die Zahlen nicht kennt, steht nicht im Text.",
    "id": 137
  },
  {
    "domain": "lesen_haltung",
    "question": "„Unbestritten hat das Projekt Arbeitsplätze geschaffen. Zu welchem Preis, das fragt sich in der Region kaum jemand laut.“\n\nWas legt der letzte Satz nahe?",
    "options": {
      "A": "Die Kosten des Projekts wurden durch Zuschüsse des Staates erstattet.",
      "B": "Es gibt Kosten des Projekts, über die man öffentlich lieber schweigt.",
      "C": "Die Region ist über die Kosten des Projekts bestens informiert.",
      "D": "Das Projekt hat der Region keinen wirtschaftlichen Nutzen gebracht."
    },
    "answer": "B",
    "explanation": "Das Wort „laut“ deutet auf Schweigen, obwohl man sich innerlich Gedanken macht. Ein Nutzen wird im ersten Satz eingeräumt.",
    "id": 138
  },
  {
    "domain": "lesen_haltung",
    "question": "„Schon wieder ein Gipfel, schon wieder eine Abschlusserklärung, schon wieder die Zusage, man werde ‚entschlossen handeln‘. Wer mitzählt, ahnt, wie das ausgeht.“\n\nWelches Stilmittel prägt den Textanfang vor allem?",
    "options": {
      "A": "Die Verwendung eines Dialekts sorgt für ein Gefühl von Heimatverbundenheit und Nähe.",
      "B": "Die Verwendung zahlreicher Fremdwörter verleiht dem Text eine akademische Strenge und Würde.",
      "C": "Die Aufzählung vieler Zahlen unterstreicht eine besonders wissenschaftlich genaue Darstellung des Themas.",
      "D": "Die Wiederholung von „schon wieder“ unterstreicht eine ermüdete, genervte Haltung."
    },
    "answer": "D",
    "explanation": "Die Anapher „schon wieder“ drückt Überdruss aus. Zahlen, Fremdwörter oder Dialekt kommen im Textausschnitt nicht vor.",
    "id": 139
  },
  {
    "domain": "lesen_haltung",
    "question": "Wie ist die Haltung der Autorin?\n\n„Ich will nicht bestreiten, dass die Reform gut gemeint ist. Aber gut gemeint ist bekanntlich das Gegenteil von gut gemacht.“",
    "options": {
      "A": "Sie lobt sowohl die Absicht als auch die Umsetzung.",
      "B": "Sie erkennt die Absicht an, kritisiert aber die Umsetzung deutlich.",
      "C": "Sie hält die Absicht für böswillig und die Umsetzung für gelungen.",
      "D": "Sie hat die Reform noch nicht zur Kenntnis genommen."
    },
    "answer": "B",
    "explanation": "Das geflügelte Wort trennt Absicht von Ergebnis. Die Autorin schätzt das eine und bemängelt das andere.",
    "id": 140
  },
  {
    "domain": "lesen_haltung",
    "question": "„Zahlreiche Experten raten, dem Kind nicht zu früh ein Smartphone zu geben. Zahlreiche andere Experten raten, es nicht zu spät zu tun. Eltern sind danach so klug wie zuvor.“\n\nWelchen Eindruck vermittelt der Text?",
    "options": {
      "A": "Eine wütende Anklage gegen Eltern, die ihren Kindern Geräte geben.",
      "B": "Eine nüchterne Anleitung für den Kauf eines Smartphones.",
      "C": "Eine resignierte Skepsis gegenüber widersprüchlichen Expertenmeinungen.",
      "D": "Eine begeisterte Zustimmung zu den Empfehlungen der Fachleute."
    },
    "answer": "C",
    "explanation": "Der Schlusssatz zeigt, dass die Ratschläge nichts klären. Zustimmung, Wut oder Kaufberatung lassen sich daraus nicht ableiten.",
    "id": 141
  },
  {
    "domain": "lesen_haltung",
    "question": "„Die Entscheidung fiel hinter verschlossenen Türen. Die Öffentlichkeit erfuhr davon aus einer dreizeiligen Mitteilung, die mehr verbarg, als sie erklärte.“\n\nWas kritisiert der Autor?",
    "options": {
      "A": "Er kritisiert die mangelnde Transparenz des Verfahrens.",
      "B": "Er bemängelt, dass die Entscheidung zu spät getroffen wurde.",
      "C": "Er lobt die effiziente Entscheidungsfindung des Gremiums.",
      "D": "Er kritisiert, dass zu viele Gremien beteiligt waren."
    },
    "answer": "A",
    "explanation": "„Hinter verschlossenen Türen“ und „verbarg mehr, als sie erklärte“ zeigen, dass Information fehlt. Von einer Verzögerung oder von zu vielen Gremien ist nicht die Rede.",
    "id": 142
  },
  {
    "domain": "lesen_haltung",
    "question": "„Gewiss, die Zahlen sind beeindruckend: zwei Millionen Aufrufe in einer Woche. Doch wie viele davon haben das Video länger als zehn Sekunden angesehen?“\n\nWelche Funktion hat die abschließende Frage?",
    "options": {
      "A": "Sie bestätigt, dass die Zahl als Erfolg gelten darf.",
      "B": "Sie ist eine echte Informationsfrage, die der Autor beantwortet haben möchte.",
      "C": "Sie ist rhetorisch gemeint und zieht den Wert der Zahl in Zweifel.",
      "D": "Sie gibt einen Hinweis darauf, wie lang das Video war."
    },
    "answer": "C",
    "explanation": "Der Autor fragt nicht, um eine Antwort zu bekommen, sondern um zu zeigen, dass „Aufrufe“ wenig aussagen. Es ist eine rhetorische Frage.",
    "id": 143
  },
  {
    "domain": "lesen_haltung",
    "question": "„Die Gewerkschaft lobte den Abschluss als Erfolg, die Arbeitgeber ebenfalls. Wenn beide Seiten jubeln, lohnt sich ein Blick darauf, wer die Rechnung bezahlt.“\n\nWelche Haltung nimmt der Text ein?",
    "options": {
      "A": "Er mahnt zur Vorsicht und fragt nach einem möglichen dritten Verlierer.",
      "B": "Er lehnt Tarifverhandlungen ab, weil sie für beide Seiten viel zu teuer seien.",
      "C": "Er sagt voraus, dass sich beide Seiten schon bald wieder heftig streiten werden.",
      "D": "Er teilt den Jubel beider Seiten und lobt den Abschluss als historisch."
    },
    "answer": "A",
    "explanation": "Der Hinweis, man solle prüfen, wer zahlt, deutet auf einen Betroffenen außerhalb der Verhandlungen. Das ist kritische Vorsicht.",
    "id": 144
  },
  {
    "domain": "lesen_haltung",
    "question": "„Der Begriff ‚Wachstum‘ wird so häufig verwendet, dass man ihn kaum noch hinterfragt. Dabei verbirgt sich hinter dem Wort eine Reihe von Annahmen, die keineswegs selbstverständlich sind.“\n\nWas beabsichtigt der Autor?",
    "options": {
      "A": "Er will die Wirtschaftspolitik der Regierung in ihrer jetzigen Form unterstützen.",
      "B": "Er will das Wort Wachstum in einem Lexikon definieren und genau erläutern.",
      "C": "Er will den Leser zum kritischen Nachdenken über einen vertrauten Begriff anregen.",
      "D": "Er möchte den Begriff aus dem öffentlichen Sprachgebrauch verbannen und durch ein anderes Wort ersetzen."
    },
    "answer": "C",
    "explanation": "Der Autor stellt eine ungeprüfte Selbstverständlichkeit infrage, ohne ein Verbot zu verlangen. Es geht um Reflexion, nicht um Definition oder Politik.",
    "id": 145
  },
  {
    "domain": "lesen_haltung",
    "question": "„Die Sprecherin der Bürgerinitiative sagte, man wolle ‚nur das Beste für das Viertel‘. Dass das Beste ausgerechnet auf dem Grundstück des Vorsitzenden entstehen soll, erwähnte sie nicht.“\n\nWelche Wirkung erzielt der Autor mit dem zweiten Satz?",
    "options": {
      "A": "Er deckt einen verschwiegenen Eigennutz hinter dem Gemeinwohl-Argument auf.",
      "B": "Er beschreibt, wo das betroffene Viertel in der Stadt ungefähr liegt.",
      "C": "Er rechtfertigt das Verhalten der Sprecherin und lobt ihren Einsatz für das Viertel.",
      "D": "Er zeigt, dass die Initiative viele aktive Mitglieder in der Nachbarschaft hat."
    },
    "answer": "A",
    "explanation": "Der Autor verbindet das Zitat „das Beste“ mit einer verschwiegenen Tatsache. So wird das Motiv fragwürdig.",
    "id": 146
  },
  {
    "domain": "lesen_haltung",
    "question": "„Die Autorin schreibt klar, bisweilen sogar elegant. Man wünscht ihr nur, dass sie ihrem Leser gelegentlich etwas mehr zutraute, statt jede Pointe dreimal zu erklären.“\n\nWelche Kritik wird geäußert?",
    "options": {
      "A": "Der Stil sei unverständlich, weil er mit Fachbegriffen überladen wirke.",
      "B": "Der Text unterschätze die Leser, weil er Pointen zu ausführlich erläutert.",
      "C": "Die Autorin schreibe viel zu knapp und lasse für den Leser zu viele Fragen offen.",
      "D": "Der Text sei sprachlich fehlerhaft und offensichtlich nachlässig lektoriert worden."
    },
    "answer": "B",
    "explanation": "„Etwas mehr zutraute“ und „dreimal zu erklären“ meinen eine belehrende Übererklärung. Verständlichkeit wird ausdrücklich gelobt.",
    "id": 147
  },
  {
    "domain": "lesen_haltung",
    "question": "„Der Minister betonte, es gebe keinerlei Planungen für eine Steuererhöhung. Er betonte es freilich erst, nachdem das Gerücht seit Tagen die Runde gemacht hatte.“\n\nWas bewirkt „freilich“?",
    "options": {
      "A": "Es bedeutet „frei“ und beschreibt, dass der Minister seine Rede ohne Vorlage frei gehalten hat.",
      "B": "Es zeigt an, dass die Meldung längst veraltet ist und nicht mehr gilt.",
      "C": "Es schränkt die Glaubwürdigkeit der Aussage durch einen Hinweis auf den Zeitpunkt ein.",
      "D": "Es bestätigt, dass die Steuer auch in der Zukunft sicher nicht erhöht werden wird."
    },
    "answer": "C",
    "explanation": "„Freilich“ hat hier die Bedeutung „allerdings“ und leitet eine Einschränkung ein. Der späte Zeitpunkt lässt das Dementi weniger glaubhaft erscheinen.",
    "id": 148
  },
  {
    "domain": "lesen_haltung",
    "question": "„Eine Studie der Universität zeigt, dass Pausen die Konzentration erhöhen. Man darf wohl annehmen, dass auch Studierende, die schon immer Pausen machten, davon nicht überrascht sind.“\n\nWelche Wirkung hat der zweite Satz?",
    "options": {
      "A": "Er fordert längere Pausen an Hochschulen und in Unternehmen.",
      "B": "Er erklärt, wie die Studie im Einzelnen durchgeführt worden ist.",
      "C": "Er schmunzelt über eine Erkenntnis, die als banal erscheint.",
      "D": "Er bezweifelt die Methodik und hält die Studie für unbrauchbar."
    },
    "answer": "C",
    "explanation": "Der Autor findet das Ergebnis offensichtlich und macht sich mit leichtem Humor darüber lustig. Methodenkritik oder Forderungen fehlen.",
    "id": 149
  },
  {
    "domain": "lesen_haltung",
    "question": "„Man kann das Buch als Warnung lesen. Man kann es aber auch als Einladung lesen, die eigenen Gewissheiten einmal gründlich zu prüfen.“\n\nWelche Aussage trifft auf die Haltung des Rezensenten zu?",
    "options": {
      "A": "Er lehnt das Buch als wertlos ab und rät vom Lesen ab.",
      "B": "Er sieht mehrere Deutungen des Buches als berechtigt an.",
      "C": "Er verrät, wie das Buch endet, und nimmt die Spannung vorweg.",
      "D": "Er hält eine Lesart für richtig und die anderen für falsch."
    },
    "answer": "B",
    "explanation": "Die Wiederholung von „Man kann“ zeigt zwei gleichberechtigte Lesarten. Eine Wertung als sinnlos liegt nicht vor.",
    "id": 150
  },
  {
    "domain": "lesen_haltung",
    "question": "„In den Pressemitteilungen heißt es regelmäßig, man habe ‚aus den Fehlern gelernt‘. Es wäre interessant zu erfahren, welche Fehler das waren.“\n\nWelche Funktion hat der letzte Satz?",
    "options": {
      "A": "Er gibt eine vollständige Liste der Fehler wieder, die gemacht wurden.",
      "B": "Er fordert indirekt Transparenz und stellt die Lernbehauptung infrage.",
      "C": "Er bestätigt, dass alle Fehler öffentlich und umfassend diskutiert worden sind.",
      "D": "Er bittet um Mitleid für die Verantwortlichen, die so viel Kritik erleben."
    },
    "answer": "B",
    "explanation": "Der Konjunktiv „wäre interessant“ ist höflich formuliert, bedeutet aber eine Aufforderung. Der Verweis auf die unbekannten Fehler macht die Aussage unglaubwürdig.",
    "id": 151
  },
  {
    "domain": "lesen_haltung",
    "question": "„Der Artikel erweckt den Eindruck, die Lage sei dramatisch. Sieht man genauer hin, stützt er sich auf drei Einzelfälle, von denen zwei nicht einmal belegt sind.“\n\nWie ist die Haltung zum Artikel?",
    "options": {
      "A": "Sie ist ängstlich, da die Lage dramatisch ist.",
      "B": "Sie ist gleichgültig, da das Thema nicht interessiert.",
      "C": "Sie ist zustimmend, da der Artikel gut belegt sei.",
      "D": "Sie ist kritisch, da sie die Beweislage für dünn hält."
    },
    "answer": "D",
    "explanation": "„Erweckt den Eindruck“ weist auf einen Schein hin, den die Prüfung der Belege nicht bestätigt. Der Kommentator ist also skeptisch.",
    "id": 152
  },
  {
    "domain": "lesen_haltung",
    "question": "„Sicher, wer viel Geld hat, kann sich zweifellos ein größeres Haus leisten. Dass er deshalb glücklicher wäre, behaupten nur Leute, die nie ein kleines bewohnt haben.“\n\nWelche Haltung hat der Autor zur Gleichung ‚Geld gleich Glück‘?",
    "options": {
      "A": "Er bestätigt sie als wissenschaftlich gesichert.",
      "B": "Er beschreibt sie, ohne sich auf eine Seite zu schlagen.",
      "C": "Er hält sie für eine Geschmacksfrage, die offenbleibt.",
      "D": "Er weist sie mit einem spöttischen Seitenhieb zurück."
    },
    "answer": "D",
    "explanation": "Der Schlusssatz unterstellt den Befürwortern Unerfahrenheit, das ist ein Seitenhieb. Der Autor wertet also eindeutig.",
    "id": 153
  },
  {
    "domain": "lesen_haltung",
    "question": "„Die Zahl der Kita-Plätze ist gestiegen, die Zahl der Anmeldungen allerdings stärker. Wer von einer Entspannung spricht, tut dies vermutlich aus der Ferne.“\n\nWie ist die Aussage zu verstehen?",
    "options": {
      "A": "Die Lage hat sich entspannt, weil die Kita-Plätze schneller wachsen als die Anmeldungen.",
      "B": "Es gibt heute weniger Anmeldungen als in den Jahren davor, daher ist es ruhiger geworden.",
      "C": "Die Lage hat sich nicht entspannt, und das Wort „Entspannung“ ist unpassend.",
      "D": "Die Plätze reichen inzwischen aus, sodass nun alle Kinder einen Betreuungsplatz erhalten."
    },
    "answer": "C",
    "explanation": "Wenn die Nachfrage stärker wächst als das Angebot, bleibt die Lage angespannt. „Aus der Ferne“ meint ohne Kenntnis der Praxis.",
    "id": 154
  },
  {
    "domain": "lesen_haltung",
    "question": "„Ob die Methode wirkt, lässt sich nicht beantworten, bevor mehr Daten vorliegen. Vorerst sprechen die Autoren von ‚ermutigenden Hinweisen‘, was in der Wissenschaft etwa so viel heißt wie: Wir hoffen es.“\n\nWelche Haltung zeigt der Kommentator?",
    "options": {
      "A": "Er bestätigt in diesem Absatz ohne Einschränkung, dass die Methode funktioniert.",
      "B": "Er lehnt die Forschung insgesamt als wertlos ab und hält sie für Zeitverschwendung.",
      "C": "Er verfasst eine Anleitung dafür, wie Studien formuliert werden sollten.",
      "D": "Er übersetzt vorsichtige Fachsprache mit leichtem Humor in Alltagssprache."
    },
    "answer": "D",
    "explanation": "Der Doppelpunkt führt eine humorvolle Paraphrase ein, die vorsichtige Formulierungen entschlüsselt. Er bewertet weder positiv noch negativ endgültig.",
    "id": 155
  },
  {
    "domain": "lesen_haltung",
    "question": "„Man lobt gern die Gründlichkeit der deutschen Verwaltung. Wer einmal eine Meldebescheinigung in drei Ämtern beglaubigen lassen musste, ahnt, dass Gründlichkeit auch eine Form der Selbstbeschäftigung sein kann.“\n\nWelche Haltung nimmt der Autor ein?",
    "options": {
      "A": "Er fordert die Abschaffung aller Ämter und die Übergabe der Aufgaben an Private.",
      "B": "Er preist die Verwaltung unseres Landes im Vergleich zu anderen als weltweit vorbildlich.",
      "C": "Er erklärt neutral und genau, wie Beglaubigungen in deutschen Behörden funktionieren.",
      "D": "Er relativiert ein gängiges Lob mit einem selbstironischen, kritischen Beispiel."
    },
    "answer": "D",
    "explanation": "Das Beispiel zeigt, dass das Lob auch eine negative Seite hat. Eine Abschaffung fordert der Autor nicht.",
    "id": 156
  },
  {
    "domain": "lesen_haltung",
    "question": "Welche Funktion erfüllt das Zitat im Text?\n\n„Die Ministerin sprach von ‚historischen Chancen‘. Dass dieselbe Formel schon bei drei früheren Reformen fiel, ließ sie unerwähnt.“",
    "options": {
      "A": "Es dient als Belegstelle, die der Autor anschließend kritisch einordnet.",
      "B": "Es beschreibt in knapper Form die Biografie der Ministerin und ihren politischen Werdegang.",
      "C": "Es ist die eigentliche Schlussfolgerung des Autors am Ende des gesamten Absatzes.",
      "D": "Es liefert eine genaue Definition des Wortes Reform für die weitere Diskussion."
    },
    "answer": "A",
    "explanation": "Das Zitat wird nicht übernommen, sondern durch den Zusatz relativiert. Es dient also als zu prüfende Aussage.",
    "id": 157
  },
  {
    "domain": "lesen_haltung",
    "question": "„Ich habe den Film mit hohen Erwartungen gesehen und ihn mit gemischten Gefühlen verlassen: Die Bilder sind eine Pracht, die Dialoge dagegen so hölzern, dass man sich fragt, ob wirklich jemand sie laut gelesen hat.“\n\nWelche Bewertung gibt der Kritiker ab?",
    "options": {
      "A": "Eine rein beschreibende Angabe zur Handlung ohne jede Wertung durch den Kritiker.",
      "B": "Eine durchweg begeisterte Bewertung, die dem Film uneingeschränkt höchste Qualität bescheinigt.",
      "C": "Eine zwiespältige: Lob für die Bilder, deutliche Kritik an den Dialogen.",
      "D": "Eine vernichtende Bewertung auf allen Ebenen, die vom Besuch des Films ausdrücklich abrät."
    },
    "answer": "C",
    "explanation": "Die Gegenüberstellung mit „dagegen“ ordnet Positives und Negatives. Das entspricht „gemischten Gefühlen“.",
    "id": 158
  },
  {
    "domain": "lesen_haltung",
    "question": "„Es heißt, aller Anfang sei schwer. Wer jemals versucht hat, ein Formular in einer fremden Sprache auszufüllen, weiß: Auch das Ende ist es.“\n\nWelchen Effekt hat der Autor beabsichtigt?",
    "options": {
      "A": "Er will Leser vor den typischen Fehlern beim Ausfüllen fremdsprachiger Formulare warnen.",
      "B": "Er will mit dem Sprichwort belegen, dass Anfänger bei Formularen kaum Probleme haben.",
      "C": "Er will mit einer Abwandlung des Sprichworts Humor und Verständnis erzeugen.",
      "D": "Er will Behörden dazu bewegen, Formulare künftig in mehreren Sprachen anzubieten."
    },
    "answer": "C",
    "explanation": "Die Abwandlung eines bekannten Sprichworts ist ein humorvoller Kunstgriff. Es geht um Alltagserfahrung, nicht um Beweise.",
    "id": 159
  },
  {
    "domain": "lesen_haltung",
    "question": "„Die Aktionäre zeigten sich zufrieden, die Mitarbeiter weniger. Dass beide Gruppen im selben Unternehmen arbeiten, geriet im Jubel etwas aus dem Blick.“\n\nWas kritisiert der Text?",
    "options": {
      "A": "Er lobt die Eintracht aller Beteiligten und die gelungene Zusammenarbeit im Unternehmen.",
      "B": "Er kritisiert, dass das Unternehmen im Verhältnis zu den Beschäftigten zu wenige Aktionäre hat.",
      "C": "Er beschreibt in nüchterner Weise die Aufbauorganisation und Hierarchie der Firma.",
      "D": "Er kritisiert, dass Interessen der Mitarbeiter hinter denen der Aktionäre zurückstehen."
    },
    "answer": "D",
    "explanation": "„Geriet aus dem Blick“ deutet an, dass die Mitarbeiter nicht bedacht wurden. Von Eintracht kann keine Rede sein.",
    "id": 160
  },
  {
    "domain": "lesen_haltung",
    "question": "„Dass es auch anders geht, zeigt ein kleiner Betrieb im Allgäu: Dort teilen sich vier Beschäftigte zwei Stellen, und die Krankmeldungen sind um ein Drittel gesunken. Zufall? Kaum.“\n\nWelche Funktion hat das Beispiel?",
    "options": {
      "A": "Es soll eine Alternative belegen und den Leser überzeugen.",
      "B": "Es soll den Leser vor den Risiken geteilter Stellen warnen.",
      "C": "Es soll als Ausnahme zeigen, dass solche Modelle meist scheitern.",
      "D": "Es soll die Behauptung widerlegen, dass sich Arbeit teilen lasse."
    },
    "answer": "A",
    "explanation": "„Dass es auch anders geht“ kündigt ein Gegenbeispiel an, und „Zufall? Kaum.“ verstärkt den Überzeugungsversuch.",
    "id": 161
  },
  {
    "domain": "lesen_haltung",
    "question": "„Die Geschichte der Erfindung wird meist als einsames Genie erzählt. Tatsächlich arbeiteten mindestens ein Dutzend Menschen daran, von denen kaum jemand später genannt wurde.“\n\nWas möchte der Autor erreichen?",
    "options": {
      "A": "Er will bestätigen, dass einzelne Genies ihre Erfindungen ohne Hilfe gemacht haben.",
      "B": "Er will ein verbreitetes Narrativ korrigieren und vergessene Beteiligte würdigen.",
      "C": "Er möchte die Erfindung selbst für sich und seine Forschungsgruppe beanspruchen.",
      "D": "Er möchte die Leser zu eigener Tätigkeit als Erfinder anregen und ermutigen."
    },
    "answer": "B",
    "explanation": "„Tatsächlich“ markiert die Korrektur eines Klischees. Er würdigt dadurch die vielen Beteiligten.",
    "id": 162
  },
  {
    "domain": "lesen_haltung",
    "question": "„Wer die Jugend von heute als unpolitisch bezeichnet, hat vermutlich seit Jahren keine Schule mehr betreten. Die Schülervertretungen, die ich erlebe, debattieren schärfer als mancher Stammtisch.“\n\nWelche Position vertritt der Autor?",
    "options": {
      "A": "Er verteidigt junge Menschen gegen einen pauschalen Vorwurf.",
      "B": "Er sieht in Schülervertretungen vor allem Übung für spätere Karrieren.",
      "C": "Er bestätigt den Vorwurf und bedauert die Haltung junger Menschen.",
      "D": "Er beklagt, dass es an den Schulen heute keine Schülervertretungen mehr gebe."
    },
    "answer": "A",
    "explanation": "Der Autor widerspricht dem Vorwurf mit einem Erfahrungsbeispiel. Er stellt Schüler positiv dar.",
    "id": 163
  },
  {
    "domain": "lesen_haltung",
    "question": "„Das Unternehmen hat das Wort ‚Krise‘ aus seinem Wortschatz gestrichen. Seitdem spricht es von ‚Herausforderungen‘, was die Lage nicht ändert, aber klingt, als wäre sie bewältigbar.“\n\nWas kritisiert der Autor?",
    "options": {
      "A": "Er kritisiert, dass das Unternehmen zu viele Fachwörter verwendet.",
      "B": "Er hält die neue Wortwahl für sprachlich falsch und unlogisch.",
      "C": "Er lobt die positivere Wortwahl als Zeichen eines ehrlichen Neuanfangs.",
      "D": "Er kritisiert die Verschleierung eines Problems durch Wortwahl."
    },
    "answer": "D",
    "explanation": "Der Ersatz des Wortes ändert nichts an der Lage, wie der Autor betont. Das ist Kritik an Euphemismen.",
    "id": 164
  },
  {
    "domain": "lesen_haltung",
    "question": "„So viel zum Thema Chancengleichheit: Wer in einer wohlhabenden Stadt aufwächst, hat bessere Aussichten, als sie ein Kind im Nachbarort je haben wird. Man nennt das Zufall der Geburt, und niemand scheint sich daran zu stören.“\n\nWelchen Tonfall hat der Text?",
    "options": {
      "A": "Sachlich-technisch, in der Art eines Handbuchs mit Anweisungen für den Leser.",
      "B": "Anklagend und bitter, mit einem rhetorischen Schlusssatz.",
      "C": "Schwärmerisch und idealistisch, mit viel Hoffnung auf eine baldige Lösung.",
      "D": "Humorvoll und unbeschwert, wie eine leichte Plauderei über das Thema Chancengleichheit."
    },
    "answer": "B",
    "explanation": "„So viel zum Thema“ und „niemand scheint sich zu stören“ sind klagend. Der Ton ist bitter, nicht heiter.",
    "id": 165
  },
  {
    "domain": "lesen_haltung",
    "question": "„Dass die Regierung die Zahlen für ‚stabil‘ hält, ist ihr gutes Recht. Dass sie dieselben Zahlen vor einem Jahr als ‚alarmierend‘ bezeichnete, sollte uns nicht entgehen.“\n\nWas will der Autor zeigen?",
    "options": {
      "A": "Dass die Regierung bei ihrer Arbeit wissenschaftlich korrekt und neutral vorgeht.",
      "B": "Dass die Regierung dieselben Daten je nach Interesse verschieden deutet.",
      "C": "Dass Zahlen bedeutungslos sind und für politische Urteile nicht taugen.",
      "D": "Dass sich die Zahlen im Laufe des Jahres tatsächlich nicht verändert haben."
    },
    "answer": "B",
    "explanation": "Der Widerspruch zwischen früher und heute entlarvt das wechselnde Urteil. Der Autor kritisiert also Interessenbezogenheit.",
    "id": 166
  },
  {
    "domain": "lesen_haltung",
    "question": "„Er sprach leise, aber seine Worte hallten nach. Niemand im Saal hatte ihm so viel Entschlossenheit zugetraut.“\n\nWelche Wirkung beschreibt der Text?",
    "options": {
      "A": "Die offene Kritik der Zuhörer an der Lautstärke und am Tonfall des Redners.",
      "B": "Die Gleichgültigkeit der Zuhörer gegenüber dem Redner und seinem Anliegen.",
      "C": "Eine peinliche Unsicherheit des Sprechers, die im ganzen Saal sofort bemerkt wurde.",
      "D": "Eine überraschende Autorität des Sprechers, die Respekt weckt."
    },
    "answer": "D",
    "explanation": "Der Kontrast zwischen leiser Stimme und starker Wirkung zeigt Autorität. Das Publikum ist beeindruckt.",
    "id": 167
  },
  {
    "domain": "lesen_haltung",
    "question": "„Die Beteiligten bestreiten, dass es einen Zusammenhang gibt. Das ist verständlich. Weniger verständlich ist, dass sie bis heute keine plausible Alternative angeboten haben.“\n\nWie ist die Haltung des Autors?",
    "options": {
      "A": "Er zeigt Verständnis für das Dementi, fordert aber eine überzeugende Erklärung.",
      "B": "Er hält das Dementi für überzeugend und verlangt keine weitere Erklärung mehr.",
      "C": "Er bezeichnet die Frage nach einem Zusammenhang als irrelevant und überflüssig.",
      "D": "Er unterstellt den Beteiligten ohne Begründung, dass sie bewusst die Unwahrheit sagen."
    },
    "answer": "A",
    "explanation": "Der Autor erkennt das Interesse an, bemängelt aber das Fehlen einer Alternative. Das ist abwägend und fordernd.",
    "id": 168
  },
  {
    "question": "Im Text fehlt ein Satz: „Die Stadt will den Autoverkehr im Zentrum senken. [___] Deshalb wurden die ersten Parkplätze bereits in Fahrradstellplätze umgewandelt.“ Welcher Satz passt in die Lücke?",
    "options": {
      "A": "Dazu plant sie vor allem neue Tiefgaragen und breitere Straßen im Zentrum.",
      "B": "Dazu setzt sie vor allem auf den Ausbau des öffentlichen Nahverkehrs und sichere Radwege.",
      "C": "Der Ausbau der Radwege ist in anderen Städten bereits weiter vorangeschritten.",
      "D": "Viele Pendler fahren allerdings täglich mit dem Auto aus dem Umland ins Zentrum."
    },
    "answer": "B",
    "explanation": "Der gesuchte Satz muss das Ziel (weniger Autoverkehr) aufgreifen und Maßnahmen nennen, auf die sich das „Deshalb“ im Folgesatz bezieht. Die anderen Sätze nennen gegenläufige Maßnahmen oder Nebenaspekte und liefern keinen Grund für die Umwandlung der Parkplätze.",
    "domain": "lesen_kohaerenz",
    "id": 169
  },
  {
    "question": "„Forscher haben ein neues Verfahren zur Wasseraufbereitung entwickelt. [___] Das wirkt sich vor allem in trockenen Regionen positiv aus.“ Welcher Satz stellt den Bezug für „Das“ her?",
    "options": {
      "A": "Es wurde in einem Labor der Universität über mehrere Jahre hinweg entwickelt.",
      "B": "Es benötigt etwa ein Drittel weniger Energie als herkömmliche Filteranlagen.",
      "C": "Es wurde zunächst an einem Fluss in Norddeutschland getestet und bewertet.",
      "D": "Es wird derzeit von mehreren Studierenden in Projektseminaren weiter untersucht."
    },
    "answer": "B",
    "explanation": "„Das“ verweist auf einen Sachverhalt, der sich positiv auswirken kann. Nur die Energieersparnis ist eine Eigenschaft des neuen Verfahrens, die für trockene Regionen relevant ist. Die übrigen Sätze haben keinen inhaltlichen Anschluss an die Wirkung.",
    "domain": "lesen_kohaerenz",
    "id": 170
  },
  {
    "question": "Welche Reihenfolge ergibt einen kohärenten Text? (1) Deshalb verzichten immer mehr Unternehmen auf feste Arbeitszeiten. (2) Die Erwartungen der Beschäftigten an ihren Arbeitsalltag haben sich stark verändert. (3) Sie wünschen sich vor allem mehr Selbstbestimmung. (4) Das gilt besonders für jüngere Fachkräfte.",
    "options": {
      "A": "2-1-4-3",
      "B": "4-2-1-3",
      "C": "2-4-3-1",
      "D": "3-2-1-4"
    },
    "answer": "C",
    "explanation": "Der Text beginnt mit der allgemeinen Aussage über veränderte Erwartungen. „Das gilt besonders“ präzisiert diese Aussage, „Sie“ greift die Beschäftigten auf, und „Deshalb“ zieht erst am Ende die Konsequenz. In den anderen Folgen fehlt dem Pronomen oder dem Konnektor sein Bezugspunkt.",
    "domain": "lesen_kohaerenz",
    "id": 171
  },
  {
    "question": "In welcher Funktion steht das Wort „dabei“ im Satz: „Das Unternehmen testet einen Roboter für die Lagerlogistik; dabei werden auch Datenschutzfragen geprüft“?",
    "options": {
      "A": "Es kündigt eine neue Aussage ohne Bezug zum ersten Satzteil an.",
      "B": "Es verweist auf den im ersten Satzteil genannten Testvorgang zurück.",
      "C": "Es ersetzt das Subjekt des ersten Satzteils durch ein Pronomen im Dativ.",
      "D": "Es drückt aus, dass der Test gleichzeitig an mehreren Orten stattfinden soll."
    },
    "answer": "B",
    "explanation": "„Dabei“ ist ein Pronominaladverb und greift den Inhalt des vorangehenden Satzteils (den Test) auf. Es sorgt so für Kohärenz. Es ist kein Subjekt und sagt nichts über verschiedene Orte aus.",
    "domain": "lesen_kohaerenz",
    "id": 172
  },
  {
    "question": "Welcher Satz gehört thematisch NICHT in einen Absatz über die Vorteile des Homeoffice? (1) Beschäftigte sparen Fahrzeit. (2) Viele erleben mehr Ruhe beim konzentrierten Arbeiten. (3) Die Arbeitslosenquote lag im Mai bundesweit bei etwa sechs Prozent. (4) Familie und Beruf lassen sich oft besser vereinbaren.",
    "options": {
      "A": "Beschäftigte sparen Fahrzeit und Kosten für das Pendeln.",
      "B": "Viele erleben mehr Ruhe beim konzentrierten Arbeiten.",
      "C": "Die Arbeitslosenquote lag im Mai bundesweit bei etwa sechs Prozent.",
      "D": "Familie und Beruf lassen sich oft besser miteinander vereinbaren und planen."
    },
    "answer": "C",
    "explanation": "Drei Sätze nennen konkrete Vorteile des Homeoffice. Der Satz zur Arbeitslosenquote behandelt ein anderes Thema und unterbricht die Argumentation, ohne sie zu stützen.",
    "domain": "lesen_kohaerenz",
    "id": 173
  },
  {
    "question": "„Der Autor kritisiert die geplante Reform scharf. [___] Seine Kritik stützt er auf drei Gutachten.“ Welcher Satz sichert den besten Anschluss an den dritten Satz?",
    "options": {
      "A": "Sie sei nach seiner Ansicht weder finanzierbar noch rechtlich sauber umgesetzt.",
      "B": "Er hält die Reform für sinnvoll, bemängelt aber einzelne Formulierungen.",
      "C": "Die Reform soll nach Ansicht der Regierung vor allem Bürokratie abbauen.",
      "D": "Kritik an Reformen wird in der Politik oft als Profilierung der Opposition gedeutet."
    },
    "answer": "A",
    "explanation": "„Seine Kritik“ erfordert, dass vorher eine konkrete Kritik formuliert wurde. Der erste Satz liefert nur das Verb „kritisiert“; der passende Satz führt den Inhalt dieser Kritik aus. Die anderen Optionen widersprechen der scharfen Kritik, geben die Regierungsposition wieder oder bleiben allgemein.",
    "domain": "lesen_kohaerenz",
    "id": 174
  },
  {
    "question": "Welche Funktion hat das Demonstrativpronomen „dieser“ im Satz: „Der Verband forderte eine Anpassung der Fristen. Dieser Forderung kam das Ministerium nach.“?",
    "options": {
      "A": "Es bezeichnet den Verband als Subjekt des zweiten Satzes.",
      "B": "Es leitet einen Nebensatz ein, der die Fristen näher beschreibt.",
      "C": "Es kündigt eine Aussage an, die erst im folgenden Absatz erklärt wird.",
      "D": "Es nimmt das Substantiv „Forderung“ aus dem Vorgängersatz wieder auf."
    },
    "answer": "D",
    "explanation": "Die Wiederaufnahme „Dieser Forderung“ bezieht sich auf „eine Anpassung der Fristen“, genauer auf das Nomen „Forderung“ im Dativ. Es ist ein Rückverweis, keine Ankündigung und kein Nebensatzbeginn.",
    "domain": "lesen_kohaerenz",
    "id": 175
  },
  {
    "question": "Welcher Satz schließt die Lücke am besten? „Anfangs lehnten viele Anwohner den neuen Windpark ab. [___] Inzwischen überwiegt die Zustimmung deutlich.“",
    "options": {
      "A": "Sie sahen darin eine Chance für neue Arbeitsplätze und günstigeren Strom.",
      "B": "Sie fürchteten Lärm, einen Wertverlust ihrer Häuser und eine Verschandelung der Landschaft.",
      "C": "Der Bau verzögerte sich mehrfach, weil Genehmigungen fehlten und Gutachten ausstanden.",
      "D": "Die Gemeinde hatte den Standort zuvor für ein Gewerbegebiet vorgesehen und beworben."
    },
    "answer": "B",
    "explanation": "Der Gegensatz „Anfangs … Inzwischen“ verlangt, dass in der Lücke die Gründe der anfänglichen Ablehnung stehen. Nur dieser Satz erläutert diese Ablehnung; die anderen nennen Gründe für Zustimmung, Bauverzögerungen oder Standortgeschichte.",
    "domain": "lesen_kohaerenz",
    "id": 176
  },
  {
    "question": "Welche Reihenfolge der Sätze ist stimmig? (1) Das Ergebnis überraschte selbst die Fachleute. (2) Ein Forschungsteam untersuchte über drei Jahre das Verhalten von Bienen in Städten. (3) Die Tiere fanden dort mehr Nahrung als auf dem Land. (4) Dazu hatten die Forscher über hundert Standorte ausgewertet.",
    "options": {
      "A": "2-4-3-1",
      "B": "2-3-4-1",
      "C": "1-2-3-4",
      "D": "4-2-1-3"
    },
    "answer": "A",
    "explanation": "Der Text beginnt mit der Einführung der Untersuchung. „Dazu“ erläutert die Methode, danach folgt der Befund, und „Das Ergebnis“ bewertet ihn. Der Satz mit „Ergebnis“ kann nicht vor dem Befund stehen, den er kommentiert.",
    "domain": "lesen_kohaerenz",
    "id": 177
  },
  {
    "question": "„Viele Jugendliche nutzen soziale Netzwerke täglich mehrere Stunden. [___] Eltern sehen diese Entwicklung deshalb zunehmend kritisch.“ Welcher Satz passt, damit „deshalb“ eine Begründung bekommt?",
    "options": {
      "A": "Die Nutzungsdauer ist seit einigen Jahren bei Jugendlichen leicht rückläufig.",
      "B": "Studien verbinden hohen Konsum mit Schlafmangel und Konzentrationsproblemen in der Schule.",
      "C": "Viele Jugendliche nutzen die Netzwerke vor allem, um mit Freunden in Kontakt zu bleiben.",
      "D": "Die Plattformen verdienen ihr Geld vor allem mit Werbung und Datenhandel."
    },
    "answer": "B",
    "explanation": "„Deshalb“ im Folgesatz erfordert einen vorangehenden Grund für die kritische Sicht der Eltern. Das leisten die negativen Folgen für Schlaf und Konzentration. Die übrigen Sätze geben rückläufige Zahlen, harmlose Nutzungsmotive oder Geschäftsmodelle, aber keinen Grund für die Sorge der Eltern.",
    "domain": "lesen_kohaerenz",
    "id": 178
  },
  {
    "question": "Welches Mittel sorgt im folgenden Auszug vor allem für Kohärenz? „Die Gemeinde plant ein neues Schwimmbad. Das Vorhaben kostet rund acht Millionen Euro. Die Summe soll zur Hälfte das Land tragen.“",
    "options": {
      "A": "Mehrfache Verwendung desselben Konnektors zu Beginn jedes Satzes.",
      "B": "Durchgehender Gebrauch des Konjunktivs I als Zeichen der indirekten Rede.",
      "C": "Aufzählung von Adjektiven, die das Schwimmbad bewerten und beschreiben.",
      "D": "Wiederaufnahme durch Substantive mit anderem Wortlaut (Vorhaben, Summe)."
    },
    "answer": "D",
    "explanation": "„Das Vorhaben“ greift „ein neues Schwimmbad“ auf, „die Summe“ greift „acht Millionen Euro“ auf. Solche Wiederaufnahmen mit Synonymen oder Oberbegriffen verknüpfen die Sätze. Konnektoren, Konjunktiv I oder Adjektive kommen im Auszug nicht vor.",
    "domain": "lesen_kohaerenz",
    "id": 179
  },
  {
    "question": "Ein Absatz beginnt mit: „Die Digitalisierung verändert den Alltag der Pflegekräfte.“ Welcher Folgesatz ist inhaltlich am besten angeschlossen?",
    "options": {
      "A": "So klagen viele Pflegekräfte seit Jahren über zu niedrige Löhne und Schichtdienst.",
      "B": "Dennoch bleiben Pflegeheime in Deutschland überwiegend in privater Trägerschaft.",
      "C": "So dokumentieren viele Stationen Pflegemaßnahmen inzwischen per Tablet statt auf Papier.",
      "D": "Deshalb müssen Pflegekräfte vor Berufsbeginn eine Zusatzausbildung in Informatik absolvieren."
    },
    "answer": "C",
    "explanation": "Der erste Satz stellt eine These auf, die der Folgesatz mit einem konkreten Beispiel belegen soll („So …“). Die anderen Sätze behandeln Löhne, Trägerschaft oder Ausbildungsfragen und belegen die These nicht.",
    "domain": "lesen_kohaerenz",
    "id": 180
  },
  {
    "question": "Welcher Konnektor passt in den Text? „Der Plan ist ehrgeizig. [___] ist er finanzierbar, weil das Land Fördermittel zugesagt hat.“",
    "options": {
      "A": "Folglich",
      "B": "Außerdem",
      "C": "Nämlich",
      "D": "Dennoch"
    },
    "answer": "D",
    "explanation": "Der Satz stellt einen Gegensatz her: Trotz des ehrgeizigen Plans ist er finanzierbar. „Dennoch“ drückt diese Konzession aus. „Folglich“ wäre eine Folge, „außerdem“ eine bloße Addition, „nämlich“ eine Begründung, die hier nicht gemeint ist.",
    "domain": "lesen_kohaerenz",
    "id": 181
  },
  {
    "question": "„Frau Kramer leitet seit Jahren die Forschungsabteilung. [___] Sie hat dort ein internationales Team aufgebaut.“ Welcher Satz verstärkt den Zusammenhang am besten?",
    "options": {
      "A": "Ihre Arbeit wird in der Branche hoch geschätzt und regelmäßig ausgezeichnet.",
      "B": "Die Abteilung beschäftigt derzeit etwa vierzig Personen an zwei Standorten.",
      "C": "Das Budget der Abteilung wurde in den vergangenen Jahren mehrfach gekürzt.",
      "D": "Frau Kramer hat vor ihrer Tätigkeit in Hamburg und Zürich studiert."
    },
    "answer": "A",
    "explanation": "Der erste und der letzte Satz handeln von Frau Kramers Tätigkeit und Leistung. Ein Satz über ihre Arbeit und deren Ansehen bildet die Brücke. Mitarbeiterzahl, Budget und Studienorte sagen nichts über die Wertschätzung ihrer Arbeit aus.",
    "domain": "lesen_kohaerenz",
    "id": 182
  },
  {
    "question": "Was leistet das Wort „hierfür“ im Satz: „Die Stadt braucht mehr Wohnungen. Hierfür müssen leerstehende Gebäude umgenutzt werden“?",
    "options": {
      "A": "Es verweist auf den Zweck, der im vorangehenden Satz genannt wird.",
      "B": "Es bezeichnet einen Zeitpunkt, der im nachfolgenden Satz erst genannt wird.",
      "C": "Es ersetzt das Subjekt „die Stadt“ durch ein neutrales Pronomen.",
      "D": "Es schränkt die Aussage des ersten Satzes auf einen Einzelfall ein."
    },
    "answer": "A",
    "explanation": "„Hierfür“ ist ein Pronominaladverb mit finalem Sinn: Zum Zweck von „mehr Wohnungen“. Es ist ein Rückverweis, kein Zeitadverb und kein Subjektersatz.",
    "domain": "lesen_kohaerenz",
    "id": 183
  },
  {
    "question": "Welche Version des Satzes verwendet die Wiederaufnahme sprachlich am elegantesten? Ausgangspunkt: „Die Regierung hat ein Gesetz beschlossen. Das Gesetz soll Mieter schützen.“",
    "options": {
      "A": "Die Regierung hat ein Gesetz beschlossen. Es soll Mieter schützen.",
      "B": "Die Regierung hat ein Gesetz beschlossen. Das beschlossene Gesetz der Regierung soll Mieter schützen.",
      "C": "Die Regierung hat ein Gesetz beschlossen. Die Regierung will damit die Gesetze für Mieter verändern.",
      "D": "Die Regierung hat ein Gesetz beschlossen. Ein Gesetz soll Mieter schützen, das beschlossen wurde."
    },
    "answer": "A",
    "explanation": "Das Pronomen „Es“ vermeidet die unnötige Wiederholung und knüpft eng an das Vorgängersatz-Objekt an. Die anderen Varianten wiederholen Wörter schwerfällig oder verändern die Information.",
    "domain": "lesen_kohaerenz",
    "id": 184
  },
  {
    "question": "Ein Leser soll drei Absätze ordnen. Absatz A beginnt mit „Zunächst“, Absatz B mit „Schließlich“, Absatz C mit „Darüber hinaus“. Welche Reihenfolge ist daher am wahrscheinlichsten?",
    "options": {
      "A": "A-C-B",
      "B": "B-A-C",
      "C": "C-B-A",
      "D": "A-B-C"
    },
    "answer": "A",
    "explanation": "„Zunächst“ eröffnet, „darüber hinaus“ führt weiter, „schließlich“ schließt die Aufzählung ab. Die Textstruktur folgt also A, C, B. Eine Folge mit „schließlich“ davor wäre widersprüchlich.",
    "domain": "lesen_kohaerenz",
    "id": 185
  },
  {
    "question": "Welcher Satz bildet den besten Schluss für einen Kommentar, der zuvor vor einer vorschnellen Einführung der Tempo-30-Zone warnt?",
    "options": {
      "A": "Eine gründliche Prüfung der Folgen wäre daher sinnvoller als schnelle Beschlüsse.",
      "B": "Tempo 30 gilt in Deutschland in vielen Wohngebieten seit Jahrzehnten ohne Probleme.",
      "C": "Die Zahl der Radfahrer hat in der Stadt während der Pandemiezeit sprunghaft zugenommen.",
      "D": "Autos sind in Deutschland ein wichtiger Teil der Industrie und beschäftigen viele Menschen."
    },
    "answer": "A",
    "explanation": "Ein Schluss sollte die Warnung aufgreifen und die Konsequenz benennen. „Daher“ zieht die Folgerung aus der Kritik. Die anderen Sätze widersprechen dem Tenor oder führen neue Themen ein.",
    "domain": "lesen_kohaerenz",
    "id": 186
  },
  {
    "question": "„Ein Teil der Belegschaft arbeitet bereits im Schichtbetrieb. [___] Das erschwert die Abstimmung zwischen den Abteilungen.“ Welcher Satz passt, damit „Das“ eindeutig bezogen ist?",
    "options": {
      "A": "Die Schichtzulagen wurden im letzten Jahr tariflich neu geregelt.",
      "B": "Die Geschäftsführung plant, den Schichtbetrieb im nächsten Jahr auszuweiten.",
      "C": "Die übrigen Beschäftigten kommen erst am späten Vormittag ins Büro.",
      "D": "Der Betriebsrat verhandelt derzeit über neue Regeln für die Schichtübergabe."
    },
    "answer": "C",
    "explanation": "„Das“ muss einen Zustand bezeichnen, der Abstimmungsprobleme verursacht. Unterschiedliche Arbeitszeiten erfüllen diese Anforderung. Schichtzulagen, Ausbaupläne und Verhandlungen des Betriebsrats nennen keinen Zustand, der die Abstimmung erschwert.",
    "domain": "lesen_kohaerenz",
    "id": 187
  },
  {
    "question": "Welche Aussage über „Thema-Rhema-Progression“ trifft zu?",
    "options": {
      "A": "Das Thema steht meist am Satzende und trägt die neue Information.",
      "B": "Das Rhema eines Satzes wird im nächsten Satz oft zum Thema.",
      "C": "Das Rhema ist das Subjekt und wird von Satz zu Satz wiederholt.",
      "D": "Thema und Rhema fallen bei Fachtexten meist zusammen."
    },
    "answer": "B",
    "explanation": "Beim linearen Progressionstyp wird die neue Information (Rhema) im nächsten Satz zum Ausgangspunkt (Thema). Das Thema ist die bekannte, das Rhema die neue Information. Eine Gleichsetzung beider ist falsch.",
    "domain": "lesen_kohaerenz",
    "id": 188
  },
  {
    "question": "Wo ist das Pronomen „sie“ im Satz eindeutig? Kennzeichnen Sie die Variante, die KEINE Verwechslung zulässt.",
    "options": {
      "A": "Die Ärztin informierte die Patientin, damit sie rechtzeitig zur Kontrolle kommt.",
      "B": "Die Ärztin sprach mit der Patientin, weil sie sich geirrt hatte.",
      "C": "Die Ärztin informierte die Patientin, damit diese rechtzeitig zur Kontrolle kommt.",
      "D": "Die Ärztin rief die Patientin an und sagte, sie sei zu spät."
    },
    "answer": "C",
    "explanation": "„Diese“ verweist im Gegensatz zu „sie“ auf das zuletzt genannte Substantiv und macht den Bezug eindeutig. In den übrigen Beispielen ist offen, ob „sie“ die Ärztin oder die Patientin meint.",
    "domain": "lesen_kohaerenz",
    "id": 189
  },
  {
    "question": "„Die Messergebnisse weichen deutlich voneinander ab. [___] Eine erneute Messung wurde daher angeordnet.“ Welcher Satz begründet das „daher“ am besten?",
    "options": {
      "A": "Die Abweichungen sind bei früheren Messungen ähnlich klein ausgefallen.",
      "B": "Die Messgeräte wurden im vergangenen Jahr turnusgemäß gewartet und kalibriert.",
      "C": "Die Abweichung liegt mit zwölf Prozent über der zulässigen Toleranz.",
      "D": "Die Ergebnisse sollen im nächsten Monat in einem Bericht veröffentlicht werden."
    },
    "answer": "C",
    "explanation": "„Daher“ braucht eine Begründung für die Anordnung einer neuen Messung. Eine Abweichung über der Toleranz ist ein solcher Grund. Die anderen Sätze nennen frühere Messungen, Gerätewartung oder Veröffentlichung, aber keinen Grund für eine erneute Messung.",
    "domain": "lesen_kohaerenz",
    "id": 190
  },
  {
    "question": "Welche Sätze bilden eine sinnvolle zweiteilige Argumentation? Ausgangsthese: „Das Fahrrad ist im Stadtverkehr oft schneller als das Auto.“",
    "options": {
      "A": "Zum einen kostet Parken viel Geld, zum anderen steigen die Spritpreise.",
      "B": "Zwar ist das Fahrrad umweltfreundlich, doch Autos bieten mehr Gepäckraum.",
      "C": "Zum einen ist Radfahren gesund, zum anderen senkt es die Lärmbelastung.",
      "D": "Zum einen entfällt die Parkplatzsuche, zum anderen umgeht man Staus."
    },
    "answer": "D",
    "explanation": "Beide Argumente der richtigen Antwort stützen die These „schneller“. In den anderen Varianten passen die Argumente nicht zur Aussage oder widersprechen ihr.",
    "domain": "lesen_kohaerenz",
    "id": 191
  },
  {
    "question": "„Der Entwurf stieß auf geteilte Resonanz. [___] Andere hielten ihn für unausgereift.“ Welcher Satz leitet den Kontrast ein?",
    "options": {
      "A": "Einige Fachleute kritisierten vor allem die fehlende Struktur des Entwurfs.",
      "B": "Die Resonanz fiel bei den Fachverbänden insgesamt deutlich zurückhaltend aus.",
      "C": "Die meisten Fraktionen hatten sich vorab auf eine gemeinsame Linie festgelegt.",
      "D": "Einige Fachleute lobten vor allem die klare Struktur und die praxisnahe Sprache."
    },
    "answer": "D",
    "explanation": "„Andere“ im letzten Satz setzt eine Gruppe voraus, die vorher mit „Einige“ genannt wurde. Der passende Satz liefert die positive Seite der geteilten Resonanz.",
    "domain": "lesen_kohaerenz",
    "id": 192
  },
  {
    "question": "Welcher Textbaustein enthält ein Kohärenzproblem? „Die Firma baut ein neues Werk in Sachsen. Die Region verzeichnet seit Jahren Bevölkerungsrückgang. Außerdem haben viele Schüler Spaß an Mathematik.“",
    "options": {
      "A": "Der erste Satz enthält keinen Konnektor und ist deshalb unvollständig.",
      "B": "Der zweite Satz verwendet ein Pronomen ohne erkennbares Bezugswort.",
      "C": "Alle Sätze stehen im Präsens, was in Texten zu Monotonie führt.",
      "D": "Der dritte Satz steht ohne erkennbaren Bezug zum Thema Werk und Region."
    },
    "answer": "D",
    "explanation": "„Außerdem“ kündigt eine Ergänzung zum Thema an, doch die Aussage über Mathematik-Spaß hat keinen Bezug zu Werk und Region. Dadurch bricht die Kohärenz.",
    "domain": "lesen_kohaerenz",
    "id": 193
  },
  {
    "question": "Welche Funktion hat die Phrase „mit anderen Worten“ in einem Text?",
    "options": {
      "A": "Sie kündigt einen Gegensatz zur vorigen Aussage an.",
      "B": "Sie leitet eine Umformulierung des zuvor Gesagten ein.",
      "C": "Sie begründet eine vorher genannte Behauptung ausführlich.",
      "D": "Sie nennt ein Beispiel für den Inhalt des vorigen Absatzes."
    },
    "answer": "B",
    "explanation": "„Mit anderen Worten“ ist ein Paraphrase-Signal: Derselbe Inhalt wird anders ausgedrückt. Ein Gegensatz würde mit „dagegen“, ein Beispiel mit „zum Beispiel“ eingeleitet.",
    "domain": "lesen_kohaerenz",
    "id": 194
  },
  {
    "question": "„Die Regionalbahn fährt ab Dezember seltener. [___] Pendler müssen sich daher auf längere Wartezeiten einstellen.“ Welcher Satz ist stimmig?",
    "options": {
      "A": "Die Züge verkehren künftig im Zwanzig-Minuten-Takt und halten an allen Bahnhöfen.",
      "B": "Die Fahrzeiten verkürzen sich durch den Wegfall einiger Halte um mehrere Minuten.",
      "C": "Die Bahn setzt auf der Strecke ab Dezember zusätzliche Züge am Wochenende ein.",
      "D": "Statt im Zwanzig-Minuten-Takt verkehren die Züge nur noch alle vierzig Minuten."
    },
    "answer": "D",
    "explanation": "„Daher“ im Folgesatz benötigt eine konkrete Änderung des Takts als Ursache für längere Wartezeiten. Nur die Taktverlängerung erklärt die Folge.",
    "domain": "lesen_kohaerenz",
    "id": 195
  },
  {
    "question": "Welcher Satz fasst einen Absatz über Vor- und Nachteile der Vier-Tage-Woche am besten zusammen?",
    "options": {
      "A": "Die Vier-Tage-Woche wird in Betrieben mit Schichtarbeit häufiger diskutiert als in Büros.",
      "B": "Insgesamt überwiegen in vielen Betrieben die Vorteile, sofern Aufgaben klug verteilt werden.",
      "C": "Die Vier-Tage-Woche wurde in Island, Spanien und Großbritannien getestet.",
      "D": "Einzelne Betriebe berichten von Anlaufschwierigkeiten bei der Umstellung auf neue Arbeitszeiten."
    },
    "answer": "B",
    "explanation": "Eine Zusammenfassung bewertet das Gesagte und bringt Vor- und Nachteile auf einen Nenner. Die anderen Sätze bieten nur Fakten oder Nebenaspekte ohne Bilanz.",
    "domain": "lesen_kohaerenz",
    "id": 196
  },
  {
    "question": "Ein Satz soll mit einem Rückverweis beginnen. Welche Eröffnung ist grammatisch und inhaltlich korrekt? „Der Verein sucht neue Mitglieder. [___] wirbt er in Schulen und Betrieben.“",
    "options": {
      "A": "Dazwischen",
      "B": "Daran",
      "C": "Dafür",
      "D": "Davon"
    },
    "answer": "C",
    "explanation": "„Dafür“ drückt den Zweck aus: Zu diesem Zweck wirbt der Verein. „Davon“, „daran“ und „dazwischen“ passen zu keinem Verb im Satz.",
    "domain": "lesen_kohaerenz",
    "id": 197
  },
  {
    "question": "„Ihre Studie zeigt, dass Bewegung die Konzentration steigert. [___] Beim Lernen empfiehlt sie deshalb kurze Pausen mit Gymnastik.“ Welcher Satz verbindet beide Aussagen sinnvoll?",
    "options": {
      "A": "Schon zehn Minuten Spaziergang genügten, um die Aufmerksamkeit spürbar zu erhöhen.",
      "B": "Die Autorin hat die Teilnehmer ihrer Studie vor allem aus Studierenden ausgewählt.",
      "C": "Viele Schulen planen, die Pausen zu verkürzen, um mehr Unterricht zu ermöglichen.",
      "D": "Konzentration lässt bei Erwachsenen nach etwa neunzig Minuten Arbeit erfahrungsgemäß nach."
    },
    "answer": "A",
    "explanation": "„Deshalb“ im Schlusssatz stützt sich auf einen konkreten Befund zur Wirkung kurzer Bewegung. Die anderen Sätze liefern keinen solchen Befund.",
    "domain": "lesen_kohaerenz",
    "id": 198
  },
  {
    "question": "Welches Wort ist ein Textverweis nach vorn (Kataphora)? Wählen Sie den Satz.",
    "options": {
      "A": "Die Preise steigen, und das ist bekannt.",
      "B": "Darüber wurde gestern ausführlich berichtet.",
      "C": "Folgendes steht fest: Die Preise werden steigen.",
      "D": "Sie wissen es bereits, oder?"
    },
    "answer": "C",
    "explanation": "„Folgendes“ kündigt die nachfolgende Aussage an und weist damit nach vorn. Die anderen Beispiele verweisen auf bereits Gesagtes oder bleiben unbestimmt.",
    "domain": "lesen_kohaerenz",
    "id": 199
  },
  {
    "question": "„Die Gemeinde möchte die Ortsmitte beleben. [___] Zum Auftakt ist ein Wochenmarkt jeden Samstag vorgesehen.“ Welcher Satz schließt die Lücke?",
    "options": {
      "A": "Dazu sollen leerstehende Läden günstig an Gründer vermietet werden.",
      "B": "Dazu sollen die Parkgebühren in der Ortsmitte im nächsten Jahr deutlich steigen.",
      "C": "Dazu hat der Gemeinderat im vergangenen Jahr einen neuen Haushaltsplan beschlossen.",
      "D": "Dafür wurden bereits mehrere Bauplätze am Ortsrand an Familien verkauft."
    },
    "answer": "A",
    "explanation": "Der Satz muss Maßnahmen zur Belebung nennen, auf die sich „Zum Auftakt“ sinnvoll bezieht. Die Vermietung an Gründer ist eine solche Maßnahme. Die anderen Sätze nennen Gebühren, Haushaltsbeschlüsse oder Bauplätze, die die Ortsmitte nicht beleben.",
    "domain": "lesen_kohaerenz",
    "id": 200
  },
  {
    "question": "Welche Funktion hat „Zwar … aber“ in einem Argumentationstext?",
    "options": {
      "A": "Es nennt zwei gleichwertige Argumente und verbindet sie additiv, ohne Gewichtung.",
      "B": "Es drückt eine Bedingung aus, die für das Argument erfüllt sein muss.",
      "C": "Es räumt einen Einwand ein und stellt ihm die eigene Position entgegen.",
      "D": "Es gibt die zeitliche Abfolge zweier Ereignisse in einer Erzählung an."
    },
    "answer": "C",
    "explanation": "Mit „zwar“ wird etwas zugestanden, mit „aber“ folgt die eigene Position (Konzession). Additive, konditionale oder temporale Verknüpfungen werden mit anderen Wörtern gebildet.",
    "domain": "lesen_kohaerenz",
    "id": 201
  },
  {
    "question": "Welcher Satz gehört an den Anfang eines Textes über ein neues Mobilitätskonzept? (1) Sie erfordert allerdings hohe Investitionen. (2) Das Konzept bündelt Bus, Bahn und Leihräder in einer App. (3) Viele Städte prüfen derzeit, ob sich eine Umsetzung lohnt. (4) Damit sollen Wege einfacher geplant werden.",
    "options": {
      "A": "Das Konzept bündelt Bus, Bahn und Leihräder in einer App.",
      "B": "Sie erfordert allerdings hohe Investitionen.",
      "C": "Viele Städte prüfen derzeit, ob sich eine Umsetzung lohnt.",
      "D": "Damit sollen Wege einfacher geplant werden."
    },
    "answer": "A",
    "explanation": "Der erste Satz muss das Thema einführen. „Sie“, „Damit“ und „Umsetzung“ verweisen alle auf etwas Vorangegangenes und können deshalb nicht am Anfang stehen.",
    "domain": "lesen_kohaerenz",
    "id": 202
  },
  {
    "question": "In welchem Satz ist der Bezug des Relativpronomens eindeutig und damit der Text kohärent?",
    "options": {
      "A": "Er sprach mit dem Leiter der Abteilung, der seine Mitarbeiterin lobte, die er einstellte.",
      "B": "Er sprach mit der Leiterin der Abteilung, die für den Einkauf zuständig ist.",
      "C": "Er sprach mit dem Vertreter der Firma, dessen Frau, die ihn begleitete, es erwähnte.",
      "D": "Er sprach mit dem Sohn des Direktors, der ihm gestern sein Büro zeigte."
    },
    "answer": "B",
    "explanation": "In diesem Satz verweist „die“ eindeutig auf „Leiterin“. In den anderen Sätzen ist der Bezug unklar oder der Satz überladen.",
    "domain": "lesen_kohaerenz",
    "id": 203
  },
  {
    "question": "„Der Bericht benennt drei Ursachen für den Rückgang. [___] Die zweite Ursache betrifft die Konkurrenz aus dem Ausland.“ Welcher Satz leitet richtig ein?",
    "options": {
      "A": "Der Rückgang ist zwar bedauerlich, aber kaum überraschend gekommen.",
      "B": "Eine Ursache liegt in den hohen Energiepreisen, die ebenfalls steigen.",
      "C": "Die erste Ursache ist die schwächere Nachfrage auf dem Binnenmarkt.",
      "D": "Der Bericht wurde von einer unabhängigen Kommission im Auftrag der Regierung erstellt."
    },
    "answer": "C",
    "explanation": "„Die zweite Ursache“ setzt eine erste voraus, und der erste Satz kündigt drei an. Nur dieser Satz zählt die erste Ursache ausdrücklich auf.",
    "domain": "lesen_kohaerenz",
    "id": 204
  },
  {
    "question": "Welcher Absatzanfang signalisiert einen thematischen Wechsel?",
    "options": {
      "A": "Dieser Aspekt wurde bereits im ersten Absatz erwähnt.",
      "B": "Dennoch bleibt festzuhalten, dass das Projekt gescheitert ist.",
      "C": "Ein weiterer Aspekt betrifft die Finanzierung des Projekts.",
      "D": "Damit ist der Beweis für die obige These erbracht."
    },
    "answer": "C",
    "explanation": "„Ein weiterer Aspekt“ eröffnet einen neuen Gesichtspunkt. Die übrigen Anfänge greifen Vorheriges auf oder ziehen ein Fazit.",
    "domain": "lesen_kohaerenz",
    "id": 205
  },
  {
    "question": "Welcher Satz passt NICHT in den Absatz? „Die Stadtbibliothek verlängert ihre Öffnungszeiten. [1] Künftig ist sie auch sonntags geöffnet. [2] Studierende können dort in Ruhe lernen. [3] Die Bibliothek besitzt einen Bestand von rund 400.000 Medien. [4] Fußballvereine suchen oft neue Trainer.“",
    "options": {
      "A": "Künftig ist sie auch sonntags geöffnet.",
      "B": "Fußballvereine suchen oft neue Trainer.",
      "C": "Studierende können dort in Ruhe lernen.",
      "D": "Die Bibliothek besitzt einen Bestand von rund 400.000 Medien."
    },
    "answer": "B",
    "explanation": "Der Satz über Fußballvereine hat keinen Bezug zur Bibliothek. Die anderen Sätze behandeln Öffnungszeiten, Nutzer und Bestand und passen zum Thema.",
    "domain": "lesen_kohaerenz",
    "id": 206
  },
  {
    "question": "Wie lässt sich die Funktion von „Ebenso“ am Satzanfang beschreiben? „Die Autorin kritisiert die hohen Preise. Ebenso bemängelt sie die lange Lieferzeit.“",
    "options": {
      "A": "Es stellt einen Gegensatz zur ersten Aussage her.",
      "B": "Es fügt einen gleichartigen weiteren Kritikpunkt hinzu.",
      "C": "Es nennt die Folge des ersten Satzes.",
      "D": "Es leitet einen Vergleich zwischen zwei Autorinnen ein."
    },
    "answer": "B",
    "explanation": "„Ebenso“ ist ein additiver Konnektor und knüpft einen gleichartigen Punkt an. Gegensatz und Folge würden andere Wörter verlangen.",
    "domain": "lesen_kohaerenz",
    "id": 207
  },
  {
    "question": "Welcher Satz sollte in der Lücke stehen? „Der Verfasser vertritt die Ansicht, dass kleine Betriebe vom Wandel besonders profitieren. [___] So könnten sie flexibler auf Kundenwünsche reagieren.“",
    "options": {
      "A": "Große Konzerne haben dagegen meist eine eigene Rechtsabteilung und mehrere Standorte.",
      "B": "Der Wandel bringt für viele Betriebe zunächst hohe Anpassungskosten mit sich",
      "C": "Betriebe sind in Deutschland zu über neunzig Prozent kleine oder mittlere Unternehmen.",
      "D": "Ihre kurzen Entscheidungswege seien in unsicheren Zeiten ein klarer Vorteil."
    },
    "answer": "D",
    "explanation": "„So“ im Folgesatz verlangt eine Begründung, die erklärt, wie Flexibilität entsteht. Kurze Entscheidungswege liefern diesen Anschluss; die anderen Sätze kontrastieren oder definieren nur.",
    "domain": "lesen_kohaerenz",
    "id": 208
  },
  {
    "question": "Welche Beziehung stellt „folglich“ her?",
    "options": {
      "A": "Einen Gegensatz zur vorherigen Aussage",
      "B": "Eine Einschränkung des zuvor Gesagten",
      "C": "Eine bloße Aufzählung weiterer Beispiele",
      "D": "Eine Folgerung aus dem zuvor Gesagten"
    },
    "answer": "D",
    "explanation": "„Folglich“ ist ein konsekutiver Konnektor: Es leitet ein Ergebnis ein. Gegensatz, Einschränkung und Aufzählung werden mit anderen Konnektoren ausgedrückt.",
    "domain": "lesen_kohaerenz",
    "id": 209
  },
  {
    "question": "„Die Ausstellung eröffnet im Herbst. [___] Eintrittskarten gibt es ab sofort im Vorverkauf.“ Welcher Satz passt am besten?",
    "options": {
      "A": "Der Museumsshop hat mehrere neue Postkarten und Plakate ins Sortiment aufgenommen.",
      "B": "Kunst wird seit Jahrhunderten in Museen gesammelt, bewahrt und der Öffentlichkeit gezeigt.",
      "C": "Sie zeigt erstmals Werke mehrerer Künstlerinnen aus Osteuropa in einem gemeinsamen Rahmen.",
      "D": "Das Museum wurde 1962 gegründet und liegt direkt am Hauptbahnhof der Stadt."
    },
    "answer": "C",
    "explanation": "Der Satz muss die Ausstellung näher beschreiben, auf die sich der Vorverkauf bezieht. Dieser Satz tut das; die anderen sind zu allgemein oder betreffen andere Themen.",
    "domain": "lesen_kohaerenz",
    "id": 210
  },
  {
    "question": "Welcher Satz verwendet die richtige Verweisform? „Die Studie untersucht die Folgen von Lärm. [___] ergab, dass Schlafstörungen am häufigsten sind.“",
    "options": {
      "A": "Man",
      "B": "Damit",
      "C": "Dort",
      "D": "Sie"
    },
    "answer": "D",
    "explanation": "„Sie“ steht für „die Studie“ und kann das Verb „ergab“ als Subjekt tragen. „Man“, „Damit“ und „Dort“ ergeben keinen stimmigen Satz.",
    "domain": "lesen_kohaerenz",
    "id": 211
  },
  {
    "question": "Welcher Aufbau ist typisch für einen kohärenten Erörterungstext?",
    "options": {
      "A": "Beispiele zu Beginn, These erst im dritten Absatz und ohne Schluss am Ende",
      "B": "Fazit zu Beginn, anschließend Beispiele ohne Argumente",
      "C": "Mehrere Thesen ohne Zusammenhang, am Ende eine Einleitung",
      "D": "Einleitung mit These, Argumente mit Beispielen, abschließendes Fazit"
    },
    "answer": "D",
    "explanation": "Ein Erörterungstext führt zur These hin, stützt sie und schließt mit einer Bilanz. Die anderen Aufbauten verletzen die Logik des Aufbaus.",
    "domain": "lesen_kohaerenz",
    "id": 212
  },
  {
    "question": "Welcher Konnektor passt? „Der Bus kommt später als geplant. [___] verpassen viele Fahrgäste ihren Anschluss.“",
    "options": {
      "A": "Dadurch",
      "B": "Obwohl",
      "C": "Sofern",
      "D": "Sowohl"
    },
    "answer": "A",
    "explanation": "„Dadurch“ drückt die Folge aus. „Obwohl“ und „sofern“ leiten Nebensätze ein und würden die Wortstellung ändern, „sowohl“ gehört zu „sowohl … als auch“.",
    "domain": "lesen_kohaerenz",
    "id": 213
  },
  {
    "question": "Welche Wiederaufnahme ist zulässig, um „die Klimaanlage“ im nächsten Satz zu ersetzen?",
    "options": {
      "A": "die Lüftung",
      "B": "die Heizung",
      "C": "das Gerät",
      "D": "das Fenster"
    },
    "answer": "C",
    "explanation": "„Das Gerät“ ist ein passender Oberbegriff und bleibt eindeutig. Die übrigen Formen verändern Genus oder Bedeutung oder sind ungrammatisch.",
    "domain": "lesen_kohaerenz",
    "id": 214
  },
  {
    "question": "„Zunächst wurden die Daten erhoben. [___] Anschließend wertete das Team sie aus.“ Welcher Satz bildet die Brücke?",
    "options": {
      "A": "Daten sind heute ein wichtiger Rohstoff, wie manche Experten sagen.",
      "B": "Das Team besteht aus drei Frauen und fünf Männern mit unterschiedlichen Fachrichtungen.",
      "C": "Dafür befragte man über zweitausend Personen in zehn Städten.",
      "D": "Anschließend folgte ein Vergleich mit den Ergebnissen früherer Jahre."
    },
    "answer": "C",
    "explanation": "Der Satz muss das „Erheben“ konkretisieren. „Dafür“ weist auf den Zweck der Datenerhebung. Der Satz mit „Anschließend“ greift „anschließend“ vor und passt nicht an diese Stelle.",
    "domain": "lesen_kohaerenz",
    "id": 215
  },
  {
    "question": "Welches Satzglied kennzeichnet die Rückbindung am deutlichsten? „Im Jahr 2020 wurde das Gesetz geändert. In diesem Jahr ...“",
    "options": {
      "A": "der Gebrauch des Perfekts im Satz",
      "B": "die Verwendung eines Passivs",
      "C": "die Voranstellung des Verbs im Satz",
      "D": "die Wiederaufnahme der Zeitangabe"
    },
    "answer": "D",
    "explanation": "„In diesem Jahr“ greift „Im Jahr 2020“ auf und verknüpft beide Sätze. Tempus, Passiv oder Wortstellung leisten das nicht.",
    "domain": "lesen_kohaerenz",
    "id": 216
  },
  {
    "question": "Welcher Satz bildet einen sinnvollen Übergang zwischen zwei Absätzen: erster zu Vorteilen, zweiter zu Risiken der Telemedizin?",
    "options": {
      "A": "Trotz dieser Vorteile gibt es auch Risiken, die nicht unterschätzt werden dürfen.",
      "B": "Telemedizin bedeutet wörtlich ärztliche Behandlung aus der Ferne und umfasst mehrere Bereiche.",
      "C": "Außerdem sind Videosprechstunden in Deutschland erst seit wenigen Jahren erlaubt.",
      "D": "Patienten in ländlichen Regionen schätzen Ärzte, die nah am Wohnort tätig sind."
    },
    "answer": "A",
    "explanation": "Ein Übergangssatz muss rückblickend die Vorteile aufgreifen und auf die Risiken vorausweisen. „Trotz dieser Vorteile“ leistet beides.",
    "domain": "lesen_kohaerenz",
    "id": 217
  },
  {
    "question": "Der Text enthält die Sätze: (a) Der Präsident bedankte sich bei den Helfern. (b) Er hob ihren Einsatz hervor. (c) Auch Spender wurden gewürdigt. Welche Reihenfolge ist die logischste?",
    "options": {
      "A": "b-a-c",
      "B": "a-b-c",
      "C": "c-a-b",
      "D": "b-c-a"
    },
    "answer": "B",
    "explanation": "Satz b enthält „Er“ und „ihren“, die auf Satz a verweisen, also muss a vorangehen. Satz c führt mit „auch“ einen weiteren Personenkreis ein und folgt am Ende.",
    "domain": "lesen_kohaerenz",
    "id": 218
  },
  {
    "question": "Welche Formulierung ist ein Signal für ein Beispiel?",
    "options": {
      "A": "etwa in Gestalt von",
      "B": "dessen ungeachtet",
      "C": "mit anderen Worten",
      "D": "in der Folge"
    },
    "answer": "A",
    "explanation": "„Etwa in Gestalt von“ leitet ein Beispiel ein. „Dessen ungeachtet“ drückt Konzession, „mit anderen Worten“ Umformulierung, „in der Folge“ eine Folge aus.",
    "domain": "lesen_kohaerenz",
    "id": 219
  },
  {
    "question": "„Mehrere Länder haben die Richtlinie umgesetzt. [___] Deutschland gehört bislang nicht dazu.“ Welcher Satz passt vor den Kontrast?",
    "options": {
      "A": "Richtlinien werden von der Europäischen Union auf Vorschlag der Kommission beschlossen.",
      "B": "Das Gesetz ist über zweihundert Seiten lang und in vierundzwanzig Sprachen verfügbar.",
      "C": "Deutschland hat bei der Umsetzung ein anderes Jahr als Stichtag gewählt.",
      "D": "Andere zögern dagegen noch und verweisen auf offene Haushaltsfragen."
    },
    "answer": "D",
    "explanation": "Der Folgesatz („Deutschland gehört bislang nicht dazu“) setzt eine Gegenüberstellung voraus. Der passende Satz nennt Länder, die noch nicht umgesetzt haben.",
    "domain": "lesen_kohaerenz",
    "id": 220
  },
  {
    "question": "Welcher Satz ist eine Kataphora?",
    "options": {
      "A": "Dies hatte ich vorher nicht erwartet.",
      "B": "Eines ist sicher: Wir müssen handeln.",
      "C": "Damit hatte vorher niemand gerechnet.",
      "D": "Deshalb blieb das gewünschte Ergebnis aus."
    },
    "answer": "B",
    "explanation": "„Eines“ kündigt den folgenden Satz an und zeigt nach vorn. In den anderen Sätzen verweisen „Dies“, „Damit“ und „Deshalb“ nach hinten.",
    "domain": "lesen_kohaerenz",
    "id": 221
  },
  {
    "question": "Welche Konjunktion verbindet zwei Aussagen im Sinne eines Gegensatzes?",
    "options": {
      "A": "sodass",
      "B": "während",
      "C": "indem",
      "D": "damit"
    },
    "answer": "B",
    "explanation": "„Während“ kann einen Gegensatz ausdrücken („Der eine spart, während der andere verschwendet“). „Sodass“, „indem“ und „damit“ drücken Folge, Mittel und Zweck aus.",
    "domain": "lesen_kohaerenz",
    "id": 222
  },
  {
    "question": "Wozu dient ein Zwischentitel im Text im Hinblick auf Kohärenz?",
    "options": {
      "A": "Er ersetzt die Absätze durch eine fortlaufende Folge ohne Einschnitte.",
      "B": "Er nennt die wissenschaftlichen Quellen, auf die sich der Autor im Text stützt.",
      "C": "Er fasst den Text am Ende in einem Satz zusammen und ersetzt das Fazit.",
      "D": "Er kündigt den Inhalt des folgenden Abschnitts an und gliedert den Gedankengang."
    },
    "answer": "D",
    "explanation": "Zwischenüberschriften strukturieren und signalisieren Themen. Sie ersetzen weder Absätze noch Quellenangaben noch die Zusammenfassung.",
    "domain": "lesen_kohaerenz",
    "id": 223
  },
  {
    "question": "Welche Version des Satzes ist kohärenter? Ausgangspunkt: Ein Unternehmen stellt Spielzeug her. Es exportiert in zwanzig Länder.",
    "options": {
      "A": "Das Unternehmen stellt Spielzeug her und exportiert es in zwanzig Länder.",
      "B": "Das Unternehmen stellt Spielzeug her und exportiert sie in zwanzig Länder.",
      "C": "Das Unternehmen stellt Spielzeug her und exportiert er in zwanzig Länder.",
      "D": "Das Unternehmen stellt Spielzeug her und exportiert ihn in zwanzig Länder."
    },
    "answer": "A",
    "explanation": "Das Pronomen muss zu „Spielzeug“ (Neutrum) passen, also „es“. Die anderen Pronomen widersprechen dem Genus.",
    "domain": "lesen_kohaerenz",
    "id": 224
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Nachrichten): «Die Inflationsrate ist im vergangenen Monat leicht gesunken, bleibt aber über dem Zielwert der Zentralbank. Ökonomen erwarten daher vorerst keine Zinssenkung. Besonders Lebensmittel und Mieten treiben die Preise weiter an.» Welche Schlussfolgerung ziehen die Ökonomen?",
    "options": {
      "A": "Die Zentralbank wird die Zinsen wegen der gesunkenen Rate sofort stark senken",
      "B": "Eine baldige Senkung der Leitzinsen ist unwahrscheinlich",
      "C": "Die Preise für Lebensmittel und Mieten werden in Kürze fallen",
      "D": "Der Zielwert der Zentralbank wird bald deutlich nach oben angepasst"
    },
    "answer": "B",
    "explanation": "Weil die Inflation trotz leichten Rückgangs über dem Zielwert liegt, erwarten Ökonomen vorerst keine Zinssenkung. Nur das leichte Sinken der Rate wird erwähnt, nicht ein Preisverfall.",
    "id": 225
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Ansage Anrufbeantworter): «Hier ist die Praxis Dr. Keller. Unsere Sprechstunde fällt diese Woche wegen einer Fortbildung aus. In dringenden Fällen wenden Sie sich bitte an die Vertretung, Dr. Lindner, Telefon 0 40 55 12 34. Ab Montag sind wir wieder wie gewohnt für Sie da.» Was sollen dringende Fälle tun?",
    "options": {
      "A": "Die Fortbildung besuchen, um Dr. Keller persönlich zu sprechen",
      "B": "Bis Montag warten und dann in der Praxis Dr. Keller anrufen",
      "C": "Eine neue Praxis suchen, da Dr. Keller geschlossen hat",
      "D": "Die Vertretungspraxis von Dr. Lindner kontaktieren"
    },
    "answer": "D",
    "explanation": "Der Anrufbeantworter nennt Dr. Lindner als Vertretung für dringende Fälle. Die Praxis schließt nicht dauerhaft, sondern öffnet ab Montag wieder.",
    "id": 226
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Vortrag über Gedächtnis): «Wiederholung in wachsenden Abständen prägt Wissen dauerhafter ein als geballtes Lernen. Das Vergessen ist dabei kein Gegner, sondern ein Teil des Lernprozesses, weil Abrufen die Spur verstärkt.» Welche Lernmethode wird empfohlen?",
    "options": {
      "A": "Den Stoff in einer langen Lernphase zu lernen",
      "B": "Wiederholen in gleichbleibenden Zeitabständen",
      "C": "Wiederholen in wachsenden Zeitabständen",
      "D": "Den Stoff kurz vor der Prüfung zu wiederholen"
    },
    "answer": "C",
    "explanation": "Der Vortrag empfiehlt verteilte Wiederholung, weil sie Wissen dauerhafter verankert als geballtes Lernen. Vergessen gilt hier als Teil des Prozesses.",
    "id": 227
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Hörerbrief im Radio): «Ich finde es schade, dass Ihr Sender das Programm am Sonntag kürzt. Gerade morgens nutze ich die Kultursendungen, um mich in Ruhe auf die Woche einzustimmen. Bitte überlegen Sie es sich noch einmal.» Was möchte der Hörer erreichen?",
    "options": {
      "A": "Dass die Sendezeit im Radio am Wochenende verlängert wird",
      "B": "Dass die Kürzung des Sonntagsprogramms zurückgenommen wird",
      "C": "Dass der Sender die Kultursendungen durch Nachrichten ersetzt",
      "D": "Dass er selbst eine Sendung im Radio moderieren darf"
    },
    "answer": "B",
    "explanation": "Der Hörer bedauert die Kürzung und bittet darum, sie zu überdenken. Das Ziel ist also die Rücknahme der Kürzung.",
    "id": 228
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Telefonat): «Ich rufe wegen der Wohnungsanzeige an. Ist die Wohnung noch frei?» | «Ja, aber die Besichtigung ist nur dienstags möglich, da der Eigentümer sonst im Ausland arbeitet.» | «Dann komme ich nächsten Dienstag.» Was vereinbaren die Gesprächspartner?",
    "options": {
      "A": "Einen Mietvertrag, der sofort unterzeichnet wird",
      "B": "Eine Besichtigung am nächsten Mittwoch",
      "C": "Eine Besichtigung am kommenden Dienstag",
      "D": "Eine Absage, da die Wohnung vergeben ist"
    },
    "answer": "C",
    "explanation": "Die Wohnung ist noch frei, Besichtigungen sind nur dienstags möglich, und der Anrufer kommt nächsten Dienstag. Ein Vertrag oder eine Absage wird nicht erwähnt.",
    "id": 229
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Ratgebersendung): «Viele glauben, Multitasking steigere die Effizienz. Studien zeigen das Gegenteil: Wer ständig zwischen Aufgaben wechselt, braucht insgesamt länger und macht mehr Fehler. Besser ist es, Aufgaben nacheinander abzuarbeiten.» Was empfiehlt die Sendung?",
    "options": {
      "A": "Häufig zwischen Aufgaben zu wechseln, um Fehler zu vermeiden",
      "B": "Aufgaben nacheinander statt gleichzeitig zu bearbeiten",
      "C": "Möglichst viele Aufgaben gleichzeitig zu erledigen",
      "D": "Wichtige Aufgaben auf den nächsten Tag zu verschieben"
    },
    "answer": "B",
    "explanation": "Laut Sendung erhöht ständiger Wechsel Zeitbedarf und Fehlerquote, deshalb soll man nacheinander arbeiten. Multitasking gilt hier als ineffizient.",
    "id": 230
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Reportage): «In der Werkstatt von Herrn Arslan stapeln sich reparierte Toaster, Radios und Föhne. Seit er ein Repair-Café leitet, kommen jede Woche dreißig Besucher. Für ihn geht es nicht nur um Geld: Er will zeigen, dass Wegwerfen nicht die einzige Lösung ist.» Was ist Herrn Arslans Hauptmotiv?",
    "options": {
      "A": "Er möchte neue Toaster und Radios an Besucher verkaufen",
      "B": "Er will mit den Reparaturen möglichst viel Geld verdienen",
      "C": "Er möchte ein Gegenbeispiel zur Wegwerfmentalität geben",
      "D": "Er sucht Besucher, die ihm bei der Werkstattmiete helfen"
    },
    "answer": "C",
    "explanation": "Der Text sagt ausdrücklich, es gehe nicht nur um Geld, sondern darum zu zeigen, dass Wegwerfen nicht die einzige Lösung ist. Verkauf und Mietbeteiligung kommen nicht vor.",
    "id": 231
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Podcast): «Homeoffice wird gern als Gewinn für beide Seiten dargestellt. Meine Erfahrung als Teamleiterin ist differenzierter: Einzelaufgaben laufen hervorragend, doch kreative Abstimmung leidet merklich, wenn alle nur über Bildschirme kommunizieren.» Wie bewertet die Sprecherin das Homeoffice?",
    "options": {
      "A": "Positiv, sowohl für Einzelarbeit als auch für kreative Zusammenarbeit",
      "B": "Differenziert: gut für Einzelarbeit, schwieriger für kreative Zusammenarbeit",
      "C": "Ablehnend, weil Einzelaufgaben dort kaum zu bewältigen sind und Fehler zunehmen",
      "D": "Neutral, weil sie bisher keine eigenen Erfahrungen damit gesammelt hat"
    },
    "answer": "B",
    "explanation": "Die Sprecherin hebt den Erfolg bei Einzelaufgaben hervor und benennt Probleme bei kreativer Abstimmung. Eine rein positive oder rein negative Bewertung ist damit ausgeschlossen.",
    "id": 232
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Betriebsversammlung): «Liebe Kolleginnen und Kollegen, die Geschäftsleitung hat entschieden, die Vier-Tage-Woche für sechs Monate zu testen. Das Gehalt bleibt unverändert, die Wochenarbeitszeit wird auf 34 Stunden verteilt. Nach dem Test werten wir die Ergebnisse gemeinsam aus.» Was wird angekündigt?",
    "options": {
      "A": "Eine Verlängerung der Wochenarbeitszeit auf 34 Stunden",
      "B": "Die dauerhafte Einführung einer Vier-Tage-Woche mit weniger Gehalt",
      "C": "Die Schließung des Betriebs für sechs Monate wegen Auswertung",
      "D": "Ein befristeter Test der Vier-Tage-Woche ohne Gehaltskürzung"
    },
    "answer": "D",
    "explanation": "Angekündigt wird ein sechsmonatiger Test bei gleichem Gehalt und 34 Wochenstunden mit anschließender Auswertung. Dauerhaftigkeit und Gehaltskürzung treffen nicht zu.",
    "id": 233
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Werbeanruf, Stellungnahme einer Verbraucherschützerin): «Am Telefon sollten Sie niemals Verträge abschließen, die Sie nicht schriftlich vorliegen haben. Seriöse Anbieter schicken die Unterlagen zu und lassen Ihnen Zeit.» Welchen Rat gibt die Verbraucherschützerin?",
    "options": {
      "A": "Verträge am Telefon schnell mündlich zuzusagen, um Rabatte zu erhalten",
      "B": "Seriöse Anbieter an der Dringlichkeit ihrer Angebote zu erkennen",
      "C": "Bei Werbeanrufen zur Prüfung des Angebots persönliche Daten zu nennen",
      "D": "Verträge nur nach schriftlicher Prüfung der Unterlagen abzuschließen"
    },
    "answer": "D",
    "explanation": "Die Expertin rät, nur Verträge mit schriftlich vorliegenden Unterlagen abzuschließen, da seriöse Anbieter Zeit lassen. Dringlichkeit und sofortige Zusage wären gerade Warnzeichen.",
    "id": 234
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Vortrag über Sprache): «Anglizismen gelten manchen als Bedrohung für das Deutsche. Sprachwissenschaftler sehen darin dagegen einen normalen Vorgang: Sprachen nehmen seit jeher Wörter anderer Sprachen auf und passen sie an.» Wie bewerten Sprachwissenschaftler laut Vortrag Anglizismen?",
    "options": {
      "A": "Als Ergebnis staatlicher Sprachpolitik",
      "B": "Als normalen Vorgang des Sprachwandels",
      "C": "Als vermeidbare Fehler im Alltagsgebrauch",
      "D": "Als Folge mangelnder Sprachbildung"
    },
    "answer": "B",
    "explanation": "Der Vortrag stellt der Sorge um Anglizismen die Sicht der Wissenschaft gegenüber, Entlehnung sei ein normaler Prozess. Untergangsszenarien nennt nur die Gegenseite.",
    "id": 235
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Hörfunk, Gesundheitstipp): «Schon zwanzig Minuten zügiges Gehen am Tag senken das Risiko für Herz-Kreislauf-Erkrankungen. Wichtig ist nicht die Höchstleistung, sondern die Regelmäßigkeit.» Worauf kommt es laut Beitrag an?",
    "options": {
      "A": "Auf teure Ausrüstung für das tägliche Training",
      "B": "Auf möglichst hohe sportliche Höchstleistungen",
      "C": "Auf die Regelmäßigkeit der Bewegung",
      "D": "Auf Wettkämpfe mit anderen Teilnehmern"
    },
    "answer": "C",
    "explanation": "Der Beitrag betont, nicht die Höchstleistung, sondern regelmäßige Bewegung wie zügiges Gehen senke das Risiko.",
    "id": 236
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Moderation): «Unser heutiger Gast hat ein Buch über Minimalismus geschrieben, lebt aber selbst in einer großen Wohnung voller Bücher. Ist das ein Widerspruch?» | «Nein, Minimalismus heißt für mich nicht Verzicht, sondern bewusste Auswahl.» Wie definiert der Gast Minimalismus?",
    "options": {
      "A": "Als Sammeln von möglichst vielen Büchern",
      "B": "Als Leben in einer möglichst kleinen Wohnung",
      "C": "Als bewusste Auswahl statt Verzicht",
      "D": "Als vollständigen Verzicht auf Besitz"
    },
    "answer": "C",
    "explanation": "Der Gast verneint den Widerspruch und definiert Minimalismus als bewusste Auswahl, nicht als Verzicht.",
    "id": 237
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Radiobeitrag): «Immer mehr Städte erproben autofreie Innenstädte. In Pontevedra wurde der Verkehr schon vor Jahren stark begrenzt, die Luftqualität stieg, und der Einzelhandel verlor entgegen vielen Befürchtungen keine Kunden. Kritiker bemängeln jedoch, dass Anwohner mit Mobilitätseinschränkungen zu wenig berücksichtigt werden.» Worum geht es im Beitrag im Kern?",
    "options": {
      "A": "Um die Frage, warum der Einzelhandel in Spanien seit Jahren Kunden verliert",
      "B": "Um technische Neuerungen bei Elektroautos für Menschen mit Behinderung",
      "C": "Um Erfahrungen mit autofreien Innenstädten samt Vorteilen und einem Kritikpunkt",
      "D": "Um eine Kampagne gegen Verkehrsbeschränkungen in Städten und ihre Folgen für Anwohner"
    },
    "answer": "C",
    "explanation": "Der Beitrag nennt bessere Luft, keinen Kundenverlust im Handel und die Kritik an der Berücksichtigung mobilitätseingeschränkter Anwohner. Ein Kundenverlust wird ausdrücklich verneint, und von Elektroautos ist keine Rede.",
    "id": 238
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Durchsage): «Sehr geehrte Fahrgäste, wegen einer Stellwerksstörung entfällt der Regionalexpress nach Hannover. Reisende nutzen bitte den Intercity auf Gleis 7, der zehn Minuten später abfährt. Ihre Fahrkarten behalten dabei ihre Gültigkeit.» Was ist die zentrale Information der Durchsage?",
    "options": {
      "A": "Die Züge auf Gleis 7 fallen wegen eines Stellwerksbaus bis auf Weiteres aus",
      "B": "Der Zug nach Hannover fährt zehn Minuten früher und benötigt neue Fahrkarten",
      "C": "Fahrgäste müssen für den Intercity einen Aufpreis am Schalter zahlen",
      "D": "Ein Zug fällt aus, es gibt eine Ersatzverbindung mit gültigem Ticket"
    },
    "answer": "D",
    "explanation": "Die Durchsage meldet den Ausfall des Regionalexpress und verweist auf den Intercity, wobei die Fahrkarten gültig bleiben. Von Aufpreis oder dauerhafter Streichung ist keine Rede.",
    "id": 239
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Vortragseinleitung): «Heute möchte ich zeigen, warum Schlaf mehr ist als Erholung. Studien belegen, dass im Schlaf Erinnerungen geordnet und gefestigt werden. Wer vor einer Prüfung durchlernt, schadet sich also eher, als dass er profitiert.» Welche These vertritt die Sprecherin?",
    "options": {
      "A": "Erinnerungen werden vor allem im Wachzustand gefestigt und geordnet",
      "B": "Nächtliches Durchlernen verbessert das Gedächtnis vor Prüfungen nachweislich",
      "C": "Schlaf dient vor allem der körperlichen Erholung der Muskulatur",
      "D": "Ausreichend Schlaf ist für das Behalten von Gelerntem unverzichtbar"
    },
    "answer": "D",
    "explanation": "Die Sprecherin sagt, im Schlaf würden Erinnerungen geordnet und gefestigt, Durchlernen schade daher eher. Das widerspricht der Annahme, Durchlernen helfe, und der Beschränkung auf körperliche Erholung.",
    "id": 240
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Gespräch unter Kollegen): «Hast du den Entwurf schon gesehen?» | «Ja, aber ehrlich gesagt hat mich die Gliederung nicht überzeugt. Die Kernargumente stehen erst auf Seite acht.» | «Dann schlage ich vor, wir ziehen die Zusammenfassung nach vorn.» Was beschließen die Kollegen im Gespräch sinngemäß?",
    "options": {
      "A": "Der Entwurf wird unverändert abgegeben, weil die Gliederung ausreichend ist",
      "B": "Der Entwurf wird einer anderen Abteilung zur kompletten Neufassung übergeben",
      "C": "Die Kollegen verzichten auf eine Zusammenfassung und kürzen den Text auf acht Seiten",
      "D": "Die Struktur des Entwurfs soll so geändert werden, dass Kernpunkte früher erscheinen"
    },
    "answer": "D",
    "explanation": "Eine Kollegin kritisiert die späte Platzierung der Kernargumente, und der Vorschlag lautet, die Zusammenfassung nach vorn zu ziehen. Von Abgabe ohne Änderung oder Übergabe an eine andere Abteilung ist keine Rede.",
    "id": 241
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Diskussion): «Ich verstehe, dass Sie die Kosten scheuen. Dennoch zeigt unsere Erfahrung, dass Investitionen in Weiterbildung sich innerhalb von zwei Jahren amortisieren, weil die Fluktuation sinkt.» Welche Position vertritt die Sprecherin?",
    "options": {
      "A": "Die Fluktuation steigt, wenn Firmen in Weiterbildung investieren",
      "B": "Weiterbildung ist zu teuer und sollte aus dem Budget der Firmen gestrichen werden",
      "C": "Weiterbildung zahlt sich erst nach mehreren Jahren Wartezeit aus",
      "D": "Weiterbildung lohnt sich wirtschaftlich, weil Mitarbeiter länger bleiben"
    },
    "answer": "D",
    "explanation": "Die Sprecherin erkennt die Kostenbedenken an, argumentiert aber mit sinkender Fluktuation und Amortisation nach zwei Jahren. Sie spricht sich also klar für Weiterbildung aus.",
    "id": 242
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Vortrag): «Der Begriff Resilienz wird oft mit Unverwundbarkeit verwechselt. Tatsächlich meint er die Fähigkeit, nach Belastungen wieder ins Gleichgewicht zu finden. Resiliente Menschen empfinden Krisen durchaus als schmerzhaft, sie erholen sich nur schneller.» Welche Klarstellung trifft der Redner?",
    "options": {
      "A": "Resiliente Menschen gehen belastenden Situationen im Alltag aus dem Weg",
      "B": "Resilienz ist angeboren und lässt sich durch Training nicht weiterentwickeln",
      "C": "Resilienz bedeutet Erholungsfähigkeit, nicht Unempfindlichkeit gegenüber Krisen",
      "D": "Resilienz bedeutet, Krisen als kaum schmerzhaft und belastend zu empfinden"
    },
    "answer": "C",
    "explanation": "Der Redner trennt Resilienz von Unverwundbarkeit: Betroffene leiden, erholen sich aber schneller. Von Vermeidung oder Angeborenheit spricht er nicht.",
    "id": 243
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Wissenschaftssendung): «Bienen kommunizieren Futterquellen durch den Schwänzeltanz. Dabei zeigt der Winkel zur Senkrechten die Richtung zur Sonne an, die Dauer der Schwänzelphase die Entfernung. Dieses System gilt als eines der komplexesten Signalsysteme im Tierreich.» Wofür steht die Dauer der Schwänzelphase?",
    "options": {
      "A": "Für die Größe des Bienenvolks",
      "B": "Für die Entfernung zur Futterquelle",
      "C": "Für die Menge des vorhandenen Nektars",
      "D": "Für die Richtung zur Sonne"
    },
    "answer": "B",
    "explanation": "Der Text ordnet den Winkel der Richtung zu und die Dauer der Schwänzelphase der Entfernung. Größe des Volks und Nektarmenge werden nicht genannt.",
    "id": 244
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Stellungnahme): «Wir lehnen den Gesetzentwurf nicht grundsätzlich ab. Allerdings sehen wir bei den Übergangsfristen erheblichen Nachbesserungsbedarf, da kleinere Betriebe sonst überfordert wären.» Wie ist die Haltung der Sprecherin zum Gesetzentwurf?",
    "options": {
      "A": "Zustimmend, mit dem Wunsch nach schnellerer Umsetzung des Gesetzentwurfs",
      "B": "Ablehnend, weil kleine Betriebe durch die neuen Regeln deutlich benachteiligt werden",
      "C": "Grundsätzlich akzeptierend, aber mit Forderung nach längeren Übergangsfristen",
      "D": "Unentschlossen, da sie den Entwurf noch nicht ausreichend geprüft hat"
    },
    "answer": "C",
    "explanation": "Die Sprecherin lehnt den Entwurf nicht grundsätzlich ab, fordert aber Nachbesserungen bei Übergangsfristen für kleinere Betriebe. Das ist weder völlige Ablehnung noch uneingeschränkte Zustimmung.",
    "id": 245
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Kurzvortrag): «Fast Fashion verursacht nicht nur Müll, sondern auch erhebliche Wasserbelastung. Für ein einziges Baumwoll-T-Shirt werden mehrere tausend Liter Wasser benötigt. Wer weniger, aber langlebigere Kleidung kauft, senkt diese Belastung spürbar.» Was empfiehlt der Redner?",
    "options": {
      "A": "Mehr Baumwoll-T-Shirts zu kaufen, um Wasser zu sparen",
      "B": "Auf Kleidung künftig weitgehend zu verzichten",
      "C": "Weniger Kleidung von höherer Haltbarkeit zu kaufen",
      "D": "Kleidung künftig aus synthetischen Fasern herzustellen"
    },
    "answer": "C",
    "explanation": "Der Redner nennt als Lösung weniger, aber langlebigere Kleidung, die die Wasserbelastung senkt. Mehr Kauf oder völliger Verzicht wird nicht empfohlen.",
    "id": 246
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Verbrauchersendung): «Beim Online-Kauf haben Verbraucher in der Regel ein vierzehntägiges Widerrufsrecht. Die Frist beginnt mit dem Erhalt der Ware, nicht mit der Bestellung. Wer zu spät widerruft, muss die Ware behalten.» Wann beginnt die Widerrufsfrist?",
    "options": {
      "A": "Mit dem Tag der Bestellung",
      "B": "Mit der Bezahlung der Rechnung",
      "C": "Mit dem Versand durch den Händler",
      "D": "Mit dem Erhalt der Ware"
    },
    "answer": "D",
    "explanation": "Der Beitrag sagt ausdrücklich, die Frist beginne mit dem Erhalt der Ware und nicht mit der Bestellung. Zahlung und Versand werden nicht als Startpunkt genannt.",
    "id": 247
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Stadtführung): «Das Rathaus wurde im Krieg zerstört und nach alten Plänen wiederaufgebaut. Heute wirkt es wie ein Original, tatsächlich stammt aber nur der Turm aus dem Mittelalter. Viele Besucher sind darüber überrascht.» Was ist am Rathaus bemerkenswert?",
    "options": {
      "A": "Es ist mittelalterlich und blieb im Krieg unbeschädigt",
      "B": "Es wirkt originalgetreu, doch nur der Turm ist mittelalterlich",
      "C": "Es steht inzwischen als Ruine da und ist für Besucher nicht begehbar",
      "D": "Es wurde nach modernen Plänen neu entworfen und im Stil der Gotik gebaut"
    },
    "answer": "B",
    "explanation": "Der Rathausbau wurde nach alten Plänen rekonstruiert, nur der Turm ist original mittelalterlich. Vollständige Originalität oder moderne Neuplanung stimmen nicht.",
    "id": 248
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Gespräch): «Du siehst müde aus.» | «Ich habe die ganze Woche Spätschicht und schlafe schlecht. Mein Arzt sagt, ich soll auf Dauer den Rhythmus wechseln.» | «Kannst du denn tauschen?» | «Ich frage morgen meine Chefin.» Was plant die Person als Nächstes?",
    "options": {
      "A": "Ihre Arbeitszeit auf Teilzeit zu reduzieren",
      "B": "Ihre Vorgesetzte um einen Schichtwechsel bitten",
      "C": "Zum Arzt gehen und sich krankschreiben lassen",
      "D": "Eine Kollegin um einen Tausch der Schichten zu bitten"
    },
    "answer": "B",
    "explanation": "Sie will morgen ihre Chefin fragen, ob sie den Rhythmus tauschen kann. Krankschreibung oder Kündigung werden nicht angesprochen.",
    "id": 249
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Nachrichten): «Der Bundestag hat die Reform der Pflegeversicherung verabschiedet. Künftig steigen die Beiträge leicht, dafür werden Leistungen für Demenzkranke ausgeweitet. Die Opposition kritisiert, dass die Finanzierung nur bis 2030 gesichert sei.» Was kritisiert die Opposition?",
    "options": {
      "A": "Dass die Finanzierung nur bis 2030 gesichert ist",
      "B": "Dass der Bundestag die Reform zu spät beschlossen hat",
      "C": "Dass die Beiträge zur Pflegeversicherung gesenkt werden",
      "D": "Dass die Leistungen für Demenzkranke gekürzt werden"
    },
    "answer": "A",
    "explanation": "Genannt wird als Kritikpunkt der Opposition, die Finanzierung reiche nur bis 2030. Beiträge steigen laut Meldung leicht, und Leistungen für Demenzkranke werden ausgeweitet.",
    "id": 250
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Reportage): «Auf der Insel gibt es keine Straße, nur einen Weg für Fahrräder. Die Bewohner bringen Waren mit Lastenrädern von der Fähre zu den Häusern. Einige junge Familien sind gerade deshalb hierhergezogen, weil sie die Ruhe suchen.» Warum ziehen junge Familien auf die Insel?",
    "options": {
      "A": "Sie möchten die Lastenräder dort selbst herstellen",
      "B": "Sie suchen Ruhe in einer autofreien Umgebung",
      "C": "Sie finden dort besonders gut bezahlte Arbeit",
      "D": "Sie hoffen auf günstigere Mieten als auf dem Festland"
    },
    "answer": "B",
    "explanation": "Der Text sagt, junge Familien seien gerade wegen der Ruhe auf der autofreien Insel hingezogen. Von Arbeit, Mieten oder Lastenrädern als Motiv ist nicht die Rede.",
    "id": 251
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Studienberatung): «Wenn Sie sich für ein Auslandssemester bewerben, brauchen Sie ein Motivationsschreiben und einen Sprachnachweis. Das Notenblatt reichen Sie bitte erst nach der Zusage nach. Bewerbungsschluss ist der 15. Mai.» Was muss bis zum 15. Mai eingereicht werden?",
    "options": {
      "A": "Der Zulassungsbescheid der Gastuniversität",
      "B": "Das aktuelle Notenblatt der Heimatuniversität als Scan",
      "C": "Ein Empfehlungsschreiben und ein Lebenslauf",
      "D": "Ein Motivationsschreiben und ein Sprachnachweis"
    },
    "answer": "D",
    "explanation": "Laut Ansage gehören Motivationsschreiben und Sprachnachweis zur Bewerbung, das Notenblatt folgt erst nach der Zusage. Zulassungsbescheid oder Empfehlungsschreiben werden nicht genannt.",
    "id": 252
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Beratung bei der Bank): «Bei einem Kredit mit variablem Zins können Ihre Raten steigen, wenn der Leitzins anzieht. Ein fester Zins gibt Planungssicherheit, ist aber anfangs oft etwas teurer.» Was ist der Vorteil eines festen Zinses?",
    "options": {
      "A": "Planungssicherheit, da die Rate nicht von Zinsänderungen abhängt",
      "B": "Er ist anfangs günstiger als ein variabler Zins und steigt langsamer",
      "C": "Er erlaubt Sondertilgungen in beliebiger Höhe ohne Gebühren",
      "D": "Die Rate sinkt, sobald der Leitzins der Bank wieder steigt"
    },
    "answer": "A",
    "explanation": "Der Berater nennt als Vorteil die Planungssicherheit. Anfangs ist ein fester Zins oft teurer, nicht günstiger.",
    "id": 253
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Bericht): «Das Start-up entwickelt Verpackungen aus Algen, die sich in der Natur vollständig zersetzen. Noch sind sie teurer als Plastik, doch bei größeren Mengen rechnet das Unternehmen mit konkurrenzfähigen Preisen.» Was ist der aktuelle Nachteil der Algenverpackung?",
    "options": {
      "A": "Sie lässt sich bisher schwer herstellen",
      "B": "Sie zersetzt sich in der Natur sehr langsam",
      "C": "Sie ist derzeit noch teurer als Plastik",
      "D": "Sie ist für Lebensmittel nicht zugelassen"
    },
    "answer": "C",
    "explanation": "Genannt wird der höhere Preis gegenüber Plastik, der bei größeren Mengen sinken soll. Die Zersetzbarkeit ist laut Bericht gerade ein Vorteil.",
    "id": 254
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Podiumsdiskussion): «Ich möchte der Kollegin widersprechen. Wenn wir die Mietpreise deckeln, entsteht kein einziger neuer Wohnraum. Das Problem ist das Angebot, nicht die Preisgestaltung.» Welche Position vertritt der Sprecher?",
    "options": {
      "A": "Preisdeckel sind die beste Lösung gegen Wohnungsnot",
      "B": "Mehr Wohnraum ist wichtiger als eine Preisbegrenzung",
      "C": "Es gibt bereits genug Wohnraum in allen Städten",
      "D": "Eine Preisbegrenzung wirkt schneller als zusätzlicher Neubau"
    },
    "answer": "B",
    "explanation": "Er widerspricht der Mietendeckel-Idee, weil sie keinen neuen Wohnraum schaffe, und sieht das Angebot als Kern des Problems.",
    "id": 255
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Elterngespräch): «Ihr Sohn ist im Unterricht oft abwesend, im Sport dagegen sehr engagiert. Ich vermute, dass er sich schlicht unterfordert fühlt. Ein zusätzliches Projektangebot könnte helfen.» Welche Vermutung äußert die Lehrerin?",
    "options": {
      "A": "Der Sohn ist im Unterricht unterfordert",
      "B": "Der Sohn hat Streit mit seinen Mitschülern",
      "C": "Der Sohn möchte die Schule wechseln",
      "D": "Der Sohn ist körperlich krank und müde"
    },
    "answer": "A",
    "explanation": "Die Lehrerin nennt Unterforderung als Grund für die Abwesenheit und schlägt ein Projektangebot vor.",
    "id": 256
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Nachrichten): «Das Museum für Gegenwartskunst öffnet erstmals auch nachts. Die Besucherzahlen waren zuletzt rückläufig, jetzt soll ein jüngeres Publikum angesprochen werden. Eintritt und Führungen sind am ersten Abend kostenlos.» Warum öffnet das Museum nachts?",
    "options": {
      "A": "Um ein jüngeres Publikum anzuziehen",
      "B": "Um die Eintrittspreise zu senken",
      "C": "Um Führungen am Tag zu entlasten",
      "D": "Um Sponsoren für das Museum zu gewinnen"
    },
    "answer": "A",
    "explanation": "Wegen der rückläufigen Besucherzahlen soll durch Nachtöffnung ein jüngeres Publikum erreicht werden.",
    "id": 257
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Museumsführung): «Dieses Gemälde entstand um 1650 und galt lange als Werk eines Schülers. Erst eine Röntgenanalyse zeigte darunter eine Skizze, die eindeutig dem Meister zugeschrieben werden konnte. Seitdem hat sich der Wert des Bildes vervielfacht.» Was hat die Neubewertung des Gemäldes ausgelöst?",
    "options": {
      "A": "Ein Brand im Museum, bei dem das Bild beschädigt und neu bewertet wurde",
      "B": "Der Verkauf an einen Sammler, der es einem Schüler des Meisters zuordnete",
      "C": "Eine Röntgenuntersuchung, die eine Skizze des Meisters unter der Farbschicht zeigte",
      "D": "Eine Restaurierung, bei der die Signatur des Meisters unter der Farbe entdeckt wurde"
    },
    "answer": "C",
    "explanation": "Ausschlaggebend war die Röntgenanalyse, die unter dem Bild eine eindeutig dem Meister zuzuordnende Skizze offenbarte. Eine Signatur, einen Verkauf oder einen Brand erwähnt der Text nicht.",
    "id": 258
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Statement): «Ich sehe den Vorschlag skeptisch. Zwar klingt er auf dem Papier überzeugend, doch in der Praxis fehlen uns die Fachkräfte, um ihn umzusetzen. Ohne zusätzliches Personal bleibt er eine Absichtserklärung.» Welchen Einwand erhebt die Sprecherin?",
    "options": {
      "A": "Der Vorschlag wurde schon einmal erfolglos umgesetzt",
      "B": "Der Vorschlag ist theoretisch schlecht begründet und unlogisch",
      "C": "Es fehlt das Personal, um den Vorschlag praktisch umzusetzen",
      "D": "Der Vorschlag ist zu teuer und überschreitet das Budget"
    },
    "answer": "C",
    "explanation": "Sie räumt ein, dass der Vorschlag auf dem Papier überzeugt, bemängelt aber fehlende Fachkräfte für die Umsetzung. Theoretische Schwächen oder Kosten werden nicht angeführt.",
    "id": 259
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Beratungsgespräch): «Für Ihren Fall würde ich eine Mediation empfehlen. Ein Gerichtsverfahren wäre teurer und würde sich Monate hinziehen. Außerdem bleibt die Beziehung zu Ihrem Nachbarn dabei meist besser erhalten.» Warum empfiehlt die Beraterin eine Mediation?",
    "options": {
      "A": "Sie ersetzt das weitere Gespräch mit dem Nachbarn und spart Zeit im Alltag",
      "B": "Sie ist günstiger, schneller und schont die Nachbarschaftsbeziehung",
      "C": "Sie wird vom Staat bezahlt und kostet die Beteiligten nichts",
      "D": "Sie ist rechtlich verbindlicher als ein Urteil eines ordentlichen Gerichts"
    },
    "answer": "B",
    "explanation": "Die Beraterin nennt Kosten, Dauer und den Erhalt der Beziehung als Vorteile. Von staatlicher Kostenübernahme oder rechtlicher Verbindlichkeit ist nichts erwähnt.",
    "id": 260
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Nachbarschaftsgespräch): «Wir haben im Hof ein Gemeinschaftsbeet angelegt. Jeder, der mitmachen will, bekommt eine Parzelle. Die Ernte teilen wir bei einem gemeinsamen Fest im Herbst.» Was passiert mit der Ernte?",
    "options": {
      "A": "Sie geht nach der Ernte an den Hausverwalter des Gebäudes",
      "B": "Sie wird auf dem Wochenmarkt der Stadt verkauft",
      "C": "Sie wird den Teilnehmern gleich nach der Ernte mitgegeben",
      "D": "Sie wird bei einem gemeinsamen Fest im Herbst geteilt"
    },
    "answer": "D",
    "explanation": "Ausdrücklich genannt wird das gemeinsame Herbstfest, bei dem die Ernte geteilt wird. Verkauf oder Abgabe an den Verwalter werden nicht erwähnt.",
    "id": 261
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Reportage über einen Landwirt): «Herr Vogt baut seit zwei Jahren wieder alte Getreidesorten an. Der Ertrag liegt unter dem moderner Sorten, dafür sind die Pflanzen widerstandsfähiger gegen Trockenheit. Er sieht darin eine Vorsorge für heißere Sommer.» Warum baut Herr Vogt alte Sorten an?",
    "options": {
      "A": "Sie sind widerstandsfähiger gegen Trockenheit und dienen als Vorsorge",
      "B": "Sie wurden ihm vom Landwirtschaftsamt verbindlich vorgeschrieben",
      "C": "Sie lassen sich auf dem Markt teurer verkaufen als neue Sorten",
      "D": "Sie bringen einen höheren Ertrag pro Hektar als moderne Sorten"
    },
    "answer": "A",
    "explanation": "Herr Vogt nimmt geringeren Ertrag in Kauf, weil die alten Sorten trockenheitsresistenter sind. Ein höherer Ertrag trifft laut Text gerade nicht zu.",
    "id": 262
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Bericht): «Die neue Bibliothek wird nicht nur Bücher verleihen, sondern auch Werkzeuge, Spiele und Musikinstrumente. Die Betreiber hoffen, dass sich Anwohner dadurch häufiger begegnen und Dinge gemeinsam nutzen statt neu zu kaufen.» Was ist das Ziel der neuen Bibliothek?",
    "options": {
      "A": "Mehr Menschen für das Lesen gedruckter Bücher zu gewinnen",
      "B": "Bücher in der Stadt durch digitale Medien zu ersetzen",
      "C": "Den Buchverkauf im Stadtzentrum deutlich zu steigern",
      "D": "Begegnung und gemeinsame Nutzung von Dingen zu fördern"
    },
    "answer": "D",
    "explanation": "Die Betreiber wollen Begegnungen schaffen und das gemeinsame Nutzen statt Neukauf fördern. Von Lesewerbung oder Digitalisierung ist nicht die Rede.",
    "id": 263
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Ansage im Kaufhaus): «Liebe Kunden, in zehn Minuten schließt unser Haus. Bitte begeben Sie sich mit Ihren Einkäufen zu den Kassen im Erdgeschoss. An der Info erhalten Sie noch bis 20 Uhr Rückgaben und Umtausch.» Was ist bis 20 Uhr noch möglich?",
    "options": {
      "A": "Rückgabe und Umtausch an der Info",
      "B": "Das Bezahlen der Waren an der Info",
      "C": "Eine Beratung zu Neukäufen an den Kassen",
      "D": "Einkaufen an allen Kassen im Obergeschoss"
    },
    "answer": "A",
    "explanation": "Die Ansage nennt ausdrücklich Rückgabe und Umtausch an der Info bis 20 Uhr, während das Haus in zehn Minuten schließt. Weitere Dienste werden nicht erwähnt.",
    "id": 264
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Telefonische Reklamation): «Ich habe vor einer Woche einen Staubsauger gekauft, und der Motor setzt immer wieder aus.» | «Das tut mir leid. Sie können ihn kostenlos einschicken, wir reparieren oder ersetzen ihn innerhalb von zehn Tagen.» Was bietet der Kundenservice an?",
    "options": {
      "A": "Eine Reparatur gegen eine Gebühr von zehn Euro",
      "B": "Kostenlose Reparatur oder Ersatz innerhalb von zehn Tagen",
      "C": "Eine sofortige Rückerstattung des Kaufpreises in bar",
      "D": "Einen Gutschein für den nächsten Einkauf"
    },
    "answer": "B",
    "explanation": "Der Service bietet kostenlose Reparatur oder Ersatz binnen zehn Tagen an, nach Einsendung des Geräts. Bargeldrückerstattung oder Gutschein werden nicht erwähnt.",
    "id": 265
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Reisetipp): «Wer im Sommer ans Mittelmeer fährt, sollte die Mittagshitze meiden. Ideal sind Ausflüge am frühen Morgen und späten Nachmittag. Die Mittagszeit verbringen Einheimische traditionell im Schatten.» Welchen Tipp gibt der Sprecher?",
    "options": {
      "A": "Ausflüge in die kühleren Tageszeiten zu legen",
      "B": "In klimatisierten Räumen zu bleiben, bis es kühler wird",
      "C": "Ausflüge wie die Einheimischen auf den Mittag zu legen",
      "D": "Im Sommer lieber im Landesinneren zu urlauben"
    },
    "answer": "A",
    "explanation": "Der Sprecher rät zu Morgen und Spätnachmittag und zum Meiden der Mittagshitze. Von einer Reisevermeidung ist keine Rede.",
    "id": 266
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Nachrichten): «Wegen anhaltender Dürre hat der Landkreis das Bewässern von Gärten mit Trinkwasser untersagt. Wer dagegen verstößt, muss mit einem Bußgeld rechnen. Regenwasser darf weiterhin genutzt werden.» Was bleibt erlaubt?",
    "options": {
      "A": "Die Bewässerung öffentlicher Parks ohne Einschränkung",
      "B": "Die Gartenbewässerung mit Trinkwasser am Abend",
      "C": "Die Nutzung von Regenwasser zum Gießen",
      "D": "Das Füllen privater Schwimmbecken mit Leitungswasser"
    },
    "answer": "C",
    "explanation": "Verboten ist die Bewässerung mit Trinkwasser, Regenwasser darf weiterhin genutzt werden. Weitere Ausnahmen nennt die Meldung nicht.",
    "id": 267
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Vortrag zur Arbeitswelt): «Automatisierung ersetzt nicht nur Tätigkeiten, sie schafft auch neue. Entscheidend ist, ob Beschäftigte Gelegenheit zur Umschulung erhalten. Ohne sie droht eine Spaltung zwischen Gewinnern und Verlierern.» Was betont der Redner?",
    "options": {
      "A": "Dass neue Tätigkeiten die entfallenen von selbst ausgleichen",
      "B": "Die Bedeutung von Umschulung angesichts der Automatisierung",
      "C": "Dass Automatisierung vor allem Arbeitsplätze vernichtet",
      "D": "Dass durch neue Techniken keine neuen Tätigkeiten entstehen"
    },
    "answer": "B",
    "explanation": "Der Redner sagt, Automatisierung schaffe auch neue Tätigkeiten, und fordert Umschulungsangebote, um eine Spaltung zu verhindern.",
    "id": 268
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Reisebüro): «Die Studienreise nach Marokko ist leider ausgebucht. Ich kann Sie auf die Warteliste setzen oder Ihnen eine ähnliche Reise nach Tunesien im selben Zeitraum anbieten.» Welche Möglichkeiten bietet die Mitarbeiterin an?",
    "options": {
      "A": "Warteliste für Marokko oder eine ähnliche Reise nach Tunesien",
      "B": "Eine kostenlose Ersatzreise nach Marokko im nächsten Jahr",
      "C": "Eine Verschiebung der Reise nach Marokko um einen Monat",
      "D": "Eine Erstattung und ein Reisegutschein für eine Reise nach Tunesien"
    },
    "answer": "A",
    "explanation": "Die Mitarbeiterin schlägt die Warteliste oder eine ähnliche Tunesienreise vor. Weitere Angebote werden nicht erwähnt.",
    "id": 269
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Interview): «Frau Brandt, Sie leiten seit zehn Jahren ein Forschungsinstitut. Was raten Sie jungen Wissenschaftlern?» | «Sie sollten sich nicht allein auf Publikationszahlen konzentrieren. Wer Neugier behält und Fachgrenzen überschreitet, wird langfristig mehr bewegen als jemand, der nur Kennzahlen jagt.» Welchen Rat gibt Frau Brandt?",
    "options": {
      "A": "Das Fachgebiet eng zu halten, damit die Spezialisierung sichtbar bleibt",
      "B": "Neugier pflegen und über Fachgrenzen hinausdenken statt nur Kennzahlen zu verfolgen",
      "C": "Die Leitung eines Instituts frühzeitig anzustreben, um Einfluss zu gewinnen",
      "D": "Möglichst viele Artikel zu veröffentlichen, um schnell Kennzahlen zu erreichen"
    },
    "answer": "B",
    "explanation": "Frau Brandt warnt ausdrücklich davor, nur Publikationszahlen zu jagen, und empfiehlt Neugier und Grenzüberschreitung. Enge Spezialisierung und frühe Leitungsposten spricht sie nicht an.",
    "id": 270
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Interview mit Autorin): «Mein Roman beginnt mit dem Ende, weil mich interessiert, wie Menschen mit Gewissheit umgehen. Wenn der Leser weiß, was geschieht, achtet er auf das Wie statt auf das Was.» Was erklärt die Autorin?",
    "options": {
      "A": "Sie möchte zeigen, dass ein offenes Ende den Leser mehr fesselt",
      "B": "Sie will Spannung erzeugen, indem sie das Ende verschweigt",
      "C": "Sie nimmt das Ende vorweg, damit der Leser auf den Verlauf achtet",
      "D": "Sie beginnt mit dem Ende, um die Figuren rascher einzuführen"
    },
    "answer": "C",
    "explanation": "Die Autorin begründet den Beginn mit dem Ende damit, dass der Leser dann auf das Wie achtet. Spannung durch Verschweigen widerspricht ihrer Erklärung.",
    "id": 271
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Vorlesung): «Die Plattentektonik erklärt, warum Erdbeben vor allem an bestimmten Linien auftreten. Wo Platten aneinander vorbeigleiten, baut sich Spannung auf, die sich plötzlich entlädt. Vorhersagen lassen sich daraus jedoch bisher nicht verlässlich ableiten.» Was gilt laut Vorlesung für Erdbebenvorhersagen?",
    "options": {
      "A": "Sie sind trotz Erklärung der Ursache noch nicht zuverlässig möglich",
      "B": "Sie sind möglich, sobald sich Spannung an Plattengrenzen messen lässt",
      "C": "Sie gelten inzwischen als gelöst und sind mit hoher Präzision möglich",
      "D": "Sie beruhen auf Beobachtungen von Tierverhalten vor Erdbeben"
    },
    "answer": "A",
    "explanation": "Die Vorlesung betont, dass sich aus der Theorie bisher keine verlässlichen Vorhersagen ableiten lassen. Erdbeben treten nicht zufällig überall auf, sondern an Plattengrenzen.",
    "id": 272
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Sportbericht): «Die Mannschaft lag zur Halbzeit zurück, drehte das Spiel aber nach einem taktischen Wechsel. Der Trainer stellte auf eine Dreierkette um und brachte einen frischen Stürmer. Am Ende siegte sein Team verdient mit 3:1.» Was führte zum Sieg?",
    "options": {
      "A": "Ein Platzverweis gegen den Gegner kurz vor Spielende",
      "B": "Ein Elfmeter, der in der Nachspielzeit verwandelt wurde",
      "C": "Eine Verletzung des gegnerischen Torwarts in Halbzeit eins",
      "D": "Ein taktischer Wechsel und eine Einwechslung in der Pause"
    },
    "answer": "D",
    "explanation": "Der Trainer stellte auf eine Dreierkette um und brachte einen Stürmer, wodurch das Spiel gedreht wurde. Platzverweis, Elfmeter oder Verletzung werden nicht erwähnt.",
    "id": 273
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Wetterbericht): «Im Norden bleibt es bei Sturmböen unbeständig, im Süden dagegen scheint häufig die Sonne. Am Wochenende zieht von Westen ein Tief heran, das auch im Süden Regen bringt.» Welche Entwicklung kündigt der Bericht für das Wochenende an?",
    "options": {
      "A": "Sonnenschein im ganzen Land durch ein Hoch aus dem Osten",
      "B": "Sturmböen im Süden und starke Gewitter im Norden",
      "C": "Anhaltende Trockenheit im Norden und im Süden des Landes",
      "D": "Regen auch im sonnigen Süden durch ein Tief aus dem Westen"
    },
    "answer": "D",
    "explanation": "Ein Tief aus dem Westen bringt am Wochenende auch dem Süden Regen. Sturm und Unbeständigkeit betreffen zunächst den Norden.",
    "id": 274
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Jobinterview): «Warum möchten Sie von der Beratung in die Produktentwicklung wechseln?» | «In der Beratung habe ich viele Konzepte entworfen, aber selten erlebt, wie sie umgesetzt werden. Ich möchte Ergebnisse nicht nur empfehlen, sondern verantworten.» Was motiviert die Bewerberin zum Wechsel?",
    "options": {
      "A": "Der Wunsch, Ergebnisse selbst zu verantworten und umzusetzen",
      "B": "Eine höhere Bezahlung und ein größeres Team in der Produktentwicklung",
      "C": "Das Interesse an einer Stelle mit weniger Dienstreisen",
      "D": "Die Unzufriedenheit mit ihren bisherigen Kollegen im Beratungsteam"
    },
    "answer": "A",
    "explanation": "Sie nennt als Grund, Ergebnisse nicht nur zu empfehlen, sondern zu verantworten. Bezahlung oder Konflikte mit Kollegen kommen nicht vor.",
    "id": 275
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Kollegengespräch): «Hast du gehört, dass die Abteilung umgezogen ist?» | «Ja, in den dritten Stock. Der Aufzug fällt aber leider noch aus.» | «Dann nehmen wir bis zur Reparatur die Treppe.» Worauf einigen sich die beiden?",
    "options": {
      "A": "Bis zur Reparatur des Aufzugs die Treppe zu benutzen",
      "B": "Die Abteilung wieder in den ersten Stock zurückzuverlegen",
      "C": "Heute aus dem Homeoffice zu arbeiten",
      "D": "Den Aufzug auf eigene Kosten zu reparieren"
    },
    "answer": "A",
    "explanation": "Die Kollegen entscheiden, die Treppe zu nehmen, solange der Aufzug defekt ist. Rückumzug oder Homeoffice werden nicht angesprochen.",
    "id": 276
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Jahresrückblick): «Die Zahl der Radfahrer in der Stadt ist um zwölf Prozent gestiegen, auch weil der Ausbau der Radwege abgeschlossen wurde. Allerdings nahmen die Unfälle an Kreuzungen zu, weshalb weitere Maßnahmen geplant sind.» Welche Folge des Zuwachses wird genannt?",
    "options": {
      "A": "Mehr Unfälle an Kreuzungen, weshalb weitere Maßnahmen folgen",
      "B": "Ein Rückgang des Autoverkehrs in der Innenstadt um zwölf Prozent",
      "C": "Die Schließung mehrerer Radwege an den Kreuzungen der Stadt",
      "D": "Weniger Unfälle an Kreuzungen durch den Ausbau der Radwege"
    },
    "answer": "A",
    "explanation": "Genannt wird die Zunahme von Unfällen an Kreuzungen und die geplanten zusätzlichen Maßnahmen. Zwölf Prozent beziehen sich auf die Radfahrer, nicht auf den Autoverkehr.",
    "id": 277
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Reisebericht): «Nach drei Tagen im Hochland fühlte sich das Atmen immer noch schwer an. Der Reiseleiter erklärte, dass der Körper mindestens eine Woche braucht, um sich an die Höhe zu gewöhnen. Wir verkürzten deshalb die Wanderungen deutlich.» Warum verkürzte die Gruppe die Wanderungen?",
    "options": {
      "A": "Weil das Wetter im Hochland plötzlich umschlug",
      "B": "Weil die Gruppe den Zeitplan sonst nicht eingehalten hätte",
      "C": "Weil der Reiseleiter erkrankt war und ausfiel",
      "D": "Weil sich der Körper noch nicht an die Höhe gewöhnt hatte"
    },
    "answer": "D",
    "explanation": "Die Atemprobleme und der Hinweis auf die Eingewöhnungszeit von mindestens einer Woche begründen die Kürzung. Wetter oder Krankheit werden nicht erwähnt.",
    "id": 278
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Kommentar): «Es ist bequem, die Schuld bei den Plattformen zu suchen. Doch auch wir als Nutzer tragen Verantwortung, wenn wir unkritisch Inhalte weiterleiten, deren Quelle wir nicht kennen.» Was fordert der Sprecher?",
    "options": {
      "A": "Mehr kritisches Verhalten der Nutzer beim Weiterleiten von Inhalten",
      "B": "Ein gesetzliches Verbot sozialer Plattformen für Jugendliche und Kinder",
      "C": "Das Löschen von Konten, die ungeprüfte Inhalte an andere weiterleiten",
      "D": "Mehr Verantwortung bei den Betreibern der Plattformen statt bei Nutzern"
    },
    "answer": "A",
    "explanation": "Der Sprecher sieht die Nutzer in der Verantwortung und mahnt kritischen Umgang mit unbekannten Quellen an. Er lehnt eine rein plattformbezogene Schuldzuweisung ab.",
    "id": 279
  },
  {
    "domain": "hoeren_globalverstehen",
    "question": "Transkript (Kulturmagazin): «Die Regisseurin gilt als Meisterin leiser Töne. Ihr neuer Film verzichtet fast völlig auf Musik, stattdessen tragen Geräusche und Stille die Handlung. Kritiker sprechen von einer Rückkehr zum Wesentlichen.» Was zeichnet den neuen Film aus?",
    "options": {
      "A": "Er verzichtet weitgehend auf Musik und setzt auf Geräusche und Stille",
      "B": "Er greift die Themen früherer Filme in Dokumentarform wieder auf",
      "C": "Er verzichtet auf Dialoge und erzählt die Handlung durch Bildfolgen",
      "D": "Er enthält eine besonders laute Filmmusik und setzt auf viele Effekte"
    },
    "answer": "A",
    "explanation": "Der Film verzichtet fast ganz auf Musik, und Geräusche sowie Stille tragen die Handlung. Laute Musik oder Dokumentarform werden nicht erwähnt.",
    "id": 280
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Radiodurchsage): „Der Zug nach Hamburg fährt heute nicht um 14.20 Uhr, sondern erst um 14.50 Uhr von Gleis 7 ab. Grund ist eine Signalstörung bei Hannover.“ Was notiert sich ein Reisender als neue Abfahrtszeit und Ursache?",
    "options": {
      "A": "Abfahrt 14.20 Uhr, Ursache Signalstörung bei Hannover",
      "B": "Abfahrt 14.50 Uhr, Ursache Signalstörung bei Hannover",
      "C": "Abfahrt 14.50 Uhr, Ursache Bauarbeiten bei Hannover",
      "D": "Abfahrt 14.50 Uhr, Ursache Personalmangel auf Gleis 7"
    },
    "answer": "B",
    "explanation": "Die Durchsage nennt ausdrücklich 14.50 Uhr als neue Zeit und eine Signalstörung als Grund. Die alte Zeit 14.20 Uhr gilt nicht mehr, und Bauarbeiten oder Personalmangel werden nicht erwähnt.",
    "id": 281
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vortrag): „Die Studie umfasste 1 200 Teilnehmende, von denen 18 Prozent die Befragung vorzeitig abbrachen. Ausgewertet wurden also die Daten von rund 984 Personen.“ Wie viele Datensätze wurden laut Sprecher ausgewertet?",
    "options": {
      "A": "etwa 216",
      "B": "etwa 1 200",
      "C": "etwa 1 018",
      "D": "etwa 984"
    },
    "answer": "D",
    "explanation": "1 200 minus 18 Prozent (216 Personen) ergibt 984. Die Zahl 1 200 ist die Gesamtzahl am Anfang, 216 sind die Abbrecher, und 1 018 wird nirgends genannt.",
    "id": 282
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Interview): „Ich habe zuerst Chemie studiert, wechselte aber nach dem dritten Semester zur Informatik. Meinen Abschluss habe ich dann in Zürich gemacht, nicht in Wien, wie viele denken.“ Wo hat die Sprecherin ihren Abschluss gemacht?",
    "options": {
      "A": "in Wien, nach einem Fachwechsel zur Chemie",
      "B": "in Wien, wie viele Menschen annehmen, nach der Chemie",
      "C": "in Zürich, nach einem Fachwechsel zur Informatik",
      "D": "in Zürich, nach einem Abschluss in Chemie"
    },
    "answer": "C",
    "explanation": "Die Sprecherin korrigiert ausdrücklich die Annahme, sie habe in Wien abgeschlossen. Sie wechselte von Chemie zu Informatik und schloss in Zürich ab.",
    "id": 283
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Gespräch im Büro): „Die Besprechung verschieben wir von Dienstag auf Donnerstag, 10 Uhr. Raum 3.12 ist leider belegt, wir nehmen also den kleinen Konferenzraum im zweiten Stock.“ Was ist richtig?",
    "options": {
      "A": "Der Termin bleibt am Dienstag im Raum 3.12.",
      "B": "Der Termin liegt am Donnerstag im kleinen Konferenzraum.",
      "C": "Der Termin liegt am Donnerstag im Raum 3.12.",
      "D": "Der Termin liegt am Dienstag im kleinen Konferenzraum."
    },
    "answer": "B",
    "explanation": "Verschoben wird auf Donnerstag, und weil der Raum 3.12 belegt ist, tagt man im kleinen Konferenzraum. Die beiden anderen Kombinationen vermischen alte und neue Angaben.",
    "id": 284
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Reportage): „Das neue Windrad liefert jährlich rund 9 Gigawattstunden Strom. Das reicht für etwa 2 500 Haushalte, wenn man einen durchschnittlichen Verbrauch von 3 600 Kilowattstunden annimmt.“ Was wird mit der Zahl 3 600 angegeben?",
    "options": {
      "A": "die Anzahl der Haushalte, die das Windrad versorgt",
      "B": "die jährliche Stromproduktion des Windrads",
      "C": "den angenommenen Jahresverbrauch eines Haushalts",
      "D": "die Höhe der Nabe des Windrads in Metern"
    },
    "answer": "C",
    "explanation": "Die 3 600 Kilowattstunden sind der Durchschnittsverbrauch pro Haushalt. Die 2 500 Haushalte sind die versorgte Zahl, die 9 Gigawattstunden die Jahresproduktion.",
    "id": 285
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vortrag über Schlaf): „Erwachsene sollten sieben bis neun Stunden schlafen. Entscheidend ist aber weniger die Dauer als die Regelmäßigkeit: Wer jeden Tag zur gleichen Zeit aufsteht, schläft messbar besser.“ Was hebt die Sprecherin als entscheidend hervor?",
    "options": {
      "A": "ein Mittagsschlaf von mindestens einer Stunde",
      "B": "feste Aufstehzeiten, die für Regelmäßigkeit sorgen",
      "C": "eine möglichst lange Schlafdauer von neun Stunden",
      "D": "spätes Zubettgehen am Wochenende"
    },
    "answer": "B",
    "explanation": "Die Sprecherin stellt die Regelmäßigkeit über die Dauer und nennt das tägliche Aufstehen zur gleichen Zeit. Ein langer Schlaf oder Mittagsschlaf wird nicht als entscheidend dargestellt.",
    "id": 286
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Anrufbeantworter): „Hier Praxis Dr. Keller. Ihr Termin am 14. März entfällt wegen Krankheit. Bitte rufen Sie ab Montag unter 030 55 71 28 an, aber nicht vor 9 Uhr, vorher ist niemand erreichbar.“ Was soll der Patient tun?",
    "options": {
      "A": "eine E-Mail mit seinem Terminwunsch an die Praxis schreiben",
      "B": "am 14. März wie geplant in die Praxis kommen",
      "C": "ab Montag, frühestens um 9 Uhr, in der Praxis anrufen",
      "D": "am Montag schon vor 9 Uhr bei der Praxis anrufen"
    },
    "answer": "C",
    "explanation": "Der Termin entfällt, und der Patient soll ab Montag, aber nicht vor 9 Uhr, anrufen. Ein Erscheinen am 14. März wäre sinnlos, und eine E-Mail wird nicht genannt.",
    "id": 287
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Podiumsdiskussion): „Von den zwölf Gemeinden im Landkreis haben bisher nur drei ein Tempolimit von 30 km/h in Wohngebieten eingeführt. Weitere vier planen es für nächstes Jahr.“ Wie viele Gemeinden haben bisher kein Tempolimit und planen auch keines?",
    "options": {
      "A": "vier",
      "B": "fünf",
      "C": "sieben",
      "D": "drei"
    },
    "answer": "B",
    "explanation": "Von zwölf Gemeinden haben drei die Regelung bereits, vier planen sie. Es bleiben zwölf minus sieben, also fünf Gemeinden ohne Tempolimit und ohne Plan.",
    "id": 288
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Museumsführung): „Das Gemälde entstand 1642, wurde aber erst 1788 vom Museum erworben. Zwischen 1900 und 1945 galt es als verschollen und tauchte dann in einem Keller in Leipzig wieder auf.“ Wann kam das Bild ins Museum?",
    "options": {
      "A": "im Jahr 1945",
      "B": "im Jahr 1642",
      "C": "im Jahr 1900",
      "D": "im Jahr 1788"
    },
    "answer": "D",
    "explanation": "1642 ist das Entstehungsjahr, 1788 der Erwerb durch das Museum. 1900 bis 1945 beschreibt die Zeit, in der das Gemälde verschollen war.",
    "id": 289
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Radiobeitrag): „Die Bibliothek verlängert ihre Öffnungszeiten: montags bis freitags bis 20 Uhr, samstags weiterhin nur bis 14 Uhr. Sonntags bleibt sie geschlossen.“ Wann hat die Bibliothek künftig am längsten geöffnet?",
    "options": {
      "A": "am Samstag, bis 20 Uhr",
      "B": "von Montag bis Samstag, jeweils bis 14 Uhr",
      "C": "am Sonntag, bis 14 Uhr",
      "D": "von Montag bis Freitag, jeweils bis 20 Uhr"
    },
    "answer": "D",
    "explanation": "Nur an Werktagen von Montag bis Freitag wurde bis 20 Uhr verlängert. Samstags ändert sich nichts (14 Uhr), und sonntags ist geschlossen.",
    "id": 290
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Gespräch zwischen Kollegen): „Ich habe das Angebot nur deshalb abgelehnt, weil die Stelle in München gewesen wäre. Am Gehalt lag es nicht, das war sogar besser als jetzt.“ Aus welchem Grund hat der Sprecher das Angebot abgelehnt?",
    "options": {
      "A": "wegen eines schwierigen Kollegenkreises",
      "B": "wegen des Arbeitsortes München",
      "C": "wegen schlechter Arbeitszeiten",
      "D": "wegen eines zu niedrigen Gehalts"
    },
    "answer": "B",
    "explanation": "Der Sprecher nennt München als einzigen Grund und schließt das Gehalt ausdrücklich aus, es sei sogar höher gewesen. Arbeitszeiten und Kollegen kommen nicht vor.",
    "id": 291
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Notiz zu einer Wanderung): „Wir starten um 7.30 Uhr am Parkplatz, laufen vier Stunden bis zur Hütte und machen dort eine Stunde Pause. Der Abstieg dauert etwa drei Stunden.“ Wie lange dauert die Tour ohne Pause ungefähr?",
    "options": {
      "A": "vier Stunden",
      "B": "acht Stunden",
      "C": "sieben Stunden",
      "D": "drei Stunden"
    },
    "answer": "C",
    "explanation": "Vier Stunden Aufstieg und drei Stunden Abstieg ergeben sieben Stunden. Mit der Pause wären es acht Stunden, die Pause zählt hier aber nicht mit.",
    "id": 292
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vortrag): „Viele glauben, Kaffee entziehe dem Körper Wasser. Neuere Untersuchungen zeigen jedoch, dass moderate Mengen, also drei bis vier Tassen am Tag, den Flüssigkeitshaushalt kaum beeinflussen.“ Was ergeben die neueren Untersuchungen?",
    "options": {
      "A": "Kaffee kann das Trinken von Wasser im Alltag gut ersetzen.",
      "B": "Mehr als vier Tassen sind gesundheitlich unbedenklich.",
      "C": "Moderater Kaffeekonsum hat kaum Einfluss auf den Wasserhaushalt.",
      "D": "Kaffee entzieht dem Körper in diesen Mengen deutlich Wasser."
    },
    "answer": "C",
    "explanation": "Die verbreitete Meinung wird durch die Studien widerlegt: drei bis vier Tassen beeinflussen den Flüssigkeitshaushalt kaum. Über größere Mengen oder einen Ersatz für Wasser wird nichts gesagt.",
    "id": 293
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Durchsage im Flughafen): „Fluggäste des Fluges LH 482 nach Madrid werden gebeten, sich zu Gate B 22 zu begeben. Das ursprünglich angekündigte Gate B 12 wurde aus technischen Gründen gewechselt.“ Wohin sollen die Fluggäste gehen?",
    "options": {
      "A": "zu Gate B 12",
      "B": "zum Schalter von LH 482",
      "C": "zu Gate B 22",
      "D": "zu Gate B 2"
    },
    "answer": "C",
    "explanation": "Das neue Gate ist B 22, B 12 war die ursprüngliche Angabe. Von einem Schalter ist keine Rede.",
    "id": 294
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Interview mit einer Ärztin): „Seit wir die Schichten umgestellt haben, ist die Zahl der Überstunden um ein Drittel gesunken. Allerdings klagen manche Kollegen jetzt über häufigere Wochenenddienste.“ Welche Folge der Umstellung wird als negativ genannt?",
    "options": {
      "A": "eine Verlängerung der Nachtschichten auf der Station",
      "B": "mehr Überstunden bei den Pflegekräften der Station",
      "C": "weniger Personal auf der Station in den Nachtschichten",
      "D": "häufigere Wochenenddienste für einzelne Kollegen"
    },
    "answer": "D",
    "explanation": "Die Überstunden sind gesunken, das ist die positive Folge. Negativ wird nur genannt, dass manche Kollegen öfter am Wochenende arbeiten müssen.",
    "id": 295
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vortrag über Recycling): „Jeder Deutsche erzeugt im Schnitt etwa 470 Kilogramm Haushaltsabfall pro Jahr. Davon werden rund 67 Prozent verwertet, der Rest wird verbrannt oder deponiert.“ Welcher Anteil wird nicht verwertet?",
    "options": {
      "A": "etwa 13 Prozent",
      "B": "etwa 67 Prozent",
      "C": "etwa 470 Prozent",
      "D": "etwa 33 Prozent"
    },
    "answer": "D",
    "explanation": "Wenn 67 Prozent verwertet werden, bleiben 33 Prozent, die verbrannt oder deponiert werden. Die 470 Kilogramm sind keine Prozentangabe.",
    "id": 296
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Telefongespräch): „Die Lieferung kommt Mittwoch zwischen 8 und 12 Uhr. Falls niemand zu Hause ist, geben wir das Paket bei den Nachbarn ab, aber nur, wenn Sie das vorher per App erlauben.“ Unter welcher Bedingung wird das Paket bei den Nachbarn abgegeben?",
    "options": {
      "A": "Die Nachbarn sind zwischen 8 und 12 Uhr zu Hause.",
      "B": "Der Empfänger ruft bei der Lieferung an.",
      "C": "Das Paket ist kleiner als ein Schuhkarton.",
      "D": "Der Empfänger hat dies vorher in der App erlaubt."
    },
    "answer": "D",
    "explanation": "Die Abgabe bei Nachbarn ist nur mit vorheriger Erlaubnis per App möglich. Eine Größenbeschränkung oder ein Anruf wird nicht erwähnt.",
    "id": 297
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Reisebericht): „Wir hatten drei Tage in Lissabon geplant, blieben aber fünf, weil der Rückflug gestrichen wurde. Die zusätzlichen Nächte bezahlte die Fluggesellschaft.“ Wer trug die Kosten für die zusätzlichen Nächte?",
    "options": {
      "A": "eine Reiseversicherung",
      "B": "die Reisenden selbst",
      "C": "das Hotel als Entschädigung",
      "D": "die Fluggesellschaft"
    },
    "answer": "D",
    "explanation": "Der Sprecher sagt, die Fluggesellschaft habe die Kosten für die zusätzlichen Nächte übernommen. Reiseversicherung oder Hotel werden nicht genannt.",
    "id": 298
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vortrag): „Der Mensch erinnert sich an Gelerntes am besten, wenn er es in Abständen wiederholt. Wer am Tag vor der Prüfung alles auf einmal lernt, vergisst nach einer Woche etwa 70 Prozent.“ Wie viel vergisst man nach einer Woche, wenn man alles auf einmal lernt?",
    "options": {
      "A": "ungefähr 7 Prozent",
      "B": "fast nichts",
      "C": "ungefähr 70 Prozent",
      "D": "ungefähr 30 Prozent"
    },
    "answer": "C",
    "explanation": "Die Sprecherin nennt für das Lernen auf einmal einen Verlust von etwa 70 Prozent nach einer Woche. 30 Prozent wäre der verbleibende Rest, nicht der vergessene Teil.",
    "id": 299
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Stadtrundgang): „Das Rathaus wurde im 15. Jahrhundert gebaut und nach dem Brand von 1842 im neugotischen Stil wiederaufgebaut. Der Turm allerdings stammt noch aus dem Original.“ Was ist noch im Originalzustand erhalten?",
    "options": {
      "A": "die neugotische Fassade",
      "B": "der Turm",
      "C": "die Eingangshalle",
      "D": "das gesamte Hauptgebäude"
    },
    "answer": "B",
    "explanation": "Der Sprecher sagt, dass nach dem Brand das Gebäude neu aufgebaut wurde, nur der Turm sei noch original. Die neugotische Fassade stammt erst aus dem Wiederaufbau.",
    "id": 300
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Gespräch über eine Wohnung): „Die Kaltmiete beträgt 780 Euro, dazu kommen 150 Euro Nebenkosten. Die Kaution von drei Kaltmieten müssten Sie vor dem Einzug überweisen.“ Wie hoch ist die Kaution?",
    "options": {
      "A": "780 Euro",
      "B": "930 Euro",
      "C": "2 340 Euro",
      "D": "2 790 Euro"
    },
    "answer": "C",
    "explanation": "Drei Kaltmieten zu je 780 Euro ergeben 2 340 Euro. 930 Euro wäre die Warmmiete, und 2 790 Euro würde die Nebenkosten fälschlich einbeziehen.",
    "id": 301
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Rede): „Wir haben das Ziel von 500 neuen Ausbildungsplätzen nicht erreicht, aber mit 430 immerhin 86 Prozent geschafft. Das ist ein Fortschritt gegenüber dem Vorjahr, in dem es nur 310 waren.“ Wie viele Plätze wurden im Vorjahr geschaffen?",
    "options": {
      "A": "430",
      "B": "86",
      "C": "310",
      "D": "500"
    },
    "answer": "C",
    "explanation": "310 ist die ausdrücklich genannte Vorjahreszahl. 430 gilt für das aktuelle Jahr, 500 war das Ziel und 86 ist der erreichte Prozentsatz.",
    "id": 302
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vortrag): „Die Nachfrage nach Elektroautos stieg zwar kräftig, doch der Mangel an Ladesäulen bremst den Absatz nach wie vor.“ Wie wird die Rolle der Ladesäulen dargestellt?",
    "options": {
      "A": "Sie sind der Grund für die gestiegene Nachfrage.",
      "B": "Sie sind inzwischen flächendeckend vorhanden.",
      "C": "Sie sind für Käufer unwichtig.",
      "D": "Ihr Mangel behindert weiterhin den Verkauf."
    },
    "answer": "D",
    "explanation": "Der Sprecher sagt, der Mangel an Ladesäulen bremse den Absatz. Die Nachfrage steigt trotzdem, und flächendeckend vorhanden sind sie gerade nicht.",
    "id": 303
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Auskunft am Telefon): „Das Bürgerbüro ist dienstags und donnerstags bis 18 Uhr geöffnet, an allen anderen Werktagen nur bis 13 Uhr. Für einen neuen Reisepass brauchen Sie einen Termin.“ Wann ist das Bürgerbüro nachmittags geöffnet?",
    "options": {
      "A": "montags und mittwochs",
      "B": "dienstags und donnerstags",
      "C": "an drei Werktagen der Woche",
      "D": "freitags und samstags"
    },
    "answer": "B",
    "explanation": "Nur an zwei Tagen gilt die verlängerte Öffnungszeit bis 18 Uhr, an den übrigen Werktagen endet sie um 13 Uhr und ist damit nicht nachmittags.",
    "id": 304
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Gespräch): „Anna wollte eigentlich mit dem Fahrrad kommen, nahm dann aber wegen des Regens doch den Bus. Deshalb kommt sie zehn Minuten später.“ Warum verspätet sich Anna?",
    "options": {
      "A": "Der Bus ist wegen des Regens ausgefallen.",
      "B": "Sie hat wegen des Regens den Bus genommen.",
      "C": "Ihr Fahrrad ist auf dem Weg kaputt gegangen.",
      "D": "Sie hat den Termin im Büro vergessen."
    },
    "answer": "B",
    "explanation": "Wegen des Regens wechselte Anna vom Fahrrad zum Bus, was die Verspätung erklärt. Ein Defekt oder ein Busausfall wird nicht erwähnt.",
    "id": 305
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vortrag über Ernährung): „Nicht der gelegentliche Verzehr von Süßigkeiten schadet, sondern der tägliche, unbemerkte Zuckerkonsum über Getränke, Fertigsoßen und Joghurt.“ Was wird als eigentliches Problem genannt?",
    "options": {
      "A": "der versteckte tägliche Zucker in Alltagsprodukten",
      "B": "zu wenig Flüssigkeitsaufnahme im Verlauf des Tages",
      "C": "der gelegentliche Verzehr von Süßigkeiten am Wochenende",
      "D": "fehlende Bewegung im Alltag und am Arbeitsplatz"
    },
    "answer": "A",
    "explanation": "Die Aussage stellt den unbemerkten täglichen Zuckerkonsum dem gelegentlichen Naschen gegenüber und bezeichnet nur den ersten als schädlich.",
    "id": 306
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Ansage im Zug): „In wenigen Minuten erreichen wir Würzburg. Reisende nach Nürnberg steigen bitte hier um, der Anschlusszug fährt in 12 Minuten von Gleis 4. Nach Frankfurt fahren Sie ohne Umsteigen weiter.“ Was gilt für Reisende nach Frankfurt?",
    "options": {
      "A": "Sie warten zwölf Minuten auf den Anschluss.",
      "B": "Sie bleiben im Zug sitzen.",
      "C": "Sie müssen auf Gleis 4 umsteigen.",
      "D": "Sie müssen in Nürnberg umsteigen."
    },
    "answer": "B",
    "explanation": "Nur für Nürnberg ist ein Umstieg nötig, nach Frankfurt geht es direkt weiter. Gleis 4 und die zwölf Minuten betreffen den Nürnberger Anschluss.",
    "id": 307
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Interview mit einem Architekten): „Wir wollten das Haus eigentlich aus Holz bauen, mussten aber aus Brandschutzgründen auf Beton ausweichen. Die Fassade haben wir dennoch mit Holz verkleidet.“ Woraus besteht das tragende Gebäude?",
    "options": {
      "A": "aus Stahl, mit einer Glasfassade",
      "B": "aus Holz, mit einer Betonfassade",
      "C": "aus Holz mit einer Holzfassade",
      "D": "aus Beton, mit einer Holzfassade"
    },
    "answer": "D",
    "explanation": "Aus Brandschutzgründen wurde Beton gewählt, die Außenhaut aus Holz wurde trotzdem umgesetzt. Die anderen Varianten drehen oder erfinden die Materialien.",
    "id": 308
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Hörfunkmeldung): „Die Stadt erhöht die Parkgebühren zum 1. Januar von 2,00 auf 2,50 Euro pro Stunde. Anwohnerausweise bleiben unverändert bei 30 Euro im Jahr.“ Was ändert sich nicht?",
    "options": {
      "A": "die Gebühr für den Anwohnerausweis",
      "B": "die Parkgebühr pro Stunde im Zentrum",
      "C": "die Höchstparkdauer in der Innenstadt",
      "D": "der Beginn der neuen Gebühr"
    },
    "answer": "A",
    "explanation": "Nur der Stundentarif steigt, der Anwohnerausweis bleibt bei 30 Euro. Eine Höchstparkdauer wird nicht erwähnt.",
    "id": 309
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vortrag): „Es wird oft behauptet, Multitasking mache produktiver. Experimente belegen das Gegenteil: Wer ständig zwischen Aufgaben wechselt, braucht insgesamt länger und macht mehr Fehler.“ Was belegen die Experimente laut Sprecher?",
    "options": {
      "A": "Fehler entstehen vor allem bei Aufgaben, die sehr lange dauern.",
      "B": "Multitasking steigert die Produktivität deutlich und senkt Fehler.",
      "C": "Ständiger Aufgabenwechsel verlängert die Arbeitszeit und erhöht Fehler.",
      "D": "Aufgabenwechsel ist vor allem am Vormittag schädlich, am Nachmittag nicht."
    },
    "answer": "C",
    "explanation": "Der Sprecher sagt ausdrücklich, dass Multitasking länger dauert und mehr Fehler produziert. Die anderen Aussagen widersprechen dem oder sind nicht belegt.",
    "id": 310
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vortrag): „Der Stausee fasst 45 Millionen Kubikmeter Wasser. Im Sommer sinkt der Pegel um bis zu zwölf Meter, im Frühjahr steigt er durch die Schneeschmelze wieder an.“ Wann steigt der Pegel?",
    "options": {
      "A": "im Sommer, durch starke Regenfälle",
      "B": "im Frühjahr, durch die Schneeschmelze",
      "C": "im Herbst, durch geringeren Verbrauch",
      "D": "im Winter, durch geringere Verdunstung"
    },
    "answer": "B",
    "explanation": "Der Pegel steigt laut Sprecher im Frühjahr durch die Schneeschmelze. Im Sommer sinkt er dagegen um bis zu zwölf Meter.",
    "id": 311
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Gespräch im Reisebüro): „Das Hotel kostet 89 Euro pro Nacht inklusive Frühstück. Für Halbpension kämen 18 Euro pro Person dazu. Sie wären zu zweit, also vier Nächte mit Halbpension.“ Wie hoch sind die Kosten für Unterkunft und Halbpension bei vier Nächten?",
    "options": {
      "A": "356 Euro für das Zimmer plus 144 Euro für Halbpension",
      "B": "356 Euro für das Zimmer plus 72 Euro für Halbpension",
      "C": "89 Euro für das Zimmer plus 144 Euro für Halbpension",
      "D": "267 Euro für das Zimmer plus 144 Euro für Halbpension"
    },
    "answer": "A",
    "explanation": "Vier Nächte zu 89 Euro sind 356 Euro. Halbpension kostet 18 Euro pro Person und Nacht, also 2 mal 18 mal 4, das sind 144 Euro.",
    "id": 312
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Radiobericht): „Die Gewerkschaft fordert sechs Prozent mehr Lohn, die Arbeitgeber haben drei Prozent angeboten. Eine Einigung erwartet man erst nach der nächsten Verhandlungsrunde im Februar.“ Was ist der aktuelle Stand?",
    "options": {
      "A": "Beide Seiten liegen noch drei Prozentpunkte auseinander.",
      "B": "Es gibt bereits eine Einigung auf sechs Prozent mehr Lohn.",
      "C": "Die Gewerkschaft hat ihre Forderung inzwischen zurückgezogen.",
      "D": "Die Arbeitgeber lehnen eine Erhöhung der Löhne bislang ab."
    },
    "answer": "A",
    "explanation": "Sechs Prozent Forderung gegenüber drei Prozent Angebot ergeben einen Abstand von drei Prozentpunkten. Eine Einigung steht erst im Februar an.",
    "id": 313
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vorlesung): „Das Experiment wurde in zwei Gruppen durchgeführt: Gruppe A lernte morgens, Gruppe B abends. Gruppe B schnitt im Test am nächsten Tag um etwa 15 Prozent besser ab.“ Welche Gruppe erzielte die besseren Ergebnisse?",
    "options": {
      "A": "Gruppe B, die morgens gelernt hatte",
      "B": "beide Gruppen gleich gut",
      "C": "Gruppe B, die abends gelernt hatte",
      "D": "Gruppe A, die morgens gelernt hatte"
    },
    "answer": "C",
    "explanation": "Gruppe B lernte abends und war im Test um etwa 15 Prozent besser. Die Zuordnung Gruppe A morgens ist zwar richtig, aber diese Gruppe schnitt schlechter ab.",
    "id": 314
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Telefonat): „Ich habe den Flug auf den 3. Oktober umgebucht, weil ich am 2. noch eine Prüfung habe. Die Umbuchung kostete 60 Euro, aber das ist es mir wert.“ Warum hat die Sprecherin umgebucht?",
    "options": {
      "A": "wegen einer Hochzeit in der Familie",
      "B": "wegen einer Krankheit in der Familie",
      "C": "wegen einer Prüfung am Vortag",
      "D": "weil der alte Flug zu teuer war"
    },
    "answer": "C",
    "explanation": "Am 2. Oktober hat sie noch eine Prüfung, daher fliegt sie erst am 3. Die Gebühr von 60 Euro nimmt sie in Kauf.",
    "id": 315
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Podcast): „Nur etwa jedes fünfte Unternehmen in der Region bildet überhaupt noch aus. Dabei suchen fast alle Betriebe händeringend nach Fachkräften.“ Welcher Anteil der Unternehmen bildet aus?",
    "options": {
      "A": "etwa 50 Prozent",
      "B": "etwa 20 Prozent",
      "C": "etwa 80 Prozent",
      "D": "etwa 5 Prozent"
    },
    "answer": "B",
    "explanation": "Jedes fünfte Unternehmen entspricht einem Fünftel, also etwa 20 Prozent. 80 Prozent wäre der Anteil der Betriebe, die nicht ausbilden.",
    "id": 316
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Interview): „Ich habe dreimal die Woche trainiert, jeweils eine Stunde. Nach acht Wochen hatte ich vier Kilo abgenommen, aber ehrlich gesagt hat auch die Ernährungsumstellung viel dazu beigetragen.“ Was relativiert die Sprecherin?",
    "options": {
      "A": "Sie trainierte an den Wochentagen jeweils zwei Stunden lang.",
      "B": "Sie hat in dieser Zeit tatsächlich zwei Kilo abgenommen.",
      "C": "Sie hat ihre Ernährung während des Trainings nicht verändert.",
      "D": "Sie führt den Erfolg nicht nur auf das Training zurück."
    },
    "answer": "D",
    "explanation": "Die Sprecherin sagt, auch die Ernährungsumstellung habe viel beigetragen, relativiert also die Rolle des Trainings. Die Zahlen werden korrekt mit vier Kilo und dreimal pro Woche genannt.",
    "id": 317
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Gespräch im Auto): „An der nächsten Ampel nicht rechts, sondern links abbiegen, die Brücke ist gesperrt. Danach immer geradeaus, bis du die Tankstelle siehst.“ Was soll der Fahrer tun?",
    "options": {
      "A": "an der Ampel links abbiegen und dann geradeaus fahren",
      "B": "an der Ampel geradeaus fahren",
      "C": "an der Tankstelle links abbiegen",
      "D": "an der Ampel rechts abbiegen und über die Brücke fahren"
    },
    "answer": "A",
    "explanation": "Wegen der gesperrten Brücke wird nach links gewiesen, danach geradeaus bis zur Tankstelle. Rechts abbiegen soll er ausdrücklich nicht.",
    "id": 318
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vortrag): „Bis 1990 lag die Zahl der Smartphones weltweit praktisch bei null, 2010 waren es bereits über 300 Millionen, und heute besitzen mehr als sechs Milliarden Menschen eines.“ Welche Zahl wird für das Jahr 2010 genannt?",
    "options": {
      "A": "mehr als sechs Milliarden",
      "B": "etwa 1990",
      "C": "praktisch null",
      "D": "über 300 Millionen"
    },
    "answer": "D",
    "explanation": "Für 2010 nennt der Sprecher über 300 Millionen. Null gilt für die Zeit bis 1990, sechs Milliarden für heute.",
    "id": 319
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Mitteilung der Verwaltung): „Wegen Bauarbeiten ist die Hauptstraße vom 5. bis zum 19. November für den Durchgangsverkehr gesperrt. Anlieger dürfen weiterhin zufahren. Der Busverkehr wird über die Schillerstraße umgeleitet.“ Wer darf trotz Sperrung in die Hauptstraße fahren?",
    "options": {
      "A": "Anlieger",
      "B": "der Busverkehr",
      "C": "Lieferdienste",
      "D": "Autofahrer"
    },
    "answer": "A",
    "explanation": "Gesperrt ist nur der Durchgangsverkehr, Anlieger dürfen zufahren. Die Busse werden umgeleitet und fahren also nicht durch die Hauptstraße.",
    "id": 320
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Rede): „Wir haben im letzten Jahr 42 Prozent weniger Plastik verbraucht. Das haben wir vor allem dadurch erreicht, dass wir auf Mehrwegbehälter umgestellt haben und Verpackungen vermeiden.“ Wodurch wurde die Reduktion hauptsächlich erreicht?",
    "options": {
      "A": "durch mehr Recyclinganlagen in der Region",
      "B": "durch Mehrwegbehälter und weniger Verpackung",
      "C": "durch ein Verbot von Einkaufstüten im Handel",
      "D": "durch höhere Preise für Plastikverpackungen"
    },
    "answer": "B",
    "explanation": "Der Sprecher nennt ausdrücklich die Umstellung auf Mehrweg und die Vermeidung von Verpackungen als Hauptursache.",
    "id": 321
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Gespräch): „Eigentlich wollte ich das Seminar am Freitag besuchen, aber es wurde auf den Samstag verlegt, und da arbeite ich. Also muss ich leider absagen.“ Warum sagt der Sprecher ab?",
    "options": {
      "A": "Das Seminar fällt jetzt auf seinen Arbeitstag.",
      "B": "Das Seminar ist ihm inzwischen zu teuer geworden.",
      "C": "Das Seminar wurde ersatzlos gestrichen.",
      "D": "Er ist am Freitag leider krank geworden."
    },
    "answer": "A",
    "explanation": "Die Verlegung auf Samstag kollidiert mit seiner Arbeit, deshalb sagt er ab. Gestrichen wurde das Seminar nicht.",
    "id": 322
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vortrag): „Etwa 60 Prozent der Befragten gaben an, sich mehr Homeoffice zu wünschen, 25 Prozent wollten bewusst im Büro arbeiten, der Rest war unentschieden.“ Wie groß ist der Anteil der Unentschiedenen?",
    "options": {
      "A": "85 Prozent",
      "B": "25 Prozent",
      "C": "15 Prozent",
      "D": "60 Prozent"
    },
    "answer": "C",
    "explanation": "60 plus 25 ergibt 85 Prozent, es bleiben 15 Prozent für die Unentschiedenen.",
    "id": 323
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Hörfunk): „Der Wetterdienst warnt vor Glatteis ab den späten Abendstunden. Besonders betroffen ist der Südwesten, im Norden bleibt es bei leichtem Regen bei plus drei Grad.“ Wo besteht die Glatteisgefahr?",
    "options": {
      "A": "im ganzen Land, ab dem frühen Morgen",
      "B": "im Südwesten, ab dem späten Abend",
      "C": "im Norden, ab dem frühen Morgen",
      "D": "im Westen, bei plus drei Grad"
    },
    "answer": "B",
    "explanation": "Die Warnung gilt für den Südwesten und die späten Abendstunden. Im Norden bleibt es bei leichtem Regen und plus drei Grad.",
    "id": 324
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Telefon): „Ihr Antrag ist bei uns eingegangen, es fehlt aber noch die Kopie Ihres Ausweises. Sobald wir die haben, dauert die Bearbeitung etwa zehn Werktage.“ Was muss der Antragsteller noch tun?",
    "options": {
      "A": "eine Ausweiskopie nachreichen",
      "B": "den Antrag neu stellen",
      "C": "persönlich im Amt erscheinen",
      "D": "zehn Werktage warten, ohne etwas zu tun"
    },
    "answer": "A",
    "explanation": "Es fehlt nur die Ausweiskopie. Die zehn Werktage beginnen erst, wenn sie vorliegt, ein Neuantrag oder Erscheinen im Amt ist nicht verlangt.",
    "id": 325
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vorlesung über Städte): „In Kopenhagen liegt der Radverkehrsanteil bei etwa 49 Prozent der Wege zur Arbeit oder zur Schule. In deutschen Großstädten sind es im Schnitt weniger als 15 Prozent.“ Was zeigt der Vergleich?",
    "options": {
      "A": "Deutsche Städte haben mehr Radfahrer im Alltag als Kopenhagen.",
      "B": "Der Radverkehr hat in Kopenhagen einen weit höheren Anteil.",
      "C": "In Kopenhagen nutzen etwa 15 Prozent der Menschen das Rad.",
      "D": "Der Radverkehrsanteil ist in beiden Ländern gleich hoch."
    },
    "answer": "B",
    "explanation": "49 Prozent in Kopenhagen stehen unter 15 Prozent in deutschen Großstädten gegenüber. Die Zahl 15 betrifft Deutschland, nicht Kopenhagen.",
    "id": 326
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Gespräch im Büro): „Bitte schicken Sie den Bericht nicht an Frau Lenz, sondern direkt an Herrn Brandt. Frau Lenz ist diese Woche im Urlaub und wird erst am Montag zurück sein.“ An wen soll der Bericht gehen?",
    "options": {
      "A": "an niemanden bis Montag",
      "B": "an beide gleichzeitig",
      "C": "an Herrn Brandt",
      "D": "an Frau Lenz"
    },
    "answer": "C",
    "explanation": "Die Sprecherin sagt ausdrücklich nicht an Frau Lenz, sondern an Herrn Brandt. Frau Lenz ist im Urlaub.",
    "id": 327
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vortrag): „Die Zahl der Wölfe in Deutschland ist seit 2000 von einem einzelnen Rudel auf über 200 Rudel gestiegen. Konflikte gibt es vor allem mit Schäfern, deren Herden gelegentlich angegriffen werden.“ Mit wem gibt es vor allem Konflikte?",
    "options": {
      "A": "mit Schäfern",
      "B": "mit Landwirten, die Getreide anbauen",
      "C": "mit Jägern",
      "D": "mit Anwohnern in Städten"
    },
    "answer": "A",
    "explanation": "Genannt werden ausdrücklich Schäfer, deren Herden angegriffen werden. Jäger und Städter kommen im Text nicht vor.",
    "id": 328
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Anzeige): „Wir suchen ab sofort eine Aushilfe für unser Café, Arbeitszeit Samstag und Sonntag von 8 bis 14 Uhr. Bezahlung 13,50 Euro pro Stunde. Erfahrung im Service ist wünschenswert, aber keine Bedingung.“ Welche Voraussetzung gilt?",
    "options": {
      "A": "Es ist eine abgeschlossene Ausbildung nötig.",
      "B": "Die Stelle gilt für den Dienst unter der Woche.",
      "C": "Die Aushilfe muss Vollzeit arbeiten.",
      "D": "Erfahrung ist erwünscht, aber nicht zwingend."
    },
    "answer": "D",
    "explanation": "Erfahrung im Service wird ausdrücklich als wünschenswert, aber nicht notwendig beschrieben. Gearbeitet wird am Wochenende für je sechs Stunden.",
    "id": 329
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Interview): „Mein Vater hat mich stark geprägt, aber beruflich habe ich mich bewusst gegen sein Handwerk entschieden. Ich wollte unbedingt in die Forschung.“ Welchen Weg hat die Sprecherin gewählt?",
    "options": {
      "A": "das Handwerk ihres Vaters in der Werkstatt",
      "B": "ein Studium der Betriebswirtschaft an der Universität",
      "C": "eine Tätigkeit im Verlagswesen der Region",
      "D": "die Wissenschaft statt des väterlichen Handwerks"
    },
    "answer": "D",
    "explanation": "Sie hat sich gegen das Handwerk des Vaters und für die Forschung entschieden. Andere Berufe werden nicht genannt.",
    "id": 330
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Podcast): „Das Training dauert acht Wochen. In den ersten vier Wochen steigern wir langsam die Belastung, danach halten wir sie konstant, um den Körper nicht zu überfordern.“ Was geschieht in der zweiten Hälfte des Trainings?",
    "options": {
      "A": "Die Belastung bleibt gleich.",
      "B": "Die Belastung wird weiter gesteigert.",
      "C": "Die Belastung wird halbiert.",
      "D": "Das Training wird ausgesetzt."
    },
    "answer": "A",
    "explanation": "Nach vier Wochen langsamer Steigerung wird die Belastung konstant gehalten, damit der Körper nicht überfordert wird.",
    "id": 331
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Durchsage im Supermarkt): „Nur heute: Bei einem Einkauf ab 50 Euro erhalten Sie zehn Prozent Rabatt auf Ihren gesamten Einkauf, mit Kundenkarte sogar fünfzehn Prozent.“ Wie viel Rabatt erhält ein Kunde mit Karte bei einem Einkauf von 60 Euro?",
    "options": {
      "A": "9 Euro",
      "B": "6 Euro",
      "C": "5 Euro",
      "D": "15 Euro"
    },
    "answer": "A",
    "explanation": "Mit Kundenkarte gelten 15 Prozent, bei 60 Euro sind das 9 Euro. Sechs Euro wären der normale Rabatt von zehn Prozent.",
    "id": 332
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Rundfunk): „Der neue Bahnhof sollte ursprünglich 2020 fertig sein, wurde aber erst 2024 eröffnet. Die Kosten stiegen von 1,2 auf 2,1 Milliarden Euro.“ Wie viel teurer wurde das Projekt?",
    "options": {
      "A": "um 0,9 Milliarden Euro",
      "B": "um 2,1 Milliarden Euro",
      "C": "um 4 Milliarden Euro",
      "D": "um 1,2 Milliarden Euro"
    },
    "answer": "A",
    "explanation": "Die Differenz zwischen 2,1 und 1,2 Milliarden ist 0,9 Milliarden Euro. Vier Jahre bezieht sich auf die Verzögerung, nicht auf die Kosten.",
    "id": 333
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Gespräch): „Wenn du früher kommen könntest, wäre das super, wir wollen schon um 17 Uhr anfangen. Normalerweise beginnen wir erst um 18 Uhr, aber heute müssen alle um 20 Uhr gehen.“ Wann beginnt das Treffen heute?",
    "options": {
      "A": "um 18 Uhr",
      "B": "um 16 Uhr",
      "C": "um 20 Uhr",
      "D": "um 17 Uhr"
    },
    "answer": "D",
    "explanation": "Heute will man schon um 17 Uhr anfangen, weil alle um 20 Uhr gehen müssen. 18 Uhr ist der übliche Beginn.",
    "id": 334
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Vortrag): „Je höher die Temperatur, desto schneller laufen chemische Reaktionen ab. Bei einer Erhöhung um zehn Grad verdoppelt sich die Geschwindigkeit häufig.“ Was passiert bei einer Temperaturerhöhung um zehn Grad?",
    "options": {
      "A": "Die Reaktion läuft häufig doppelt so schnell ab.",
      "B": "Die Reaktion kommt häufig zum Stillstand.",
      "C": "Die Reaktion bleibt bei höherer Temperatur unverändert.",
      "D": "Die Reaktion läuft etwa halb so schnell ab."
    },
    "answer": "A",
    "explanation": "Der Sprecher sagt, die Geschwindigkeit verdopple sich häufig. Die anderen Aussagen widersprechen der Je-desto-Beziehung.",
    "id": 335
  },
  {
    "domain": "hoeren_detail",
    "question": "Transkript (Anweisung am Telefon): „Drücken Sie die Eins für Rechnungsfragen, die Zwei für technische Probleme und die Drei, wenn Sie einen Vertrag kündigen möchten. Für alle anderen Anliegen bleiben Sie bitte in der Leitung.“ Was tut ein Kunde, der seinen Vertrag beenden will?",
    "options": {
      "A": "Er drückt die Drei.",
      "B": "Er bleibt in der Leitung.",
      "C": "Er drückt die Zwei.",
      "D": "Er drückt die Eins."
    },
    "answer": "A",
    "explanation": "Die Drei ist für Kündigungen vorgesehen. Eins gilt für Rechnungen, Zwei für technische Probleme, und in der Leitung bleibt, wer ein anderes Anliegen hat.",
    "id": 336
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Radiointerview: Moderatorin: „Sie haben das Projekt trotz massiver Kritik fortgeführt.“ Professor Brandt: „Kritik gehört zur Wissenschaft. Wer sich davon lähmen lässt, sollte keine Forschung betreiben.“ Wie steht Professor Brandt zur Kritik?",
    "options": {
      "A": "Er findet Kritik ungerecht und weist sie empört zurück.",
      "B": "Er hält Kritik für normal und lässt sich davon nicht aufhalten.",
      "C": "Er nimmt Kritik ernst und stoppt deshalb das gesamte Forschungsprojekt.",
      "D": "Er bedauert, dass die Forschung so oft kritisiert wird."
    },
    "answer": "B",
    "explanation": "Brandt nennt Kritik einen selbstverständlichen Teil der Wissenschaft und lehnt es ab, sich lähmen zu lassen. Er ist weder empört noch bricht er das Projekt ab, und von Bedauern ist keine Rede.",
    "id": 337
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch unter Kollegen: „Ich hätte nie gedacht, dass die Umstellung so reibungslos klappt. Ehrlich gesagt, ich war ziemlich skeptisch.“ Welche Haltung äußert die Sprecherin?",
    "options": {
      "A": "Sie ist gleichgültig und hat sich für die Umstellung nicht interessiert.",
      "B": "Sie ist enttäuscht, weil ihre Skepsis sich bestätigt hat.",
      "C": "Sie ist verärgert, weil man sie zu spät informiert hat.",
      "D": "Sie ist positiv überrascht, weil sie mit Problemen gerechnet hatte."
    },
    "answer": "D",
    "explanation": "Die Wendung „hätte nie gedacht“ zusammen mit „skeptisch“ zeigt Überraschung ins Positive. Die Umstellung klappte ja gerade reibungslos, also wurde die Skepsis nicht bestätigt.",
    "id": 338
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Vortragsende: „Ich fasse zusammen: Die Zahlen sind eindeutig, doch ob daraus eine Handlungsempfehlung folgt, darf bezweifelt werden.“ Was will der Redner vor allem ausdrücken?",
    "options": {
      "A": "Die Daten sind unzuverlässig und sollten neu erhoben werden.",
      "B": "Er hat die Daten selbst nicht verstanden und bittet um Hilfe.",
      "C": "Die Daten sind klar, aber ihre praktische Folgerung ist umstritten.",
      "D": "Die Zahlen belegen sicher, dass sofort gehandelt werden muss."
    },
    "answer": "C",
    "explanation": "Der Redner trennt zwischen eindeutigen Zahlen und der Frage, was daraus folgt. Er bezweifelt nur die Handlungsempfehlung, nicht die Datenqualität.",
    "id": 339
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Podiumsdiskussion: „Natürlich kann man das Tempolimit befürworten. Nur sollte man dann auch sagen, wer die Kontrollen bezahlen soll.“ Welche Absicht verfolgt der Sprecher?",
    "options": {
      "A": "Er will das Tempolimit mit Nachdruck und ohne Vorbehalt unterstützen.",
      "B": "Er will auf ein ungelöstes praktisches Problem des Vorschlags hinweisen.",
      "C": "Er will die Kontrollen im Straßenverkehr für teuer und überflüssig erklären.",
      "D": "Er will zu einem anderen Thema wechseln, weil ihn die Debatte langweilt."
    },
    "answer": "B",
    "explanation": "Mit „Natürlich … nur“ räumt er zunächst etwas ein und bringt dann einen Einwand zur Finanzierung. Das ist weder volle Zustimmung noch Ablehnung der Kontrollen.",
    "id": 340
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Telefonat: „Du meinst also, ich soll einfach abwarten? Na, das ist ja ein toller Rat.“ Wie ist die Äußerung gemeint?",
    "options": {
      "A": "Wörtlich: Sie findet den Rat tatsächlich ausgezeichnet.",
      "B": "Neutral: Sie stellt lediglich eine Verständnisfrage.",
      "C": "Ironisch: Die Sprecherin hält den Rat für wenig hilfreich.",
      "D": "Dankbar: Sie möchte sich für die Hilfe bedanken."
    },
    "answer": "C",
    "explanation": "Der Ausdruck „toller Rat“ steht im Kontrast zu der skeptischen Nachfrage und ist ironisch gemeint. Eine bloße Rückfrage oder ein Dank passen nicht zum Tonfall.",
    "id": 341
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Nachrichtenkommentar: „Die Regierung spricht von einem Durchbruch. Wer die Details liest, findet eher einen Kompromiss, der niemandem wehtut und kaum etwas ändert.“ Welche Position vertritt der Kommentator?",
    "options": {
      "A": "Er lehnt die Einigung ab, weil sie für die Wirtschaft zu radikal sei.",
      "B": "Er bewertet die Einigung als weniger bedeutsam, als die Regierung behauptet.",
      "C": "Er teilt die Einschätzung der Regierung und lobt den Kompromiss als Erfolg.",
      "D": "Er enthält sich einer Bewertung und berichtet sachlich über die Einigung der Parteien."
    },
    "answer": "B",
    "explanation": "Der Kommentator stellt den „Durchbruch“ der Regierung dem „Kompromiss, der kaum etwas ändert“ gegenüber. Er wertet also kritisch und nicht neutral.",
    "id": 342
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Interview mit einer Architektin: „Ich baue nicht gegen die Natur, sondern mit ihr. Das klingt nach Werbung, ist aber schlicht Notwendigkeit.“ Was will sie damit sagen?",
    "options": {
      "A": "Sie lehnt den Einbezug der Natur im Bauwesen als unpraktisch und teuer ab.",
      "B": "Ihr Ansatz ist reine Werbung, die keine praktische Grundlage im Bauwesen hat.",
      "C": "Ihr Ansatz klingt wie ein Slogan, ergibt sich aber aus der Sache selbst.",
      "D": "Sie baut künftig Holzhäuser, weil sie sich gut bewerben lassen."
    },
    "answer": "C",
    "explanation": "Sie räumt ein, dass der Satz wie Werbung klingt, betont aber, dass er einer realen Notwendigkeit entspricht. Eine Ablehnung der Natur ist nicht gemeint.",
    "id": 343
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Teamsitzung: Leiter: „Ich nehme Ihre Bedenken ernst, aber der Termin steht.“ Welche Absicht hat der Leiter?",
    "options": {
      "A": "Er verschiebt den Termin, weil die Bedenken überzeugen.",
      "B": "Er zeigt Verständnis, hält aber an der Entscheidung fest.",
      "C": "Er weist die Bedenken als unwichtig und lächerlich zurück.",
      "D": "Er bittet das Team, den Termin selbst neu zu planen."
    },
    "answer": "B",
    "explanation": "Der Satz verbindet Verständnis („ernst nehmen“) mit einer unveränderten Entscheidung („der Termin steht“). Eine Verschiebung oder ein Spott liegt nicht vor.",
    "id": 344
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Hörfunkbeitrag: „Manche Experten warnen vor einer Blase. Andere sprechen von gesundem Wachstum. Wer recht hat, wird erst die Zukunft zeigen.“ Wie positioniert sich der Autor?",
    "options": {
      "A": "Er hält die Debatte für künstlich erfunden und überflüssig.",
      "B": "Er schließt sich der Warnung vor einer Blase an.",
      "C": "Er widerlegt die Warnungen mit eigenen Zahlen und Studien.",
      "D": "Er gibt beide Sichtweisen wieder und legt sich nicht fest."
    },
    "answer": "D",
    "explanation": "Der Autor stellt zwei Positionen nebeneinander und schließt mit dem Hinweis, dass nur die Zukunft entscheidet. Das ist eine offene, unparteiische Haltung.",
    "id": 345
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch in einer Redaktion: „Der Artikel ist gut recherchiert, keine Frage. Aber er liest sich wie eine Pressemitteilung.“ Was kritisiert die Sprecherin?",
    "options": {
      "A": "Die ungenaue Recherche und die vielen sachlichen Fehler im Text.",
      "B": "Die Wahl des Themas, das niemanden interessiert.",
      "C": "Die zu große Länge des Artikels für die Zeitung.",
      "D": "Die fehlende kritische Distanz im Ton, nicht die Recherche."
    },
    "answer": "D",
    "explanation": "Sie lobt zuerst die Recherche und kritisiert dann den Stil, der an eine Pressemitteilung erinnert. Es geht also um fehlende Distanz, nicht um Fehler oder Länge.",
    "id": 346
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch am Telefon: „Sie haben mir versprochen, dass das Paket bis Dienstag ankommt. Jetzt ist es Freitag. Ich möchte wissen, was Sie dagegen unternehmen.“ Welche Sprechabsicht hat die Anruferin?",
    "options": {
      "A": "Sie bietet an, das Paket selbst bei der Post abzuholen.",
      "B": "Sie beschwert sich und fordert eine konkrete Lösung.",
      "C": "Sie fragt höflich nach den Öffnungszeiten der Filiale.",
      "D": "Sie bedankt sich für die schnelle Lieferung."
    },
    "answer": "B",
    "explanation": "Der Verweis auf das gebrochene Versprechen und die Frage nach Maßnahmen zeigen eine Beschwerde mit Forderung. Dank oder Angebote kommen nicht vor.",
    "id": 347
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Kommentar im Radio: „Es wäre naiv zu glauben, dass sich Gewohnheiten über Nacht ändern. Genauso naiv wäre es aber, deshalb gar nichts zu versuchen.“ Welche Haltung vertritt der Kommentator?",
    "options": {
      "A": "Er erwartet einen schnellen und tiefgreifenden Wandel der Gewohnheiten.",
      "B": "Er hält eine Veränderung von Gewohnheiten für unmöglich und sinnlos.",
      "C": "Er plädiert für realistische, aber dennoch entschlossene Schritte.",
      "D": "Er rät, die Sache dem Zufall zu überlassen und abzuwarten."
    },
    "answer": "C",
    "explanation": "Der Kommentator warnt vor zwei Extremen: überzogene Erwartungen und Untätigkeit. Er vertritt eine Mittelposition, die Handeln mit Realismus verbindet.",
    "id": 348
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch zwischen Studierenden: „Das Seminar war nicht schlecht, aber wirklich viel habe ich nicht mitgenommen.“ Wie bewertet die Sprecherin das Seminar?",
    "options": {
      "A": "Unklar: Sie war bei dem Seminar gar nicht anwesend.",
      "B": "Vernichtend: Das Seminar war ein großer Reinfall für die Teilnehmer.",
      "C": "Eher zurückhaltend: Es war in Ordnung, aber nicht lehrreich.",
      "D": "Begeistert: Sie hat dort sehr viel Neues gelernt."
    },
    "answer": "C",
    "explanation": "„Nicht schlecht“ plus „nicht viel mitgenommen“ ergibt ein gedämpft negatives Urteil. Begeisterung wäre widersprüchlich, ein vernichtendes Urteil zu stark.",
    "id": 349
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Vortragsdiskussion: Zuhörer: „Ihre These klingt plausibel.“ Referent: „Plausibel ist das falsche Wort. Sie ist belegt, und zwar mehrfach.“ Was möchte der Referent klarstellen?",
    "options": {
      "A": "Seine These ist bisher eine Vermutung ohne ausreichende Belege.",
      "B": "Seine These stammt gar nicht von ihm selbst, sondern von Kollegen.",
      "C": "Seine These beruht auf Belegen und ist mehr als nur einleuchtend.",
      "D": "Seine These ist falsch, aber sprachlich sehr gut formuliert."
    },
    "answer": "C",
    "explanation": "Der Referent korrigiert das Wort „plausibel“ und betont die mehrfachen Belege. Es geht um die Stärke der Beweislage, nicht um Urheberschaft oder Fehler.",
    "id": 350
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Radiosendung über Homeoffice: „Die Studie zeigt: Wer von zu Hause arbeitet, ist produktiver. Allerdings wurden nur Mitarbeiter befragt, die ohnehin zufrieden waren.“ Was deutet der zweite Satz an?",
    "options": {
      "A": "Die befragten Mitarbeiter arbeiten an ihren Büroarbeitsplätzen im Betrieb.",
      "B": "Die Studie wurde von der Firma bewusst verfälscht, um Erfolge zu zeigen.",
      "C": "Die Studie beweist eindeutig die höhere Produktivität der Befragten.",
      "D": "Die Aussagekraft der Studie ist wegen der Auswahl der Befragten begrenzt."
    },
    "answer": "D",
    "explanation": "„Allerdings“ leitet eine Einschränkung ein: Eine Auswahl zufriedener Befragter verzerrt das Ergebnis. Von Fälschung ist nicht die Rede, und die Aussage „eindeutig“ wird relativiert.",
    "id": 351
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Statement einer Ministerin: „Ich bedauere, dass es zu Missverständnissen gekommen ist. An der Sache selbst ändert das nichts.“ Wie lässt sich die Äußerung zusammenfassen?",
    "options": {
      "A": "Sie kündigt ihren Rücktritt an.",
      "B": "Sie entschuldigt sich für ihre Entscheidung und nimmt sie zurück.",
      "C": "Sie macht die Journalisten für die Entscheidung verantwortlich.",
      "D": "Sie zeigt Bedauern über die Kommunikation, bleibt aber bei ihrer Linie."
    },
    "answer": "D",
    "explanation": "Bedauert wird nur das Missverständnis, nicht die Entscheidung („an der Sache ändert das nichts“). Es gibt weder einen Rücktritt noch eine Rücknahme.",
    "id": 352
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch im Büro: „Mir ist klar, dass wir sparen müssen. Nur frage ich mich, warum ausgerechnet bei der Weiterbildung.“ Was ist die Absicht des Sprechers?",
    "options": {
      "A": "Er lehnt Sparmaßnahmen in der Firma entschieden ab und fordert deutlich mehr Geld.",
      "B": "Er möchte selbst an einer teuren Weiterbildung im nächsten Jahr teilnehmen.",
      "C": "Er schlägt vor, an anderer Stelle noch mehr Geld für Seminare auszugeben.",
      "D": "Er akzeptiert das Sparen im Prinzip, kritisiert aber die Auswahl der Kürzung."
    },
    "answer": "D",
    "explanation": "Er räumt die Notwendigkeit des Sparens ein und stellt dann infrage, wo gekürzt wird. Das ist eine gezielte, keine grundsätzliche Kritik.",
    "id": 353
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Rezension im Kulturradio: „Der Film will viel und erreicht erstaunlich wenig. Die Bilder sind beeindruckend, die Geschichte bleibt blass.“ Welches Fazit zieht der Rezensent?",
    "options": {
      "A": "Der Film ist optisch eher schwach, aber inhaltlich ziemlich stark.",
      "B": "Der Film ist sowohl optisch als auch inhaltlich gelungen und stark.",
      "C": "Der Film ist zu kurz, um ihn zu beurteilen, aber sehr schön.",
      "D": "Der Film beeindruckt optisch, überzeugt aber inhaltlich kaum."
    },
    "answer": "D",
    "explanation": "Die Gegenüberstellung von „beeindruckenden Bildern“ und „blasser Geschichte“ ergibt ein gemischtes Urteil mit negativem Schwerpunkt auf der Handlung.",
    "id": 354
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Interview: „Ob ich stolz bin? Stolz ist ein großes Wort. Ich bin vor allem erleichtert, dass es vorbei ist.“ Was sagt die Sprecherin über ihr Gefühl?",
    "options": {
      "A": "Sie bereut, dass das Projekt beendet ist und nicht weiterläuft.",
      "B": "Sie ist wütend über die schlechte Organisation des Projekts.",
      "C": "Sie empfindet vor allem Erleichterung und weniger Stolz.",
      "D": "Sie ist überschwänglich stolz auf ihre Leistung."
    },
    "answer": "C",
    "explanation": "Sie weist das Wort „stolz“ als zu groß zurück und nennt Erleichterung als Hauptgefühl. Reue oder Wut werden nicht erwähnt.",
    "id": 355
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch über Wohnungssuche: „Die Wohnung ist schön, aber die Miete? Da würde ich lieber noch einmal nachrechnen.“ Was ist die Absicht der Sprecherin?",
    "options": {
      "A": "Sie findet die Wohnung hässlich und zu klein für die Familie.",
      "B": "Sie hat Zweifel an der Bezahlbarkeit und rät zur Vorsicht.",
      "C": "Sie bietet an, die Miete für die Wohnung zu übernehmen.",
      "D": "Sie will die Wohnung gleich am nächsten Tag mieten."
    },
    "answer": "B",
    "explanation": "Die rhetorische Frage zur Miete und der Rat nachzurechnen zeigen Skepsis gegenüber den Kosten, trotz des Lobs für die Wohnung.",
    "id": 356
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Ansprache: „Wir haben die Ziele nicht erreicht. Das müssen wir offen sagen. Aber wir wissen nun, was nicht funktioniert, und das ist ein Gewinn.“ Welche Haltung nimmt der Redner ein?",
    "options": {
      "A": "Er gibt anderen die Schuld am Misserfolg.",
      "B": "Er verschweigt das Scheitern, um die Stimmung zu schützen.",
      "C": "Er räumt das Scheitern ein und sieht darin einen Lerneffekt.",
      "D": "Er will das Projekt sofort aufgeben."
    },
    "answer": "C",
    "explanation": "Der Redner nennt das Verfehlen der Ziele offen, wertet es aber als Erkenntnisgewinn. Er verschweigt nichts und verteilt keine Schuld.",
    "id": 357
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch: „Ich will ja nichts sagen, aber das Protokoll wäre nach zwei Wochen schon langsam fällig.“ Welche Absicht steckt hinter der Äußerung?",
    "options": {
      "A": "Sie lobt die schnelle Arbeit des Kollegen bei dem Protokoll.",
      "B": "Sie fragt, was in einem Protokoll eigentlich stehen soll.",
      "C": "Sie erinnert indirekt und höflich an eine überfällige Aufgabe.",
      "D": "Sie bittet den Kollegen, das Protokoll gar nicht zu schreiben."
    },
    "answer": "C",
    "explanation": "Die Formulierung „ich will ja nichts sagen, aber“ ist eine indirekte, höfliche Mahnung. Wörtlich genommen würde sie dem Sinn widersprechen.",
    "id": 358
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Fachvortrag: „Die Methode ist nicht neu, aber ihre Anwendung auf diese Fragestellung schon.“ Was betont der Redner?",
    "options": {
      "A": "Die Methode wurde erst vor wenigen Tagen entwickelt.",
      "B": "Die Fragestellung ist bereits seit Jahren gelöst.",
      "C": "Weder die Methode noch ihre Anwendung auf die Frage sind neu.",
      "D": "Das Neue liegt in der Anwendung, nicht in der Methode."
    },
    "answer": "D",
    "explanation": "Die Gegenüberstellung „nicht neu … aber schon“ verschiebt die Neuheit auf die Anwendung. Eine völlig neue Methode oder eine altbekannte Anwendung wird nicht behauptet.",
    "id": 359
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Hörfunkdiskussion: Sprecher A: „Mehr Kontrolle schafft mehr Sicherheit.“ Sprecher B: „Oder mehr Misstrauen.“ Welche Funktion hat die Antwort von Sprecher B?",
    "options": {
      "A": "Sie bestätigt die Aussage und ergänzt sie um ein Beispiel.",
      "B": "Sie stellt einen Gegenpunkt auf und bezweifelt die Behauptung.",
      "C": "Sie wechselt abrupt zu einem ganz anderen Thema der laufenden Debatte.",
      "D": "Sie wiederholt Wort für Wort den Satz des ersten Sprechers."
    },
    "answer": "B",
    "explanation": "Das einleitende „Oder“ bietet eine Alternativdeutung an und widerspricht damit der Gleichung von Kontrolle und Sicherheit.",
    "id": 360
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch bei der Arbeit: „Wenn Sie mich fragen, ist das Ganze schlecht durchdacht. Aber Sie fragen ja nicht.“ Wie ist der zweite Satz gemeint?",
    "options": {
      "A": "Als sachliche Frage nach ihrer Meinung.",
      "B": "Als Vorwurf: Die Sprecherin fühlt sich übergangen.",
      "C": "Als Lob für die gute Gesprächsführung des Gegenübers.",
      "D": "Als Entschuldigung für ihr langes Schweigen."
    },
    "answer": "B",
    "explanation": "Der Nachsatz „Aber Sie fragen ja nicht“ ist ein indirekter Vorwurf, dass ihre Meinung nicht gefragt wird. Eine Entschuldigung oder ein Lob liegt darin nicht.",
    "id": 361
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Reportage: „Die Bewohner reagieren gelassen auf die Pläne. Man hat in dieser Gegend schon viele Versprechen gehört.“ Was lässt sich daraus schließen?",
    "options": {
      "A": "Die Gelassenheit beruht auf Skepsis gegenüber den Versprechen.",
      "B": "Die Bewohner planen Proteste gegen das Vorhaben in der Gegend.",
      "C": "Die Bewohner freuen sich auf die Pläne und erwarten schnelle Hilfe.",
      "D": "Die Bewohner wissen noch nichts von den Plänen der Stadt."
    },
    "answer": "A",
    "explanation": "Der Hinweis auf „viele Versprechen“ erklärt die Gelassenheit: Man glaubt nicht recht daran. Begeisterung oder Protest wären mit der Beschreibung unvereinbar.",
    "id": 362
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Rede zur Verabschiedung: „Sie haben uns gefordert, manchmal auch genervt, aber vor allem haben Sie uns besser gemacht.“ Welche Absicht verfolgt die Rednerin?",
    "options": {
      "A": "Sie kündigt an, die Person im kommenden Jahr durch jemand Neuen zu ersetzen.",
      "B": "Sie würdigt die Person trotz kleiner Reibungen ausdrücklich positiv.",
      "C": "Sie kritisiert die Person deutlich für ihre Fehler im Team.",
      "D": "Sie bittet die Person, noch länger im Unternehmen zu bleiben."
    },
    "answer": "B",
    "explanation": "Die Aufzählung endet mit „vor allem besser gemacht“, also mit einem Lob. Kleine Reibungen werden erwähnt, aber nicht gewichtet.",
    "id": 363
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Radiobeitrag über ein Gesetz: „Befürworter nennen es überfällig, Gegner sprechen von Symbolpolitik. Fest steht nur, dass es bislang niemand zu Ende gelesen hat.“ Welche Haltung zeigt der Autor im letzten Satz?",
    "options": {
      "A": "Er bedauert, dass das Gesetz so kurz und in Teilen lückenhaft ist.",
      "B": "Er unterstützt das Gesetz und lobt die Arbeit der Politiker.",
      "C": "Er lehnt das Gesetz mit verfassungsrechtlichen Argumenten ab.",
      "D": "Er äußert ironisch Zweifel an der Sachkenntnis der Debattierenden."
    },
    "answer": "D",
    "explanation": "Der Schluss ist zugespitzt und ironisch: Die Debatte laufe, ohne dass jemand den Text kenne. Eine Position zum Gesetz selbst nimmt er nicht ein.",
    "id": 364
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Interview mit einem Trainer: „Ich verlange viel von meinen Spielern, aber ich verlange es zuerst von mir selbst.“ Welche Haltung kommt darin zum Ausdruck?",
    "options": {
      "A": "Er sieht sich in der Pflicht, selbst Vorbild zu sein.",
      "B": "Er stellt hohe Anforderungen, ohne sich selbst zu prüfen.",
      "C": "Er möchte die Verantwortung auf die Spieler abwälzen.",
      "D": "Er fordert von seinen Spielern weniger als von anderen Trainern."
    },
    "answer": "A",
    "explanation": "Die Reihenfolge „zuerst von mir selbst“ zeigt Selbstverpflichtung und Vorbildfunktion. Eine Abwälzung der Verantwortung wird gerade ausgeschlossen.",
    "id": 365
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch im Reisebüro: Kundin: „Ist das Hotel wirklich so ruhig, wie im Prospekt steht?“ Beraterin: „Ruhig ist relativ. Direkt an der Promenade wird es abends lebhaft.“ Was will die Beraterin vermitteln?",
    "options": {
      "A": "Der Prospekt enthält absichtlich falsche Angaben.",
      "B": "Das Hotel ist laut und wird deshalb nicht empfohlen.",
      "C": "Die Ruhe hängt von der Lage ab und gilt nicht uneingeschränkt.",
      "D": "Die Kundin soll das Hotel noch am selben Tag online buchen."
    },
    "answer": "C",
    "explanation": "Die Beraterin relativiert die Prospektaussage, ohne das Hotel abzulehnen. Sie weist auf abendlichen Betrieb an der Promenade hin.",
    "id": 366
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Nachrichtenbeitrag: „Die Gewerkschaft fordert sechs Prozent mehr Lohn. Die Arbeitgeber nennen das unrealistisch und bieten drei.“ Wie stehen die Parteien zueinander?",
    "options": {
      "A": "Sie haben sich bereits auf einen Kompromiss geeinigt.",
      "B": "Sie liegen in der Lohnfrage noch deutlich auseinander.",
      "C": "Beide Seiten fordern denselben Prozentsatz.",
      "D": "Die Gewerkschaft hat ihre Forderung zurückgezogen."
    },
    "answer": "B",
    "explanation": "Sechs gegen drei Prozent und das Wort „unrealistisch“ zeigen einen offenen Konflikt. Von einer Einigung ist im Text nichts zu hören.",
    "id": 367
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch: „Ich sage nicht, dass du unrecht hast. Ich sage nur, dass es auch anders gehen könnte.“ Welche Absicht hat die Sprecherin?",
    "options": {
      "A": "Sie möchte eine Alternative anbieten, ohne den anderen zu kritisieren.",
      "B": "Sie möchte dem anderen in der Sache deutlich widersprechen und ihn korrigieren.",
      "C": "Sie gibt zu, dass sie das Thema fachlich nicht gut versteht.",
      "D": "Sie möchte das Gespräch an dieser Stelle höflich beenden und gehen."
    },
    "answer": "A",
    "explanation": "Die doppelte Formulierung entschärft den Einwand: Sie bestreitet das Gegenüber nicht, schlägt aber einen anderen Weg vor.",
    "id": 368
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Kommentar zur Bahnreform: „Wer Pünktlichkeit will, muss investieren. Das kann man bedauern, aber nicht umgehen.“ Was meint der Kommentator?",
    "options": {
      "A": "Verbesserungen sind nur gegen hohe Investitionen zu bekommen.",
      "B": "Pünktlichkeit lässt sich auch durch Sparen und Straffung erreichen.",
      "C": "Die Bahn war in den letzten Jahren auffallend pünktlich unterwegs.",
      "D": "Investitionen in die Bahn bringen laut Kommentator keine Verbesserung."
    },
    "answer": "A",
    "explanation": "„Muss investieren“ und „nicht umgehen“ zeigen die Alternativlosigkeit der Investition. Sparen als Weg zur Pünktlichkeit wird ausdrücklich ausgeschlossen.",
    "id": 369
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Vortrag: „Man könnte einwenden, dass die Stichprobe zu klein sei. Das stimmt, und deshalb bezeichne ich die Ergebnisse auch als vorläufig.“ Wie geht der Redner mit dem Einwand um?",
    "options": {
      "A": "Er zieht seine Studie wegen der kleinen Stichprobe von der Konferenz zurück.",
      "B": "Er überhört den Einwand und fährt mit seinem Vortrag einfach fort.",
      "C": "Er erkennt den Einwand an und schränkt seine Aussage entsprechend ein.",
      "D": "Er weist den Einwand als unbegründet zurück und sieht keinen Änderungsbedarf."
    },
    "answer": "C",
    "explanation": "Mit „Das stimmt“ akzeptiert er die Kritik und nennt die Resultate „vorläufig“. Das ist eine Einschränkung, kein Widerruf.",
    "id": 370
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Radiogespräch über Social Media: „Ich nutze die Plattform gern, doch ich lasse sie nicht mehr über meinen Tag bestimmen.“ Welche Einstellung zeigt der Sprecher?",
    "options": {
      "A": "Er hält die Plattform für gefährlich und nutzlos.",
      "B": "Er hat die Nutzung der Plattform inzwischen eingestellt.",
      "C": "Er nutzt die Plattform bewusst und mit Selbstkontrolle.",
      "D": "Er verbringt den ganzen Tag auf der Plattform."
    },
    "answer": "C",
    "explanation": "„Gern nutzen“ und „nicht mehr bestimmen lassen“ ergeben einen kontrollierten Umgang. Weder völliger Verzicht noch Abhängigkeit liegt vor.",
    "id": 371
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Interview mit einer Politikerin: „Ich habe einen Fehler gemacht, und ich stehe dazu. Aber Rücktritt ist keine Option.“ Wie lässt sich ihre Haltung beschreiben?",
    "options": {
      "A": "Sie kündigt ihren Rücktritt an und übernimmt die Verantwortung.",
      "B": "Sie übernimmt Verantwortung, zieht aber keine Konsequenz im Amt.",
      "C": "Sie macht ihre Partei für den Fehler verantwortlich und bleibt im Amt.",
      "D": "Sie bestreitet, dass ihr ein Fehler unterlaufen ist, und lobt sich."
    },
    "answer": "B",
    "explanation": "Sie gesteht den Fehler ein („ich stehe dazu“) und schließt den Rücktritt dennoch aus. Das ist Verantwortung ohne persönliche Konsequenz.",
    "id": 372
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch zwischen Nachbarn: „Die Baustelle ist laut, klar. Aber wenn dafür endlich die Straße saniert wird, halte ich es aus.“ Wie steht der Sprecher zur Baustelle?",
    "options": {
      "A": "Er findet den Lärm angenehm und anregend.",
      "B": "Er will gegen die Baustelle vor Gericht klagen.",
      "C": "Er zieht wegen der Baustelle in eine andere Straße um.",
      "D": "Er toleriert den Lärm, weil er das Ergebnis begrüßt."
    },
    "answer": "D",
    "explanation": "„Halte ich es aus“ ist eine bedingte Duldung: Der Nutzen (sanierte Straße) wiegt den Lärm auf. Klage oder Umzug sind nicht angesprochen.",
    "id": 373
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Radiobeitrag: „Der Autor beschreibt die Stadt mit liebevoller Genauigkeit. Allein, es fehlt ihm der Mut, eine eigene Haltung zu zeigen.“ Welches Urteil fällt der Beitrag?",
    "options": {
      "A": "Handwerklich gelungen, aber inhaltlich ohne klare Position.",
      "B": "Weder sprachlich noch inhaltlich lesenswert und wenig anspruchsvoll.",
      "C": "Rundum gelungen und ein Vorbild für das ganze Genre des Stadtromans.",
      "D": "Sprachlich schwach, aber inhaltlich sehr mutig."
    },
    "answer": "A",
    "explanation": "Das Lob der Genauigkeit wird durch „allein, es fehlt“ eingeschränkt. Kritisiert wird die fehlende Haltung, nicht die Sprache.",
    "id": 374
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch in der Mensa: „Ich dachte, die Klausur wird leicht. Tja, falsch gedacht.“ Wie ist die Äußerung gemeint?",
    "options": {
      "A": "Sie hat die Klausur gar nicht geschrieben.",
      "B": "Sie lobt den Dozenten für faire Aufgaben.",
      "C": "Sie hat die Klausur mit Bestnote bestanden.",
      "D": "Sie war zu optimistisch und wurde enttäuscht."
    },
    "answer": "D",
    "explanation": "„Falsch gedacht“ bestätigt, dass die Erwartung nicht stimmte. Die Klausur war also schwerer als vermutet.",
    "id": 375
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Ansage im Betrieb: „Bitte beachten Sie, dass die Kantine ab Montag nur bis 13 Uhr geöffnet ist. Wir bitten um Verständnis.“ Was ist die Hauptabsicht der Ansage?",
    "options": {
      "A": "Sie informiert über eine Einschränkung und bittet um Akzeptanz.",
      "B": "Sie kündigt die Schließung der Kantine zum Monatsende an.",
      "C": "Sie fordert die Beschäftigten zum Streik gegen die Kürzung auf.",
      "D": "Sie lädt die Beschäftigten zu einem Fest in der Kantine ein."
    },
    "answer": "A",
    "explanation": "Die Ansage teilt eine Änderung der Öffnungszeit mit und schließt mit einer höflichen Bitte. Von dauerhafter Schließung ist keine Rede.",
    "id": 376
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Fachgespräch: „Die These hat Charme, das muss man ihr lassen. Ob sie stimmt, ist eine andere Frage.“ Was meint die Sprecherin?",
    "options": {
      "A": "Die These ist unverständlich formuliert und kaum nachvollziehbar.",
      "B": "Die These ist attraktiv, aber nicht notwendigerweise richtig.",
      "C": "Die These ist inzwischen bewiesen und deshalb attraktiv.",
      "D": "Die These ist falsch und deshalb nicht attraktiv für die Fachwelt."
    },
    "answer": "B",
    "explanation": "Zwischen „Charme“ und „stimmt“ trennt sie bewusst. Zugestanden wird die Attraktivität, offen bleibt die Richtigkeit.",
    "id": 377
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Hörfunk: „Immer mehr Menschen kaufen regional. Ob das wirklich dem Klima nützt, bezweifeln einige Forscher.“ Welche Haltung nehmen die erwähnten Forscher ein?",
    "options": {
      "A": "Sie bezweifeln den ökologischen Nutzen des regionalen Einkaufs.",
      "B": "Sie kaufen selbst bevorzugt regional ein und empfehlen es.",
      "C": "Sie fordern ein Verbot regionaler Produkte aus Klimagründen.",
      "D": "Sie sind von der Klimawirkung des regionalen Einkaufs überzeugt."
    },
    "answer": "A",
    "explanation": "„Bezweifeln einige Forscher“ markiert die Skepsis gegenüber der Klimawirkung. Ein Verbot wird nicht gefordert.",
    "id": 378
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Telefon mit der Hausverwaltung: „Ich rufe jetzt zum dritten Mal an wegen der Heizung. Wenn sich bis morgen nichts tut, schalte ich einen Anwalt ein.“ Welche Sprechabsicht liegt vor?",
    "options": {
      "A": "Er bietet an, die defekte Heizung des Hauses selbst zu reparieren.",
      "B": "Er bedankt sich bei der Hausverwaltung für die Reparatur der Heizung.",
      "C": "Er droht an, rechtliche Schritte zu ergreifen, falls nichts geschieht.",
      "D": "Er fragt höflich nach, wie man die neue Heizung im Haus richtig bedient."
    },
    "answer": "C",
    "explanation": "Die Wiederholung des Anrufs und die Frist mit Anwaltsandrohung sind eine Beschwerde mit Druck. Dank oder Hilfsangebote fehlen.",
    "id": 379
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Reportage über eine Schule: „Die Lehrer loben das neue Konzept. Die Schüler, nun ja, die haben sich noch nicht entschieden.“ Was impliziert das „nun ja“?",
    "options": {
      "A": "Die Schüler wurden gar nicht befragt.",
      "B": "Die Schüler sind eher zurückhaltend oder uneins.",
      "C": "Die Schüler lieben das Konzept uneingeschränkt.",
      "D": "Die Schüler haben das Konzept erfunden."
    },
    "answer": "B",
    "explanation": "„Nun ja“ und „noch nicht entschieden“ deuten auf Zurückhaltung hin. Die Begeisterung der Lehrer steht in Kontrast dazu.",
    "id": 380
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch über einen Vortrag: „Er hat anderthalb Stunden geredet und am Ende war ich genauso schlau wie vorher.“ Wie bewertet die Sprecherin den Vortrag?",
    "options": {
      "A": "Sie hält ihn für lang und wenig informativ.",
      "B": "Sie fand ihn kurz, aber dafür sehr lehrreich.",
      "C": "Sie hat vom Vortrag viele neue Dinge verstanden.",
      "D": "Sie hat den Vortrag selbst gehalten."
    },
    "answer": "A",
    "explanation": "„Genauso schlau wie vorher“ ist eine ironische Umschreibung für fehlenden Erkenntnisgewinn trotz der langen Dauer.",
    "id": 381
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Radiodiskussion: „Wenn man die Kosten ehrlich rechnet, ist Atomkraft nicht billig. Wenn man die Versorgungssicherheit ehrlich rechnet, aber auch nicht beliebig ersetzbar.“ Welche Position ergibt sich?",
    "options": {
      "A": "Eine klare Ablehnung der Atomkraft aus Sicherheitsgründen.",
      "B": "Eine abwägende Position, die Argumente beider Seiten anerkennt.",
      "C": "Ein Desinteresse an der Energiefrage und den Argumenten beider Seiten.",
      "D": "Eine klare Befürwortung der Atomkraft wegen der Versorgungssicherheit."
    },
    "answer": "B",
    "explanation": "Der Sprecher nennt je ein Argument gegen und eines für Atomkraft. Er legt sich nicht fest, sondern wägt ab.",
    "id": 382
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Feedbackgespräch: „Ihre Arbeit ist fachlich sehr solide. Was mir fehlt, ist die Präsentation. Da könnten Sie selbstbewusster auftreten.“ Welche Absicht hat die Vorgesetzte?",
    "options": {
      "A": "Sie bittet die Mitarbeiterin um Rat für ihre eigene Präsentation im Team.",
      "B": "Sie kritisiert die fachliche Qualität der Arbeit und fordert Änderungen.",
      "C": "Sie lobt die Fachlichkeit und gibt einen konkreten Verbesserungshinweis.",
      "D": "Sie kündigt der Mitarbeiterin die Versetzung in eine andere Abteilung an."
    },
    "answer": "C",
    "explanation": "Auf das Lob folgt ein Hinweis zur Präsentation. Das ist konstruktives Feedback und keine Kündigung oder fachliche Kritik.",
    "id": 383
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Radiobeitrag: „Die Bürgerinitiative spricht von Gesundheitsgefahren. Die Behörde sieht dafür bislang keine Belege. Gemessen wurde jedoch erst an zwei Standorten.“ Was deutet der letzte Satz an?",
    "options": {
      "A": "Die Datenlage ist dünn, daher bleibt die Frage offen.",
      "B": "Die Messungen an den beiden Standorten waren überflüssig.",
      "C": "Die Gefahren sind durch die Messungen eindeutig bewiesen.",
      "D": "Die Bürgerinitiative hat bewusst falsche Angaben gemacht."
    },
    "answer": "A",
    "explanation": "Der Hinweis auf nur zwei Messstandorte relativiert die Behördenposition und macht die Lage unsicher. Ein Beweis oder eine Lüge wird nicht behauptet.",
    "id": 384
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch: „Natürlich habe ich Verständnis für ihn. Trotzdem hätte er sich melden können.“ Was äußert die Sprecherin?",
    "options": {
      "A": "Sie hat für sein Verhalten kein Verständnis und ist verärgert.",
      "B": "Sie meldet sich bei ihm nicht, weil sie gerade keine Zeit hat.",
      "C": "Sie lobt ihn für seine Zuverlässigkeit und sein Verständnis.",
      "D": "Sie zeigt Verständnis, kritisiert aber das fehlende Melden."
    },
    "answer": "D",
    "explanation": "Das einleitende „natürlich“ räumt etwas ein, das „trotzdem“ schränkt es ein. So entsteht eine höfliche Kritik.",
    "id": 385
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Sprecher bei einer Preisverleihung: „Ich habe diesen Preis nicht allein gewonnen. Ohne mein Team wäre ich nirgendwo.“ Welche Haltung zeigt der Sprecher?",
    "options": {
      "A": "Überheblichkeit gegenüber dem Team und der Jury.",
      "B": "Gleichgültigkeit gegenüber dem Preis.",
      "C": "Ärger über die Entscheidung der Jury.",
      "D": "Bescheidenheit und Dank gegenüber dem Team."
    },
    "answer": "D",
    "explanation": "Er schreibt den Erfolg dem Team zu und zeigt damit Bescheidenheit. Überheblichkeit oder Ärger wären das Gegenteil.",
    "id": 386
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Radiokommentar: „Es ist leicht, Verzicht zu predigen, wenn man selbst wenig verzichten muss.“ Was kritisiert der Kommentator?",
    "options": {
      "A": "Die mangelnde Glaubwürdigkeit derjenigen, die anderen Verzicht empfehlen.",
      "B": "Die Verbreitung von Verzicht als Lebensstil in der Bevölkerung.",
      "C": "Die Arbeit von Predigern und Seelsorgern in den Kirchen des Landes.",
      "D": "Die hohen Preise für Konsumgüter, die viele Verbraucher zum Verzicht zwingen."
    },
    "answer": "A",
    "explanation": "Der Satz hebt den Widerspruch zwischen Forderung und eigenem Verhalten hervor. Es geht um Glaubwürdigkeit, nicht um Preise oder Kirche.",
    "id": 387
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Gespräch: „Meinetwegen können wir das so machen, begeistert bin ich allerdings nicht.“ Wie steht die Sprecherin zum Vorschlag?",
    "options": {
      "A": "Sie stimmt widerwillig zu, ohne ihn gut zu finden.",
      "B": "Sie lehnt den Vorschlag klar ab und diskutiert nicht.",
      "C": "Sie hat den Vorschlag nicht verstanden.",
      "D": "Sie ist vom Vorschlag der Kollegen begeistert."
    },
    "answer": "A",
    "explanation": "„Meinetwegen“ und „nicht begeistert“ zeigen eine zurückhaltende Zustimmung. Ablehnung wäre zu stark, Begeisterung ausdrücklich verneint.",
    "id": 388
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Fachvortrag zur Medizin: „Das Medikament wirkt. Die Frage ist nicht, ob, sondern bei wem.“ Was betont der Redner?",
    "options": {
      "A": "Die Wirkung ist belegt, offen ist die Frage der Zielgruppe.",
      "B": "Das Medikament wirkt bei den meisten Menschen gleich gut.",
      "C": "Das Medikament wurde noch nicht an Patienten getestet.",
      "D": "Die Wirkung des Medikaments ist wissenschaftlich zweifelhaft."
    },
    "answer": "A",
    "explanation": "Die Satzstruktur „nicht ob, sondern bei wem“ setzt die Wirksamkeit voraus und verschiebt die Frage auf passende Patientengruppen.",
    "id": 389
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Hörfunkinterview mit einem Landwirt: „Ich bin kein Gegner der Technik. Aber ich will nicht, dass sie mir vorschreibt, wann ich meine Felder bestelle.“ Welche Haltung hat er?",
    "options": {
      "A": "Er lehnt neue Technik in der Landwirtschaft aus Prinzip entschieden ab.",
      "B": "Er will die Felder wegen der Technik nicht mehr selbst bestellen.",
      "C": "Er überlässt der Technik die Entscheidungen über seine Felder gern.",
      "D": "Er befürwortet Technik, will aber die Entscheidungsfreiheit behalten."
    },
    "answer": "D",
    "explanation": "Mit „kein Gegner“ und „aber“ grenzt er seine Haltung ab: Technik ja, Bevormundung nein.",
    "id": 390
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Dialog: A: „Soll ich das Fenster öffnen?“ B: „Wenn es dir nichts ausmacht, wäre es hier tatsächlich ein bisschen stickig.“ Was möchte B?",
    "options": {
      "A": "B wünscht sich indirekt, dass das Fenster geöffnet wird.",
      "B": "B bittet darum, das Fenster zu schließen, weil es kalt ist.",
      "C": "B will den Raum verlassen und draußen frische Luft schnappen.",
      "D": "B beschwert sich über das Wetter und die Hitze im Raum."
    },
    "answer": "A",
    "explanation": "B antwortet indirekt: Die Bemerkung über die stickige Luft ist eine höfliche Zustimmung mit Wunsch. Das Fenster soll geöffnet werden.",
    "id": 391
  },
  {
    "domain": "hoeren_meinung",
    "question": "Transkript, Abschluss einer Diskussion: „Ich bleibe bei meiner Meinung, auch wenn ich Ihre Argumente interessant finde.“ Wie reagiert der Sprecher?",
    "options": {
      "A": "Er würdigt die Argumente, ändert aber seine Position nicht.",
      "B": "Er verlässt wütend die Diskussion, weil man ihn nicht versteht.",
      "C": "Er findet die Argumente langweilig und wenig überzeugend.",
      "D": "Er ändert nach den Argumenten seine Meinung und stimmt zu."
    },
    "answer": "A",
    "explanation": "„Auch wenn“ räumt Interesse ein, der Hauptsatz hält an der eigenen Meinung fest. Eine Änderung oder Wut wird nicht ausgedrückt.",
    "id": 392
  },
  {
    "domain": "schreiben_forum",
    "question": "Sie schreiben einen Forumsbeitrag zum Thema Homeoffice und möchten Ihre Meinung einleiten. Welcher Einstieg passt am besten zur Textsorte?",
    "options": {
      "A": "Sehr geehrte Damen und Herren, hiermit teile ich Ihnen meine Meinung zum Thema mit.",
      "B": "Zu diesem Thema habe ich eine klare Meinung, die ich gern begründen möchte.",
      "C": "Hallo zusammen, Homeoffice ist ein Wort, das aus zwei Wortteilen zusammengesetzt wurde.",
      "D": "Gestern Morgen bin ich aufgestanden und habe lange über das Wetter nachgedacht."
    },
    "answer": "B",
    "explanation": "Ein Forumsbeitrag verlangt einen direkten, persönlichen Einstieg mit klarem Themenbezug. Die formelle Anrede gehört in einen Brief, die Wortanalyse und die Wetterbemerkung haben keinen Bezug zur Aufgabe.",
    "id": 393
  },
  {
    "domain": "schreiben_forum",
    "question": "Ein Leserbrief bezieht sich auf einen Zeitungsartikel über Tempolimits. Welche Formulierung stellt den Bezug am sichtbarsten her?",
    "options": {
      "A": "Ich fahre selbst jeden Tag mit dem Auto zur Arbeit und finde das ziemlich anstrengend.",
      "B": "Tempolimits sind in vielen europäischen Ländern ein oft diskutiertes und wichtiges Thema.",
      "C": "Autobahnen gibt es in Deutschland seit den Dreißigerjahren des vergangenen Jahrhunderts.",
      "D": "Zu Ihrem Artikel über das Tempolimit auf Autobahnen möchte ich Stellung nehmen."
    },
    "answer": "D",
    "explanation": "Ein Leserbrief muss den Artikel ausdrücklich nennen, auf den er antwortet. Die anderen Sätze nennen nur Hintergrund oder private Erfahrung, ohne den Text der Zeitung zu erwähnen.",
    "id": 394
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Aussage über die Bewertung der Schreibaufgabe im Goethe-Zertifikat C1 trifft zu?",
    "options": {
      "A": "Bewertet wird in erster Linie die Rechtschreibung, der Inhalt spielt kaum eine Rolle.",
      "B": "Bewertet wird in erster Linie, ob der Text möglichst viele Fremdwörter enthält.",
      "C": "Bewertet werden unter anderem Erfüllung, Kohärenz, Wortschatz und Strukturen.",
      "D": "Bewertet wird in erster Linie die Länge des Textes im Verhältnis zur Zeit."
    },
    "answer": "C",
    "explanation": "Die Bewertung umfasst mehrere Kriterien, darunter die Aufgabenerfüllung, den logischen Aufbau sowie Wortschatz und Grammatik. Rechtschreibung allein, reine Länge oder Fremdwörter sind keine Bewertungsgrundlage.",
    "id": 395
  },
  {
    "domain": "schreiben_forum",
    "question": "In der Aufgabe sind vier Inhaltspunkte vorgegeben. Wie gehen Sie am besten vor?",
    "options": {
      "A": "Ich wähle den Punkt, der mir am meisten liegt, und lasse die anderen drei Punkte weg.",
      "B": "Ich plane zu jedem Inhaltspunkt einen eigenen Absatz und bearbeite alle gleichmäßig.",
      "C": "Ich schreibe frei über das Thema und hoffe, dass die Punkte von selbst vorkommen.",
      "D": "Ich bearbeite zwei der vier Punkte, dafür aber besonders ausführlich und gründlich."
    },
    "answer": "B",
    "explanation": "Zur Aufgabenerfüllung gehört, dass alle vorgegebenen Punkte angemessen behandelt werden. Wer Punkte auslässt, verliert Punkte bei der Erfüllung, auch wenn die Sprache gut ist.",
    "id": 396
  },
  {
    "domain": "schreiben_forum",
    "question": "Sie möchten im Forum einem Vorredner teilweise zustimmen. Welcher Satz ist die beste Wahl?",
    "options": {
      "A": "Das ist falsch, was Sie hier geschrieben haben, und das sehe ich ganz anders.",
      "B": "Ich habe Ihren Beitrag nicht gelesen, aber ich denke, er ist sicher gut.",
      "C": "Da stimme ich Ihnen im Kern zu, allerdings sehe ich einen Punkt anders.",
      "D": "Meine Zustimmung gilt dem Foto, das Sie im Beitrag gezeigt haben, nicht dem Text."
    },
    "answer": "C",
    "explanation": "Teilzustimmung wird durch eine Zustimmung mit anschließender Einschränkung ausgedrückt. Die anderen Sätze sind entweder pauschal ablehnend, unglaubwürdig oder gehen am Inhalt vorbei.",
    "id": 397
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Formulierung drückt eine Meinung in einem Forumsbeitrag auf C1-Niveau am angemessensten aus?",
    "options": {
      "A": "Es ist unbestreitbar, dass alle Menschen exakt derselben Meinung wie ich sind und zwar ohne jede Einschränkung.",
      "B": "Meines Erachtens überwiegen die Vorteile, auch wenn die Kosten nicht zu unterschätzen sind.",
      "C": "Ich finde es halt irgendwie gut, weil es einfach so ist, ne.",
      "D": "Man sagt, dass das gut sei, aber ich weiß es selbst nicht genau."
    },
    "answer": "B",
    "explanation": "Die gewählte Formulierung ist differenziert, sachlich und enthält eine Einschränkung. Umgangssprache, pauschale Behauptungen oder Unentschlossenheit entsprechen nicht dem erwarteten Niveau.",
    "id": 398
  },
  {
    "domain": "schreiben_forum",
    "question": "Ein Forumsbeitrag besteht aus einem einzigen langen Block ohne Absätze. Was ist die wahrscheinlichste Folge für die Bewertung?",
    "options": {
      "A": "Es gibt keine Auswirkung, denn Absätze werden bei der Bewertung nicht berücksichtigt.",
      "B": "Der Wortschatz wird wegen der Textlänge mit der Höchstpunktzahl bewertet.",
      "C": "Die Kohärenz leidet, weil die Gliederung für den Leser nicht erkennbar ist.",
      "D": "Die Aufgabenerfüllung ist gesichert, weil der Text zusammenhängend wirkt."
    },
    "answer": "C",
    "explanation": "Absätze helfen, Argumente sichtbar zu ordnen und den roten Faden zu zeigen. Fehlen sie, wirkt der Text unübersichtlich, was sich besonders bei der Kohärenz bemerkbar macht.",
    "id": 399
  },
  {
    "domain": "schreiben_forum",
    "question": "Welcher Satz eignet sich als Schluss eines Forumsbeitrags, der eine Position vertritt?",
    "options": {
      "A": "Zum Schluss möchte ich mich bei meiner Familie und meinen Freunden bedanken.",
      "B": "Insgesamt halte ich die Regelung für sinnvoll, sofern sie regelmäßig überprüft wird.",
      "C": "Jetzt weiß ich nicht mehr, was ich noch sagen könnte, deshalb höre ich auf.",
      "D": "Im nächsten Beitrag werde ich ein ganz anderes Thema ausführlich behandeln und vertiefen."
    },
    "answer": "B",
    "explanation": "Ein Schluss fasst die Position zusammen und kann sie mit einer Bedingung abrunden. Danksagungen, Ratlosigkeit und der Verweis auf ein anderes Thema erfüllen diese Funktion nicht.",
    "id": 400
  },
  {
    "domain": "schreiben_forum",
    "question": "Im Forum schreiben alle Teilnehmer mit Vornamen und Du. Welche Anrede ist für Ihren Beitrag am passendsten?",
    "options": {
      "A": "Mit vorzüglicher Hochachtung,",
      "B": "Sehr geehrte Damen und Herren,",
      "C": "Hochverehrter Herr Forumsleiter,",
      "D": "Hallo zusammen,"
    },
    "answer": "D",
    "explanation": "Das Register richtet sich nach der Situation. In einem lockeren Forum mit Du passt eine freundliche, offene Anrede, während die steifen Formeln in einen formellen Brief gehören.",
    "id": 401
  },
  {
    "domain": "schreiben_forum",
    "question": "Welcher Satz belegt ein Argument mit einem passenden Beispiel?",
    "options": {
      "A": "Homeoffice ist für viele Berufstätige vorteilhaft, weil es Zeit spart und die Konzentration fördert.",
      "B": "Dafür spricht auch, dass die Vorteile des Homeoffice im Allgemeinen überwiegen und kaum bestritten werden.",
      "C": "Zum Thema Homeoffice gibt es viele Meinungen, die man im Beitrag ausführlich diskutieren könnte.",
      "D": "So arbeitet zum Beispiel eine Kollegin von mir seit zwei Jahren erfolgreich von zu Hause."
    },
    "answer": "D",
    "explanation": "Ein gutes Beispiel ist konkret und steht in direktem Zusammenhang mit dem Argument. Die übrigen Sätze bleiben allgemein und liefern kein konkretes Beispiel.",
    "id": 402
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Strategie ist für die Zeiteinteilung bei 75 Minuten Schreibzeit für zwei Aufgaben sinnvoll?",
    "options": {
      "A": "Ich verwende die Hälfte der Zeit auf die Gliederung und schreibe dann beide Texte hastig.",
      "B": "Ich plane pro Aufgabe Zeit für Gliederung, Schreiben und eine kurze Kontrolle ein.",
      "C": "Ich verzichte auf Planung, weil Notizen angeblich zu viel Zeit kosten und stören.",
      "D": "Ich schreibe die erste Aufgabe 70 Minuten lang und die zweite in fünf Minuten zu Ende."
    },
    "answer": "B",
    "explanation": "Beide Aufgaben werden bewertet, daher ist eine ausgewogene Zeitplanung wichtig. Eine kurze Gliederung und eine Schlusskontrolle verbessern die Qualität deutlich.",
    "id": 403
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Verbesserung ist im folgenden Satz nötig: Ich bin der Meinung, dass Homeoffice ist gut für die Umwelt.",
    "options": {
      "A": "Das Wort Umwelt muss am Satzanfang stehen: Umwelt ist gut Homeoffice für die.",
      "B": "Nach dass folgt eine direkte Frage: ..., dass ist Homeoffice gut für die Umwelt?",
      "C": "Nach dass steht das Verb am Satzende: ..., dass Homeoffice gut für die Umwelt ist.",
      "D": "Der Satz ist richtig, weil nach dem Wort Meinung das Verb an zweiter Stelle steht."
    },
    "answer": "C",
    "explanation": "Der dass-Satz ist ein Nebensatz, in dem das konjugierte Verb am Ende steht. Die anderen Varianten verändern die Wortstellung falsch oder behaupten fälschlich, der Satz sei korrekt.",
    "id": 404
  },
  {
    "domain": "schreiben_forum",
    "question": "Ein Leserbrief soll sachlich widersprechen. Welche Formulierung ist angemessen?",
    "options": {
      "A": "Ich widerspreche, weil mir der Artikel persönlich nicht gefallen hat und ich anderer Meinung bin.",
      "B": "Dem Artikel kann man nicht zustimmen, das sagen alle in meinem Bekanntenkreis ebenfalls.",
      "C": "Diese Einschätzung kann ich nicht teilen, denn die Zahlen sprechen eine andere Sprache.",
      "D": "Wer so etwas schreibt, hat von der Sache offensichtlich überhaupt keine Ahnung und damit ohne weitere Prüfung."
    },
    "answer": "C",
    "explanation": "Sachlicher Widerspruch benennt den Punkt und gibt einen Grund an. Beleidigungen oder Stimmungen sind weder höflich noch überzeugend und lassen das erwartete Register vermissen.",
    "id": 405
  },
  {
    "domain": "schreiben_forum",
    "question": "Welcher Satz leitet ein Gegenargument ein, das Sie anschließend entkräften wollen?",
    "options": {
      "A": "Die Kosten sind hoch, aber das spielt für mich keine Rolle, daher gehe ich darauf nicht ein.",
      "B": "Es ist unbestritten, dass die Kosten hoch sind; dem lässt sich nichts hinzufügen.",
      "C": "Kritiker wenden häufig ein, dass die Kosten zu hoch seien; dem lässt sich entgegnen, dass sie sich amortisieren.",
      "D": "Befürworter betonen häufig, dass die Kosten gerechtfertigt seien, und stimmen dem Vorhaben zu."
    },
    "answer": "C",
    "explanation": "Ein Gegenargument wird zuerst genannt und dann sachlich widerlegt. Das zeigt Differenzierung und stärkt die eigene Position, während die übrigen Sätze kein Gegenargument nennen oder es nicht widerlegen.",
    "id": 406
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Textsorte verlangt eher einen Betreff?",
    "options": {
      "A": "Eine Postkarte an eine Freundin aus dem Urlaub.",
      "B": "Ein spontaner Kommentar in einem Online-Forum zum Wetter.",
      "C": "Ein Tagebucheintrag, den man selbst später wieder liest.",
      "D": "Eine formelle E-Mail an eine Behörde oder Firma."
    },
    "answer": "D",
    "explanation": "Ein Betreff gehört zu formellen Briefen und E-Mails, damit der Empfänger das Anliegen sofort erkennt. Forenkommentare, Postkarten und Tagebücher kommen ohne aus.",
    "id": 407
  },
  {
    "domain": "schreiben_forum",
    "question": "Sie wollen im Forum zwei Argumente ordnen. Welche Verknüpfung zeigt die Reihenfolge am deutlichsten?",
    "options": {
      "A": "Zeitersparnis und Konzentration sind Vorteile, die für das Homeoffice sprechen und Beachtung verdienen.",
      "B": "Zunächst nenne ich die Konzentration, anschließend komme ich zurück zur Zeitersparnis und wieder zur Konzentration.",
      "C": "Zeitersparnis ist ein Argument, Konzentration ist ebenfalls eines, welches ich hier ohne Reihenfolge nenne.",
      "D": "Erstens spricht dafür die Zeitersparnis, zweitens kommt die bessere Konzentration hinzu."
    },
    "answer": "D",
    "explanation": "Ordinalwörter wie erstens und zweitens strukturieren Argumente klar. Die anderen Sätze nennen die Argumente ohne erkennbare Reihenfolge.",
    "id": 408
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Aussage über Informationen in einem Forumsbeitrag ist richtig?",
    "options": {
      "A": "Erfundene Studien mit exakten Prozentzahlen sind ausdrücklich erwünscht, weil sie überzeugen.",
      "B": "Zahlen sind in Forenbeiträgen unüblich, weil sie von den eigenen Argumenten ablenken.",
      "C": "Persönliche Erfahrungen gelten als wenig überzeugend, daher sind allgemeine Fachzitate vorzuziehen.",
      "D": "Eigene Erfahrungen sind erlaubt, erfundene Studien mit genauen Zahlen sollte man vermeiden."
    },
    "answer": "D",
    "explanation": "Die Prüfung verlangt keine Quellenarbeit, daher genügen eigene Erfahrungen und allgemeine Argumente. Erfundene exakte Studien sind unnötig und unglaubwürdig.",
    "id": 409
  },
  {
    "domain": "schreiben_forum",
    "question": "Welcher Satz ist stilistisch besser für einen C1-Beitrag?",
    "options": {
      "A": "Mieten sind teuer und das ist nicht schön und sollte sich ändern.",
      "B": "Weil die Mieten hoch gehen, will ich, dass der Staat was macht.",
      "C": "Die Mieten sind meiner Meinung nach ein Problem, das man ändern muss, weil es einfach nicht gerecht ist.",
      "D": "Angesichts der steigenden Mieten fordere ich eine stärkere staatliche Regulierung."
    },
    "answer": "D",
    "explanation": "Die Präposition angesichts und der Nominalstil gehören zum gehobenen Ausdruck und wirken präzise. Die anderen Sätze bleiben umgangssprachlich oder vage.",
    "id": 410
  },
  {
    "domain": "schreiben_forum",
    "question": "Sie haben beim Korrekturlesen wenig Zeit. Worauf achten Sie vorrangig?",
    "options": {
      "A": "Auf die Länge des Textes und darauf, ob ich die geforderte Wortzahl erreicht habe.",
      "B": "Auf den Wortschatz und darauf, ob ich Synonyme für häufige Wörter eingesetzt habe.",
      "C": "Auf Verbstellung, Kasusendungen und Verwechslungen von dass und das.",
      "D": "Auf die Gliederung und darauf, ob der Text genügend Absätze enthält."
    },
    "answer": "C",
    "explanation": "Häufige Fehlerquellen sind Verbstellung, Endungen und dass/das. Gezielte Kontrolle dieser Punkte verbessert Grammatik und Verständlichkeit schnell.",
    "id": 411
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Einleitung passt zu einem Leserbrief, der auf einen Artikel vom Montag antwortet?",
    "options": {
      "A": "Hiermit bewerbe ich mich auf die ausgeschriebene Stelle als Redakteur der Zeitung.",
      "B": "Mit großem Interesse habe ich Ihren Artikel vom Montag über Gemeinschaftsgärten gelesen.",
      "C": "Ich bestelle bei Ihnen drei Exemplare der Zeitung im Jahresabonnement für unser Büro.",
      "D": "Ich schreibe Ihnen, weil mich ein anderer Artikel Ihrer Zeitung vom Wochenende geärgert hat."
    },
    "answer": "B",
    "explanation": "Ein Leserbrief beginnt mit einer Bezugnahme auf den konkreten Artikel. Bewerbung und Bestellung gehören zu anderen Textsorten, und ein Bezug auf einen anderen Artikel passt nicht zur Aufgabe.",
    "id": 412
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Funktion hat der Satz Zugegeben, das klingt zunächst verlockend, in einem Beitrag?",
    "options": {
      "A": "Er leitet eine Zusammenfassung ein, mit der der Verfasser die bisherigen Gedanken wiederholt.",
      "B": "Er beendet den Text und bedankt sich beim Leser.",
      "C": "Er räumt einen Gesichtspunkt ein, bevor die eigene Gegenposition folgt.",
      "D": "Er gibt Informationen zum Verfasser und seinem Beruf."
    },
    "answer": "C",
    "explanation": "Zugegeben ist ein Zugeständnis und bereitet meist ein Aber vor. Der Wechsel zwischen Einräumung und Gegenposition zeigt differenzierte Argumentation.",
    "id": 413
  },
  {
    "domain": "schreiben_forum",
    "question": "Wie vermeiden Sie in einem Beitrag Wortwiederholungen am besten?",
    "options": {
      "A": "Durch das stetige Wiederholen desselben Begriffs, damit er sicher verstanden wird.",
      "B": "Durch den Einsatz von Wörtern, deren Bedeutung ich eher ungefähr kenne.",
      "C": "Durch Synonyme, Pronomen und Oberbegriffe, ohne die Bedeutung zu verändern.",
      "D": "Durch das Auslassen von Satzteilen, damit die Sätze kürzer werden und weniger Wörter enthalten."
    },
    "answer": "C",
    "explanation": "Abwechslung im Ausdruck gehört zum Kriterium Wortschatz. Wichtig ist, dass Synonyme tatsächlich passen, sonst entstehen Missverständnisse.",
    "id": 414
  },
  {
    "domain": "schreiben_forum",
    "question": "Welcher Satz verstößt gegen die erwartete Sachlichkeit eines Beitrags?",
    "options": {
      "A": "Die Maßnahme erscheint mir ökologisch nachvollziehbar.",
      "B": "Aus meiner Erfahrung lässt sich ein Teil der Kritik bestätigen.",
      "C": "Es wäre zu prüfen, ob sich die Kosten besser verteilen ließen.",
      "D": "Alle Politiker sind sowieso korrupt, das weiß doch jeder."
    },
    "answer": "D",
    "explanation": "Pauschale Verallgemeinerungen ohne Beleg wirken unsachlich. Die anderen Sätze sind vorsichtig formuliert und argumentieren konkret.",
    "id": 415
  },
  {
    "domain": "schreiben_forum",
    "question": "Welcher Satz zeigt eine Alternative zur Position auf höfliche Weise?",
    "options": {
      "A": "Eine andere Lösung gibt es nicht, und wer das anders sieht, irrt sich gewaltig.",
      "B": "Man könnte allerdings auch überlegen, ob eine freiwillige Lösung nicht sinnvoller wäre.",
      "C": "Meine Alternative lautet, dass die Stadt endlich handeln muss, statt weiter zu zögern.",
      "D": "Alternativen sind in Debatten besser zu vermeiden, weil sie die Leser eher verwirren und ablenken."
    },
    "answer": "B",
    "explanation": "Der Konjunktiv II und das Modalverb könnte machen den Vorschlag höflich. Die anderen Sätze sind rechthaberisch oder verweigern jede Diskussion.",
    "id": 416
  },
  {
    "domain": "schreiben_forum",
    "question": "Was bedeutet die Forderung, einen Beitrag kohärent zu schreiben?",
    "options": {
      "A": "Der Text enthält zahlreiche Zitate bekannter Schriftsteller und Politiker zum Thema.",
      "B": "Die Gedanken sind logisch verbunden und für den Leser nachvollziehbar angeordnet.",
      "C": "Der Text ist grammatisch fehlerfrei und enthält möglichst lange, komplex gebaute Sätze.",
      "D": "Der Text besteht aus Stichpunkten, die ohne Sätze notiert werden."
    },
    "answer": "B",
    "explanation": "Kohärenz meint den inneren Zusammenhang eines Textes durch Gliederung und Verknüpfung. Gleiche Satzanfänge, Zitate oder Stichpunkte erzeugen diesen Zusammenhang nicht.",
    "id": 417
  },
  {
    "domain": "schreiben_forum",
    "question": "Welcher Satz kommentiert eine Grafik in einem Beitrag korrekt, wenn die Zahl der Radfahrer von 20 auf 35 Prozent stieg?",
    "options": {
      "A": "Der Anteil der Radfahrer ist von 20 auf 35 Prozent gestiegen.",
      "B": "Der Anteil der Radfahrer blieb in allen Jahren bei 20 Prozent konstant.",
      "C": "Der Anteil der Radfahrer ist von 35 auf 20 Prozent gestiegen.",
      "D": "Der Anteil der Radfahrer hat sich auf unter zehn Prozent verringert."
    },
    "answer": "A",
    "explanation": "Beim Wiedergeben von Daten müssen Richtung und Werte stimmen. Eine Zunahme von 20 auf 35 Prozent darf nicht als Rückgang oder Stillstand beschrieben werden.",
    "id": 418
  },
  {
    "domain": "schreiben_forum",
    "question": "Sie lesen im Forum: Alle Studierenden sollten kostenlos fahren. Welche Antwort geht auf den Inhalt ein?",
    "options": {
      "A": "Ich fahre selbst gern mit dem Bus, besonders am Wochenende, wenn die Strecken nicht überfüllt sind.",
      "B": "Kostenlose Fahrten für Studierende halte ich für sinnvoll, weil sie Bildungswege erleichtern.",
      "C": "Die Preise im Nahverkehr steigen jedes Jahr, und die Verkehrsbetriebe informieren darüber zu spät.",
      "D": "Ich habe zu diesem Thema keine Meinung und schreibe deshalb lieber gar nichts in das Forum."
    },
    "answer": "B",
    "explanation": "Eine passende Antwort greift die Forderung auf und begründet die eigene Position. Die anderen Sätze beziehen sich nicht auf die Aussage oder verweigern die Aufgabe.",
    "id": 419
  },
  {
    "domain": "schreiben_forum",
    "question": "Welcher Schlusssatz eines Forumsbeitrags enthält einen Appell?",
    "options": {
      "A": "Zusammenfassend ist das Modell in mehreren Städten bereits umgesetzt worden.",
      "B": "Viele Städte haben das Modell schon ausprobiert und gemischte Erfahrungen gemacht.",
      "C": "Das Thema wird in der Öffentlichkeit seit Jahren kontrovers diskutiert.",
      "D": "Ich würde mich freuen, wenn mehr Städte diesem Beispiel folgen würden."
    },
    "answer": "D",
    "explanation": "Ein Appell fordert oder wünscht etwas für die Zukunft. Der Konjunktiv II in Verbindung mit ich würde mich freuen macht ihn höflich.",
    "id": 420
  },
  {
    "domain": "schreiben_forum",
    "question": "Wie sollte man mit Themen umgehen, zu denen man wenig Wissen hat?",
    "options": {
      "A": "Allgemeine Argumente und eigene Erfahrungen nutzen, aber keine Fakten erfinden.",
      "B": "Sicher klingende, aber ausgedachte Zahlen und Namen verwenden.",
      "C": "Das Thema wechseln und über ein Gebiet schreiben, in dem man sich besser auskennt.",
      "D": "Möglichst viele Fachbegriffe verwenden, damit der Text kompetent wirkt, auch wenn man sie kaum kennt."
    },
    "answer": "A",
    "explanation": "Die Prüfung bewertet sprachliche Leistung, nicht Fachwissen. Wer allgemein und ehrlich argumentiert, bleibt glaubwürdig und erfüllt die Aufgabe.",
    "id": 421
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Formulierung leitet eine Schlussfolgerung geschickt ein?",
    "options": {
      "A": "Dagegen lässt sich einwenden, dass die Maßnahme langfristig wirkt.",
      "B": "Dazu lässt sich anmerken, dass die Maßnahme in anderen Ländern ebenfalls bekannt ist.",
      "C": "Daraus lässt sich schließen, dass die Maßnahme nur langfristig wirkt.",
      "D": "Damit beginne ich einen neuen Abschnitt, der sich mit anderen Maßnahmen beschäftigen wird."
    },
    "answer": "C",
    "explanation": "Die Formulierung zieht einen Schluss aus den vorherigen Argumenten und bleibt dabei sachlich. Die anderen Varianten sind inhaltsleer oder verlassen die Argumentation.",
    "id": 422
  },
  {
    "domain": "schreiben_forum",
    "question": "In welchem Fall wäre ein Du in einem Beitrag problematisch?",
    "options": {
      "A": "Wenn der Beitrag in einem privaten Chat unter Freunden entsteht.",
      "B": "Wenn die Aufgabe einen offiziellen Leserbrief an die Redaktion verlangt.",
      "C": "Wenn in der Aufgabe ausdrücklich ein lockeres Online-Forum genannt wird.",
      "D": "Wenn die Teilnehmer im Forum einander durchgehend duzen."
    },
    "answer": "B",
    "explanation": "Leserbriefe an Zeitungen verlangen das Sie und ein höfliches Register. In lockeren Foren und Chats ist das Du üblich.",
    "id": 423
  },
  {
    "domain": "schreiben_forum",
    "question": "Welches Verbindungswort passt, um zwei Argumente gleichwertig zu verknüpfen?",
    "options": {
      "A": "Darüber hinaus spricht auch die Ersparnis von Wegezeiten für diese Lösung.",
      "B": "Trotzdem spricht auch die Ersparnis von Wegezeiten für diese Lösung.",
      "C": "Folglich spricht auch die Ersparnis von Wegezeiten für diese Lösung.",
      "D": "Hingegen spricht auch die Ersparnis von Wegezeiten für diese Lösung."
    },
    "answer": "A",
    "explanation": "Darüber hinaus fügt ein weiteres Argument gleichrangig hinzu. Trotzdem, folglich und hingegen drücken Gegensatz oder Folge aus, nicht die gleichrangige Ergänzung.",
    "id": 424
  },
  {
    "domain": "schreiben_forum",
    "question": "Ein Prüfer findet im Text viele Sätze, die nur aus Hauptsätzen bestehen. Was fehlt?",
    "options": {
      "A": "Satzvariation, etwa durch Nebensätze, Partizipien und Nominalisierungen.",
      "B": "Eine auffälligere Einleitung mit einer rhetorischen Frage am Anfang jedes Absatzes.",
      "C": "Eine genauere Gliederung in möglichst viele sehr kurze Absätze.",
      "D": "Mehr Fremdwörter, damit der Satzbau weniger auffällt."
    },
    "answer": "A",
    "explanation": "Auf C1-Niveau wird ein abwechslungsreicher Satzbau erwartet. Ausschließlich einfache Hauptsätze wirken monoton und zeigen weniger Strukturkompetenz.",
    "id": 425
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Anrede passt zu einem Leserbrief an die Redaktion einer Zeitung?",
    "options": {
      "A": "Sehr geehrter Herr Redakteur,",
      "B": "Guten Tag liebe Leserinnen und Leser,",
      "C": "Sehr geehrte Redaktion,",
      "D": "Liebe Redaktion,"
    },
    "answer": "C",
    "explanation": "Ein Leserbrief richtet sich höflich an die Redaktion. Die anderen Anreden raten eine Person, sind zu vertraulich oder richten sich an die falschen Adressaten.",
    "id": 426
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Strategie hilft, wenn Ihnen im Text ein Wort fehlt?",
    "options": {
      "A": "Ein ähnlich klingendes, aber falsches Wort einsetzen.",
      "B": "Das Wort in der Muttersprache einfach hinschreiben.",
      "C": "Das Wort umschreiben oder ein bekanntes Synonym verwenden.",
      "D": "Das Wort durch einen Platzhalter wie XXX ersetzen und die Stelle unverändert abgeben."
    },
    "answer": "C",
    "explanation": "Umschreibungen sind eine anerkannte Kompensationsstrategie und halten den Text verständlich. Muttersprachliche Wörter oder falsche Wörter verschlechtern die Wirkung.",
    "id": 427
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Formulierung gehört in einen Beitrag, der Vor- und Nachteile abwägt?",
    "options": {
      "A": "Erstens ist das System neu, zweitens ist es teuer, drittens braucht es viel Personal.",
      "B": "Einerseits entlastet das System die Eltern, andererseits belastet es die Kommunen.",
      "C": "Entweder hat das System Vorteile, oder es hat Nachteile, aber beides lässt sich nicht beurteilen.",
      "D": "Zum einen ist das System gut, zum anderen ist es ebenfalls gut und nützlich."
    },
    "answer": "B",
    "explanation": "Einerseits und andererseits stellen zwei Gesichtspunkte gegeneinander. Die anderen Sätze stellen keine Vor- und Nachteile gegenüber.",
    "id": 428
  },
  {
    "domain": "schreiben_forum",
    "question": "Wie reagieren Sie in einem Forum auf eine Behauptung, die Sie nicht belegen können?",
    "options": {
      "A": "Ich lasse die Behauptung unverändert stehen und hoffe, dass niemand nachfragt.",
      "B": "Ich behaupte fest, dass es genau so ist, und nenne die Aussage unbestreitbar.",
      "C": "Ich zitiere eine erfundene Zeitung mit erfundenem Datum und Seitenzahl.",
      "D": "Ich formuliere vorsichtig: Es scheint, dass sich viele Betroffene so verhalten."
    },
    "answer": "D",
    "explanation": "Mit Wörtern wie scheint, vermutlich oder offenbar signalisiert man Vorsicht. Ungesicherte Behauptungen sollten nicht als Tatsachen auftreten.",
    "id": 429
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Textstelle ist redundant und sollte gekürzt werden?",
    "options": {
      "A": "Ich finde, dass meiner Meinung nach persönlich gesehen die Idee gut ist.",
      "B": "Die Idee halte ich für gut, auch wenn sie nicht perfekt ist.",
      "C": "Meiner Ansicht nach ist die Idee gut, sofern sie klar geregelt wird.",
      "D": "Ich finde die Idee gut, weil sie Wege spart und Kosten senkt."
    },
    "answer": "A",
    "explanation": "Mehrere Meinungsmarker nebeneinander sind unnötig und wirken überladen. Ein einziger Marker mit Begründung genügt.",
    "id": 430
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Aussage über Ihre Position in einem Beitrag stimmt?",
    "options": {
      "A": "Sie sollte im Verlauf des Beitrags mehrfach wechseln, damit der Text abwechslungsreich bleibt.",
      "B": "Sie wird am besten erst im letzten Satz des Beitrags erstmals beiläufig erwähnt, ohne Ausführung.",
      "C": "Sie sollte nicht erkennbar sein, da der Beitrag eine neutrale Darstellung des Themas verlangt.",
      "D": "Sie muss erkennbar sein und im Text konsequent vertreten oder differenziert begründet werden."
    },
    "answer": "D",
    "explanation": "Die Aufgabe verlangt, dass der Leser eine klare Haltung erkennt. Ständige Wechsel oder späte Offenlegung schwächen die Argumentation.",
    "id": 431
  },
  {
    "domain": "schreiben_forum",
    "question": "Sie möchten einen neuen Gedanken im nächsten Absatz einführen. Welche Überleitung ist am besten?",
    "options": {
      "A": "Ein weiterer wichtiger Aspekt betrifft die Umweltbelastung.",
      "B": "Nun wende ich mich einem Thema zu, das damit nichts zu tun hat.",
      "C": "Umweltbelastung wird in der Fachliteratur unterschiedlich definiert.",
      "D": "Damit ist die Umweltbelastung abgehandelt, und der Text kann enden."
    },
    "answer": "A",
    "explanation": "Eine Überleitung kündigt den neuen Aspekt an und verbindet ihn mit dem Vorherigen. Leere Übergänge oder Wortbemerkungen tragen nichts bei.",
    "id": 432
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Formulierung ist ein höflicher Hinweis auf einen Fehler in einem Artikel?",
    "options": {
      "A": "Ich weiß nicht, ob die Zahl stimmt, aber sie gefällt mir offen gesagt nicht besonders gut.",
      "B": "Möglicherweise liegt hier ein Missverständnis vor, denn die genannte Zahl scheint zu hoch.",
      "C": "Sie haben sich verrechnet, und das ist ein Fehler, den man in einem Artikel nicht erwartet.",
      "D": "Ihre Zahl ist falsch, und ich erwarte von Ihnen eine schriftliche Korrektur in der nächsten Ausgabe."
    },
    "answer": "B",
    "explanation": "Höflichkeit zeigt sich durch vorsichtige Formulierungen und eine Begründung. Vorwürfe oder Befehle verletzen das erwartete Register.",
    "id": 433
  },
  {
    "domain": "schreiben_forum",
    "question": "Welcher Satz verbindet ein Argument gut mit seiner Konsequenz?",
    "options": {
      "A": "Die Wege entfallen, sodass sich die Beschäftigten täglich eine Stunde sparen.",
      "B": "Die Wege entfallen, bevor sich die Beschäftigten eine Stunde täglich sparen.",
      "C": "Die Wege entfallen, obwohl sich die Beschäftigten täglich eine Stunde sparen.",
      "D": "Die Wege entfallen, falls die Beschäftigten eine Stunde sparen würden täglich."
    },
    "answer": "A",
    "explanation": "Sodass leitet eine Folge ein. Obwohl, falls und bevor drücken Gegensatz, Bedingung oder Zeit aus und verändern die Aussage.",
    "id": 434
  },
  {
    "domain": "schreiben_forum",
    "question": "Was ist bei der Wahl des Registers im C1-Forum zu beachten?",
    "options": {
      "A": "Das Register hängt vom Thema des Beitrags ab und nicht vom Adressaten.",
      "B": "Das Register darf im Beitrag mehrfach zwischen formell und umgangssprachlich wechseln.",
      "C": "Das Register richtet sich nach Adressat und Plattform und bleibt im Text einheitlich.",
      "D": "Das Register ist möglichst umgangssprachlich zu halten, damit der Text locker wirkt."
    },
    "answer": "C",
    "explanation": "Adressat und Anlass bestimmen den Ton. Ein einheitliches Register macht den Text stimmig, während plötzliche Wechsel irritieren.",
    "id": 435
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Aussage über Nominalisierungen im Beitrag ist richtig?",
    "options": {
      "A": "Sie sollten in Briefen an Freunde verwendet werden, nicht aber in Berichten.",
      "B": "Sie machen den Stil kompakter und gehobener, sollten aber nicht überhandnehmen.",
      "C": "Sie sind in der Schriftsprache unüblich und gelten dort als stilistischer Fehler.",
      "D": "Sie bestehen aus zwei Substantiven, die zu einem Wort verbunden werden."
    },
    "answer": "B",
    "explanation": "Nominalisierungen wie Durchführung statt durchführen verdichten Informationen. Zu viele machen den Text allerdings schwer lesbar.",
    "id": 436
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Aussage fasst die Funktion einer Einleitung im Beitrag richtig zusammen?",
    "options": {
      "A": "Sie nennt das Thema und lässt die Haltung des Verfassers erahnen.",
      "B": "Sie wiederholt den Schlusssatz des Beitrags in anderen Worten.",
      "C": "Sie ist entbehrlich und kann weggelassen werden, wenn die Zeichenzahl knapp wird.",
      "D": "Sie enthält die Zahlen und Daten, die im Hauptteil später belegt werden."
    },
    "answer": "A",
    "explanation": "Eine Einleitung führt in das Thema ein und gibt eine erste Orientierung. Sie ist ein fester Bestandteil von Aufbau und Kohärenz.",
    "id": 437
  },
  {
    "domain": "schreiben_forum",
    "question": "Welcher Satz bringt Ihre persönliche Erfahrung glaubwürdig ein?",
    "options": {
      "A": "Mein Nachbar hat mir erzählt, dass die Umstellung bei ihm anfangs schwerfiel.",
      "B": "Aus eigener Erfahrung kann ich bestätigen, dass die Umstellung anfangs schwerfällt.",
      "C": "Ich habe damit zwar noch keine Erfahrungen gemacht, schreibe aber, dass die Umstellung leichtfällt.",
      "D": "Erfahrungsgemäß fällt die Umstellung den meisten Menschen schwer, das ist in Studien belegt."
    },
    "answer": "B",
    "explanation": "Persönliche Erfahrung wird konkret und überschaubar eingebracht. Aussagen vom Hörensagen, ohne eigene Erfahrung oder pauschal verallgemeinernd, wirken nicht glaubwürdig.",
    "id": 438
  },
  {
    "domain": "schreiben_forum",
    "question": "Welcher Fehler liegt vor: Ich möchte darauf hinweisen, das die Mieten zu hoch sind?",
    "options": {
      "A": "Der Satz ist fehlerfrei, weil das Verb richtig steht.",
      "B": "Mieten muss kleingeschrieben werden.",
      "C": "Die Konjunktion muss dass heißen, nicht das.",
      "D": "Das Verb muss an den Satzanfang rücken."
    },
    "answer": "C",
    "explanation": "Nach hinweisen folgt ein Inhaltssatz mit der Konjunktion dass, die mit doppeltem s geschrieben wird. Das mit einfachem s ist Artikel oder Pronomen.",
    "id": 439
  },
  {
    "domain": "schreiben_forum",
    "question": "Welcher Satz zeigt Wertung mit Konjunktiv II auf höflichem Niveau?",
    "options": {
      "A": "Ich würde es begrüßen, wenn die Stadt zusätzliche Radwege bauen würde.",
      "B": "Ich begrüße es, wenn die Stadt zusätzliche Radwege baut, und freue mich darüber.",
      "C": "Ich fordere, dass die Stadt zusätzliche Radwege baut, und zwar so schnell wie möglich.",
      "D": "Ich bin dafür, dass die Stadt zusätzliche Radwege baut, weil sie es bisher versäumt hat."
    },
    "answer": "A",
    "explanation": "Würde plus Infinitiv und ein Wunschsatz mit wenn drücken eine höfliche Forderung aus. Die anderen Sätze stehen im Indikativ oder sind fordernd formuliert.",
    "id": 440
  },
  {
    "domain": "schreiben_forum",
    "question": "Was sollten Sie bei der Aufgabe Leserbrief unbedingt beachten?",
    "options": {
      "A": "Den Text des Artikels in eigenen Worten wiedergeben, ohne eine Meinung zu äußern.",
      "B": "Über ein verwandtes Thema schreiben, das mit den Aussagen des Artikels kaum etwas zu tun hat.",
      "C": "Den Text mit möglichst vielen Fremdwörtern schmücken, damit er gelehrt wirkt.",
      "D": "Auf die im Artikel genannten Argumente eingehen und eine eigene Position begründen."
    },
    "answer": "D",
    "explanation": "Ein Leserbrief reagiert auf den Artikel und entwickelt eine eigene Argumentation. Abschreiben oder Themenwechsel erfüllen die Aufgabe nicht.",
    "id": 441
  },
  {
    "domain": "schreiben_forum",
    "question": "Welcher Ausdruck leitet eine Einschränkung des eigenen Arguments ein?",
    "options": {
      "A": "Dies gilt darüber hinaus auch für andere Bereiche, die mit dem Thema zusammenhängen.",
      "B": "Dies gilt, weil die technischen Voraussetzungen gegeben sind und Kosten keine Rolle spielen.",
      "C": "Dies gilt folglich auch für die Fälle, die bisher noch nicht untersucht wurden.",
      "D": "Dies gilt allerdings nur, solange die technischen Voraussetzungen gegeben sind."
    },
    "answer": "D",
    "explanation": "Allerdings und solange markieren eine Bedingung, die das Argument relativiert. Die anderen Sätze erweitern das Argument oder begründen es.",
    "id": 442
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Zeitform passt am besten, wenn Sie eine frühere persönliche Erfahrung in einem Beitrag schildern?",
    "options": {
      "A": "Das Perfekt, etwa: Ich habe vor zwei Jahren damit begonnen.",
      "B": "Das Futur II, etwa: Ich werde vor zwei Jahren damit begonnen haben.",
      "C": "Der Infinitiv, etwa: Vor zwei Jahren damit beginnen.",
      "D": "Der Imperativ, etwa: Beginne vor zwei Jahren damit."
    },
    "answer": "A",
    "explanation": "In schriftlichen Beiträgen mit persönlichem Ton wird eine vergangene Erfahrung häufig im Perfekt erzählt. Futur II, Imperativ und Infinitiv passen dazu nicht.",
    "id": 443
  },
  {
    "domain": "schreiben_forum",
    "question": "Wie erreichen Sie einen Bezug auf Vorredner im Forum?",
    "options": {
      "A": "Mit Formulierungen wie Wie bereits von Anna erwähnt, möchte ich ergänzen, dass ...",
      "B": "Mit Formulierungen wie Ich möchte hier einfach ein ganz anderes Thema ansprechen.",
      "C": "Mit dem Wiederholen eigener früherer Beiträge, ohne auf andere Teilnehmer einzugehen.",
      "D": "Mit dem Zitieren des Beitrags eines anderen Teilnehmers ohne Angabe des Namens."
    },
    "answer": "A",
    "explanation": "Ein Bezug auf andere Beiträge zeigt Interaktion und passt zur Textsorte. Themenwechsel, Wiederholung oder anonymes Zitieren stellen keinen Bezug her.",
    "id": 444
  },
  {
    "domain": "schreiben_forum",
    "question": "Ein Beitrag enthält die Passage: Obwohl die Kosten hoch sind, aber die Idee ist gut. Was ist daran problematisch?",
    "options": {
      "A": "Obwohl und aber stehen doppelt nebeneinander, sodass die Satzstruktur fehlerhaft ist.",
      "B": "Aber ist ein Nomen und muss deshalb in dieser Passage großgeschrieben werden.",
      "C": "Die Passage ist fehlerfrei, weil beide Konjunktionen den Gegensatz verstärken.",
      "D": "Obwohl darf nach einem Komma am Satzanfang nicht stehen, das ist ein Zeichensetzungsfehler."
    },
    "answer": "A",
    "explanation": "Obwohl leitet bereits den Gegensatz ein, ein zusätzliches aber ist überflüssig, und die Wortstellung ist nicht korrekt. Richtig wäre: Obwohl die Kosten hoch sind, ist die Idee gut.",
    "id": 445
  },
  {
    "domain": "schreiben_forum",
    "question": "Was hilft, einen Beitrag überzeugend zu beenden?",
    "options": {
      "A": "Ein neues Argument, das vorher im Beitrag nicht erwähnt wurde.",
      "B": "Eine Entschuldigung für mögliche Fehler im Text und für die Kürze des Beitrags.",
      "C": "Ein Widerruf der bisherigen Meinung in einem letzten Satz.",
      "D": "Ein Ausblick oder Vorschlag, der sich aus den Argumenten ergibt."
    },
    "answer": "D",
    "explanation": "Ein Ausblick rundet die Argumentation ab und verleiht ihr Nachdruck. Neue Argumente oder Widerrufe lassen den Text unfertig wirken.",
    "id": 446
  },
  {
    "domain": "schreiben_forum",
    "question": "Welche Formulierung drückt Verständnis für eine andere Sichtweise aus, ohne die eigene aufzugeben?",
    "options": {
      "A": "Ich kann nachvollziehen, dass Sie das so sehen, bleibe aber bei meiner Auffassung.",
      "B": "Sie haben recht, und deshalb ändere ich meine Meinung im Verlauf des Gesprächs.",
      "C": "Ich widerspreche Ihnen, weil Ihre Sichtweise nicht zu meiner Auffassung passt.",
      "D": "Ich halte Ihre Sichtweise für interessant, werde meine eigene aber nicht weiter erwähnen."
    },
    "answer": "A",
    "explanation": "Der Satz erkennt die andere Sicht an und hält die eigene Position fest. Ständiges Einknicken, Ablehnung oder Ignoranz sind unpassend.",
    "id": 447
  },
  {
    "domain": "schreiben_forum",
    "question": "Welches Satzpaar zeigt eine sinnvolle Beziehung von Ursache und Wirkung?",
    "options": {
      "A": "Immer mehr Menschen arbeiten zu Hause; daher sinkt das Verkehrsaufkommen.",
      "B": "Menschen arbeiten zu Hause, deshalb Aufkommen Verkehr sinkt stark.",
      "C": "Viele Menschen arbeiten zu Hause; dennoch sinkt das Verkehrsaufkommen nicht.",
      "D": "Mehr Menschen arbeiten zu Hause; daher steigt das Verkehrsaufkommen deutlich."
    },
    "answer": "A",
    "explanation": "Das Satzpaar mit „daher sinkt das Verkehrsaufkommen“ verknüpft Ursache und Wirkung logisch und sprachlich korrekt. Die anderen Varianten drücken keinen Zusammenhang von Ursache und Wirkung aus oder haben fehlerhafte Wortstellung.",
    "id": 448
  },
  {
    "domain": "schreiben_formell",
    "question": "Sie schreiben einen formellen Brief an eine Geschäftsführerin, deren Namen Sie kennen: Frau Dr. Vogel. Welche Anrede ist angemessen?",
    "options": {
      "A": "Hallo Frau Dr. Vogel,",
      "B": "Sehr geehrte Frau Dr. Vogel,",
      "C": "Liebe Frau Vogel,",
      "D": "Sehr geehrte Damen und Herren,"
    },
    "answer": "B",
    "explanation": "Wenn die Adressatin mit Namen und Titel bekannt ist, wird sie im formellen Brief persönlich und mit Titel angesprochen. Eine Anrede an Damen und Herren ist nur bei unbekanntem Empfänger üblich, die beiden anderen Formen sind zu vertraulich.",
    "id": 449
  },
  {
    "domain": "schreiben_formell",
    "question": "Sie kennen den Namen der zuständigen Person bei einer Behörde nicht. Wie beginnt Ihr Brief angemessen?",
    "options": {
      "A": "Lieber Amtsleiter,",
      "B": "Sehr geehrter Herr Sachbearbeiter der Behörde,",
      "C": "Guten Tag zusammen,",
      "D": "Sehr geehrte Damen und Herren,"
    },
    "answer": "D",
    "explanation": "Bei unbekannter Ansprechperson ist die neutrale Anrede an Damen und Herren die korrekte, formelle Wahl. Die anderen Formen raten das Geschlecht, sind zu salopp oder zu persönlich.",
    "id": 450
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Grußformel passt zum Schluss eines Beschwerdebriefs an einen Vermieter, den Sie nicht persönlich kennen?",
    "options": {
      "A": "Viele liebe Grüße",
      "B": "Herzlichst und in Eile",
      "C": "Mit freundlichen Grüßen",
      "D": "Bis bald und alles Gute"
    },
    "answer": "C",
    "explanation": "Die Standardformel im formellen Schriftverkehr lautet „Mit freundlichen Grüßen“. Die übrigen Formeln sind privat oder umgangssprachlich und passen nicht zur Distanz eines Beschwerdebriefs.",
    "id": 451
  },
  {
    "domain": "schreiben_formell",
    "question": "In einem formellen Brief heißt es: „Ich wollte fragen, ob ihr mir helfen könnt.“ Welche Verbesserung ist am treffendsten?",
    "options": {
      "A": "Ich wollte euch fragen, ob ihr mir in dieser Angelegenheit vielleicht helfen könnt.",
      "B": "Ich möchte Sie bitten, mir bei dieser Angelegenheit behilflich zu sein.",
      "C": "Ich bitte euch höflich um Unterstützung in dieser Angelegenheit.",
      "D": "Ich wollte fragen, ob Sie mir vielleicht kurz helfen können, wenn es Ihnen passt."
    },
    "answer": "B",
    "explanation": "Im formellen Register wird gesiezt und die Bitte sachlich formuliert. Das Duzen („ihr“) und die lockere Sprache der anderen Möglichkeiten sind hier unpassend.",
    "id": 452
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Formulierung ist als höfliche, aber bestimmte Aufforderung im formellen Brief am besten geeignet?",
    "options": {
      "A": "Sie müssen den Schaden bis Ende des Monats beheben, das ist Ihre Pflicht.",
      "B": "Es wäre nett, wenn der Schaden irgendwann behoben wird.",
      "C": "Ich wäre Ihnen dankbar, wenn Sie den Schaden bis Ende des Monats beheben würden.",
      "D": "Beheben Sie den Schaden gefälligst sofort, sonst passiert in Zukunft etwas Unangenehmes."
    },
    "answer": "C",
    "explanation": "Der Konjunktiv II („wäre dankbar“, „würden“) verbindet Höflichkeit mit einer klaren Frist. Die anderen Sätze sind entweder drohend, unverbindlich oder umgangssprachlich.",
    "id": 453
  },
  {
    "domain": "schreiben_formell",
    "question": "Sie schreiben eine Beschwerde. Welcher Aufbau ist am sinnvollsten?",
    "options": {
      "A": "Schlussformel, Forderung mit Frist, Anlass, danach Schilderung des Mangels",
      "B": "Forderung nach Schadenersatz ohne Schilderung des Mangels, danach der Anlass",
      "C": "Ausführliche persönliche Vorgeschichte des Kunden, danach ohne Bezug zur Sache die Grußformel",
      "D": "Anlass und Bezug, Schilderung des Mangels, konkrete Forderung mit Frist, Schlussformel"
    },
    "answer": "D",
    "explanation": "Ein überzeugender Beschwerdebrief nennt zuerst den Bezug, beschreibt dann sachlich das Problem, formuliert die Forderung mit Frist und endet mit der Grußformel. Eine umgekehrte Reihenfolge oder eine private Vorgeschichte macht den Brief unklar.",
    "id": 454
  },
  {
    "domain": "schreiben_formell",
    "question": "Welcher Satz enthält einen Fehler im formellen Register?",
    "options": {
      "A": "Ich hab Ihre Rechnung nochmal gecheckt und find sie komisch.",
      "B": "Bei der Prüfung Ihrer Rechnung sind mir Unstimmigkeiten aufgefallen.",
      "C": "Ihre Rechnung weist meines Erachtens einen Fehler auf.",
      "D": "Ich habe Ihre Rechnung nochmals geprüft und kann sie nicht nachvollziehen."
    },
    "answer": "A",
    "explanation": "Der Satz mit Verkürzungen („hab“, „find“), „gecheckt“ und „komisch“ gehört der Umgangssprache an. Die übrigen drei Sätze sind sachlich und formell korrekt.",
    "id": 455
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Betreffzeile ist nach den üblichen Regeln für Geschäftsbriefe am besten?",
    "options": {
      "A": "Lieferung",
      "B": "Reklamation der Lieferung vom 12. März, Bestellnummer 48213",
      "C": "Hallo, ich hätte da mal ein Anliegen bezüglich einer Sache",
      "D": "Betreff: Ich bin sehr sauer über Ihre schlechte Lieferung!!!"
    },
    "answer": "B",
    "explanation": "Eine gute Betreffzeile benennt knapp den Gegenstand mit Datum und Nummer und enthält keine Emotionen. Zu allgemeine, emotionale oder plaudernde Formulierungen erfüllen diese Funktion nicht.",
    "id": 456
  },
  {
    "domain": "schreiben_formell",
    "question": "Sie möchten im Brief sagen, dass Sie mit der Leistung unzufrieden sind. Welche Variante ist im formellen Register am angemessensten?",
    "options": {
      "A": "Die Leistung war leider ziemlich schlecht, das muss man so sagen.",
      "B": "Mit der Qualität der Leistung bin ich leider nicht zufrieden.",
      "C": "Ehrlich gesagt hat mir das Ergebnis insgesamt nicht gefallen.",
      "D": "Das war ja wohl ein ziemlicher Reinfall, finden Sie nicht auch?"
    },
    "answer": "B",
    "explanation": "Die Kritik wird sachlich und mit höflichem „leider“ vorgebracht. Die anderen Sätze enthalten abwertende oder umgangssprachliche Ausdrücke und passen nicht zu einem formellen Brief.",
    "id": 457
  },
  {
    "domain": "schreiben_formell",
    "question": "Wie lautet eine passende Schlussformulierung, die zum Handeln auffordert?",
    "options": {
      "A": "Ich sehe Ihrer Antwort bis zum 30. April gerne entgegen.",
      "B": "Hoffentlich meldet sich da bald noch jemand bei mir, wäre schön.",
      "C": "Ich hoffe, dass Sie sich bei Gelegenheit zu diesem Anliegen äußern werden.",
      "D": "Eine Antwort wäre schön, aber ich verstehe, wenn Sie dafür keine Zeit haben."
    },
    "answer": "A",
    "explanation": "Die Wendung mit Frist ist höflich und verbindlich. Die übrigen Sätze wirken passiv, unverbindlich oder entwerten die Aufforderung selbst.",
    "id": 458
  },
  {
    "domain": "schreiben_formell",
    "question": "Welcher Text ist für das Schreiben an eine Redaktion (Leserbrief, formell) typisch?",
    "options": {
      "A": "Bezug zum Artikel nennen, eigene Meinung begründen, Schluss mit Appell oder Fazit",
      "B": "Eine persönliche Schilderung des eigenen Alltags, die ohne Bezug zu einem Artikel auskommt.",
      "C": "Eine Zusammenfassung des gesamten Artikels ohne jede eigene Meinung und ohne Fazit des Schreibers",
      "D": "Eine Liste von Fragen an die Redaktion ohne Bezug zum Text"
    },
    "answer": "A",
    "explanation": "Ein Leserbrief bezieht sich auf einen Beitrag, vertritt eine begründete Position und endet mit einem Fazit. Reine Zusammenfassung, Gedicht oder bezugslose Fragen erfüllen die Aufgabe nicht.",
    "id": 459
  },
  {
    "domain": "schreiben_formell",
    "question": "In einem Brief an das Einwohnermeldeamt steht: „Bezüglich der Ummeldung meines Wohnsitzes erlaube ich mir, Folgendes anzufragen.“ Wie ist dieser Satz zu beurteilen?",
    "options": {
      "A": "Er ist zu umgangssprachlich für eine Behörde.",
      "B": "Er ist ein Beispiel für einen privaten Brief an Freunde.",
      "C": "Er ist formell und für ein Behördenschreiben angemessen.",
      "D": "Er ist zu förmlich und deshalb für ein Behördenschreiben unangemessen."
    },
    "answer": "C",
    "explanation": "Der Satz verwendet formelle Wendungen („bezüglich“, „erlaube ich mir“) und ist grammatisch korrekt. Er ist damit für ein Behördenschreiben geeignet, weder zu förmlich noch zu umgangssprachlich.",
    "id": 460
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Wendung leitet eine höfliche Bitte um Rückmeldung ein?",
    "options": {
      "A": "Ich würde mich freuen, wenn Sie mir kurz Rückmeldung geben könnten.",
      "B": "Rückmeldung wäre nicht schlecht, ehrlich gesagt.",
      "C": "Ich setze voraus, dass Sie mir bald eine Antwort geben.",
      "D": "Eine kurze Rückmeldung von Ihnen bräuchte ich zügig, sonst kann ich nicht planen."
    },
    "answer": "A",
    "explanation": "Der Konjunktiv II und das Verb „freuen“ drücken Höflichkeit aus, ohne die Bitte zu verwässern. Die anderen Sätze sind befehlend, umgangssprachlich oder unfreundlich.",
    "id": 461
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Schreibweise gehört zur korrekten Gestaltung eines Geschäftsbriefs?",
    "options": {
      "A": "Die Anrede steht vor dem Datum und noch vor der Betreffzeile des Schreibens.",
      "B": "Der Betreff wird erst nach der Grußformel genannt.",
      "C": "Ort und Datum stehen oben rechts, darunter folgen Betreff und Anrede.",
      "D": "Das Datum steht am Ende hinter der Unterschrift."
    },
    "answer": "C",
    "explanation": "In der üblichen Briefgestaltung folgen auf Absender und Empfänger Ort mit Datum, dann der Betreff und anschließend die Anrede. Die anderen Reihenfolgen entsprechen nicht dieser Ordnung.",
    "id": 462
  },
  {
    "domain": "schreiben_formell",
    "question": "Sie schreiben: „Dem Antrag lege ich meinen Lebenslauf bei.“ Was zeigt dieser Satz?",
    "options": {
      "A": "Der Satz ist ein Nebensatz, denn das Verb steht an letzter Stelle im Satz.",
      "B": "Das Dativobjekt steht am Satzanfang, die Wortstellung ist für den formellen Stil typisch.",
      "C": "Der Satz ist im Passiv formuliert, und der Lebenslauf ist das Subjekt des Satzes.",
      "D": "Der Satz enthält einen Fehler, da das Objekt im deutschen Hauptsatz nicht vorn stehen darf."
    },
    "answer": "B",
    "explanation": "Im Deutschen darf ein Objekt im Vorfeld stehen, was in formellen Texten häufig der Verknüpfung dient. Der Satz steht im Aktiv und ist ein Hauptsatz.",
    "id": 463
  },
  {
    "domain": "schreiben_formell",
    "question": "Welches Verb passt in die Lücke? „Ich möchte Ihnen hiermit meine Kündigung zum 30. Juni ___.“",
    "options": {
      "A": "durchführen",
      "B": "verhandeln",
      "C": "bestellen",
      "D": "aussprechen"
    },
    "answer": "D",
    "explanation": "Die feste Verbindung lautet „eine Kündigung aussprechen“. Die anderen Verben bilden mit „Kündigung“ keine idiomatische Verbindung.",
    "id": 464
  },
  {
    "domain": "schreiben_formell",
    "question": "Welches Register passt zu diesem Satz? „Ich bitte um Verständnis, dass ich den Termin nicht wahrnehmen kann.“",
    "options": {
      "A": "Fachsprachlich und technisch",
      "B": "Umgangssprachlich und flapsig",
      "C": "Dialektal und regional",
      "D": "Formell und höflich"
    },
    "answer": "D",
    "explanation": "Die Wendung „ich bitte um Verständnis“ und die gehobene Satzstruktur sind für höfliche, formelle Briefe typisch. Umgangssprache, Fachsprache oder Dialekt liegen nicht vor.",
    "id": 465
  },
  {
    "domain": "schreiben_formell",
    "question": "Sie wollen in einem Brief mehrere Punkte ordnen. Welche Verknüpfung ist stilistisch angemessen?",
    "options": {
      "A": "Zunächst möchte ich auf die Lieferzeit eingehen; darüber hinaus bemängele ich die Verpackung.",
      "B": "Die Lieferzeit war zu lang, die Verpackung war beschädigt, die Beratung war unfreundlich.",
      "C": "Erstens Lieferzeit, und dann halt noch die Verpackung.",
      "D": "Also, die Lieferzeit war schlecht und dann, na ja, die Verpackung war irgendwie auch nicht besser."
    },
    "answer": "A",
    "explanation": "Gliederungssignale wie „zunächst“ und „darüber hinaus“ strukturieren die Argumentation sachlich. Die anderen Varianten sind lückenhaft, umgangssprachlich oder undifferenziert.",
    "id": 466
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Formulierung drückt eine Konsequenz im Beschwerdebrief angemessen aus?",
    "options": {
      "A": "Sie werden schon sehen, was Sie davon haben.",
      "B": "Sollte die Angelegenheit nicht bis zum 15. Mai geklärt sein, sehe ich mich gezwungen, rechtliche Schritte zu prüfen.",
      "C": "Ich werde mich andernfalls an Ihre Konkurrenz wenden und das überall erzählen.",
      "D": "Wenn Sie nicht endlich spuren, gehe ich sofort zum Anwalt und verklage Sie auf Schadenersatz in voller Höhe."
    },
    "answer": "B",
    "explanation": "Der Satz verbindet eine Frist mit einer sachlich formulierten Konsequenz und verwendet die elliptische Konditionalform ohne „wenn“. Die anderen Aussagen sind drohend oder umgangssprachlich.",
    "id": 467
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Schlussformel ist für einen Brief an eine Ihnen persönlich bekannte, aber formell angesprochene Professorin passend?",
    "options": {
      "A": "Herzliche Grüße und bis zum nächsten Treffen",
      "B": "Mit freundlichen Grüßen bzw. mit besten Grüßen",
      "C": "Viele Grüße und einen schönen Tag noch",
      "D": "Hochachtungsvoll und ergebenst Ihr treuer Student"
    },
    "answer": "B",
    "explanation": "Für das formelle Verhältnis zur Professorin sind „Mit freundlichen Grüßen“ oder „mit besten Grüßen“ üblich. Die anderen Schlussformeln sind zu vertraulich oder veraltet.",
    "id": 468
  },
  {
    "domain": "schreiben_formell",
    "question": "Was bedeutet Kohärenz bei der Bewertung eines Schreibtextes?",
    "options": {
      "A": "Der Text hat die vorgeschriebene Länge genau erreicht.",
      "B": "Der Text ist fehlerfrei geschrieben.",
      "C": "Der Text ist logisch aufgebaut und die Sätze sind sinnvoll miteinander verknüpft.",
      "D": "Der Text enthält möglichst viele schwierige und seltene Wörter aus dem akademischen Bereich."
    },
    "answer": "C",
    "explanation": "Kohärenz meint den inhaltlichen und sprachlichen Zusammenhang eines Textes durch Gliederung und Verknüpfungen. Wortschatz, Länge und Fehlerfreiheit sind andere Kriterien.",
    "id": 469
  },
  {
    "domain": "schreiben_formell",
    "question": "Sie sollen Stellung zu einem Beschluss nehmen. Welcher Satz zeigt eine begründete Position?",
    "options": {
      "A": "Ich halte den Beschluss für unzureichend, da er die Interessen der Anwohner kaum berücksichtigt.",
      "B": "Mir gefällt der Beschluss nicht, aber ändern kann ich daran leider auch nichts mehr, wie so oft.",
      "C": "Beschlüsse sind eine schwierige Sache, über die viele Menschen unterschiedlich denken.",
      "D": "Der Beschluss ist eben so beschlossen worden, und dazu gibt es wenig zu sagen."
    },
    "answer": "A",
    "explanation": "Der Satz formuliert eine Position und liefert mit „da“ eine Begründung. Die anderen Sätze bleiben ohne Begründung oder ohne Aussage.",
    "id": 470
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Anrede ist falsch?",
    "options": {
      "A": "Sehr geehrter Herr Professor Müller,",
      "B": "Sehr geehrte Frau Professor Müller,",
      "C": "Sehr geehrter Herr Professorin Müller,",
      "D": "Sehr geehrte Frau Professorin Müller,"
    },
    "answer": "C",
    "explanation": "Die Verbindung „Herr Professorin“ vereint ein männliches Anredewort mit einer weiblichen Titelform und ist inkorrekt. Die anderen Formen sind in sich stimmig.",
    "id": 471
  },
  {
    "domain": "schreiben_formell",
    "question": "Ein Schreibender verwendet im Brief ständig „und dann“ und „aber“. Welches Kriterium der Bewertung betrifft das vor allem?",
    "options": {
      "A": "Die Rechtschreibung und Zeichensetzung im gesamten Text",
      "B": "Die Einhaltung der geforderten Wortzahl und der Textlänge",
      "C": "Die Aufgabenerfüllung, also die Behandlung aller Inhaltspunkte",
      "D": "Strukturen und Kohärenz durch abwechslungsreiche Verknüpfungen"
    },
    "answer": "D",
    "explanation": "Eintönige Konnektoren schwächen die Verknüpfung und die Vielfalt der Satzstrukturen. Rechtschreibung, Wortzahl und Aufgabenerfüllung sind andere Kriterien.",
    "id": 472
  },
  {
    "domain": "schreiben_formell",
    "question": "Wie viel Zeit steht im Modul Schreiben bei Goethe C1 laut aktuellen Durchführungsbestimmungen für beide Aufgaben insgesamt zur Verfügung?",
    "options": {
      "A": "120 Minuten",
      "B": "45 Minuten",
      "C": "75 Minuten",
      "D": "90 Minuten"
    },
    "answer": "C",
    "explanation": "Nach den im Blueprint genannten aktuellen Angaben dauert das Modul Schreiben 75 Minuten, ältere Fassungen sahen 80 Minuten vor. Die anderen Werte entsprechen keiner Fassung.",
    "id": 473
  },
  {
    "domain": "schreiben_formell",
    "question": "Sie schreiben an die Hausverwaltung: „Die Heizung ist seit Tagen defekt. Ich fordere Sie daher auf, umgehend einen Techniker zu schicken.“ Welche Funktion hat der zweite Satz?",
    "options": {
      "A": "Er gibt eine freundliche Begrüßung an die Hausverwaltung und stellt den Absender vor.",
      "B": "Er formuliert die konkrete Forderung als Konsequenz des Problems.",
      "C": "Er fasst eine frühere Korrespondenz zusammen.",
      "D": "Er entschuldigt sich für die Störung."
    },
    "answer": "B",
    "explanation": "Der erste Satz beschreibt den Mangel, der zweite fordert mit „daher“ eine Handlung. Begrüßung, Rückblick oder Entschuldigung finden sich nicht.",
    "id": 474
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Formulierung bringt Dank im formellen Brief am besten zum Ausdruck?",
    "options": {
      "A": "Das war ja mal richtig nett von euch.",
      "B": "Ach, super, dass das so schnell ging.",
      "C": "Danke, dass ihr so schnell wart und euch so engagiert um meine Sache gekümmert habt.",
      "D": "Für Ihre rasche Bearbeitung bedanke ich mich vorab recht herzlich."
    },
    "answer": "D",
    "explanation": "Die Formulierung ist höflich und für ein siezendes formelles Schreiben geeignet. Die anderen Beispiele duzen oder verwenden umgangssprachliche Ausdrücke.",
    "id": 475
  },
  {
    "domain": "schreiben_formell",
    "question": "Welcher Satz verwendet den Nominalstil korrekt, wie er in formellen Briefen häufig ist?",
    "options": {
      "A": "Aufgrund der verspäteten Lieferung musste ich einen Termin absagen.",
      "B": "Weil die Lieferung zu spät kam, musste ich einen Termin absagen, und das war schlimm.",
      "C": "Die Lieferung kam spät, und ich sagte ab.",
      "D": "Ich musste absagen, was auch an der Lieferung lag."
    },
    "answer": "A",
    "explanation": "„Aufgrund der verspäteten Lieferung“ ist eine typische nominale Konstruktion mit Genitiv. Die anderen Sätze sind verbal formuliert oder lockerer.",
    "id": 476
  },
  {
    "domain": "schreiben_formell",
    "question": "Sie bewerben sich schriftlich auf eine Stelle. Welcher Einstieg ist angemessen?",
    "options": {
      "A": "Hi, ich bin der Lukas und suche gerade irgendeinen Job, der zu mir und meinem Alltag passt.",
      "B": "Sie suchen doch Leute, oder?",
      "C": "Ich brauche dringend einen Job.",
      "D": "Mit großem Interesse habe ich Ihre Stellenanzeige vom 3. September gelesen."
    },
    "answer": "D",
    "explanation": "Der Einstieg bezieht sich konkret auf die Anzeige und zeigt Interesse in formellem Ton. Die anderen Varianten wirken unprofessionell oder salopp.",
    "id": 477
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Aussage über die Wortzahl bei einer Schreibaufgabe ist am sinnvollsten?",
    "options": {
      "A": "Der geforderte Umfang soll ungefähr eingehalten werden, ohne den Inhalt zu vernachlässigen.",
      "B": "Je länger der Text ausfällt, desto besser wird die Note für die Aufgabenerfüllung ausfallen.",
      "C": "Der Umfang ist unwichtig, solange der Text sprachlich fehlerfrei ist.",
      "D": "Die Wortzahl spielt für die Bewertung der Aufgabenerfüllung keine Rolle."
    },
    "answer": "A",
    "explanation": "Der geforderte Umfang gehört zur Aufgabenerfüllung, doch inhaltliche Vollständigkeit bleibt entscheidend. Länge allein bringt keine bessere Bewertung.",
    "id": 478
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Formulierung passt zu „Ich möchte mich über die Rechnung beschweren“ in einer höflichen, aber deutlichen Variante?",
    "options": {
      "A": "Ich finde die Rechnung ehrlich gesagt ziemlich blöd.",
      "B": "Die Rechnung nervt mich ziemlich, das muss ich sagen.",
      "C": "Ich erlaube mir, die Rechnung zu beanstanden.",
      "D": "Ich habe auf diese Rechnung wirklich keine Lust."
    },
    "answer": "C",
    "explanation": "Die Wendung „beanstanden“ gehört zum formellen Register und ist sachlich. Die übrigen Sätze sind abwertend oder umgangssprachlich.",
    "id": 479
  },
  {
    "domain": "schreiben_formell",
    "question": "Ein Satz lautet: „Wir bitten Sie, uns den Erhalt zu bestätigen.“ Welche Satzart liegt vor?",
    "options": {
      "A": "Ein Relativsatz mit dem Verb in Endstellung am Satzende",
      "B": "Ein Konditionalsatz mit „wenn“ und dem Verb am Ende des Satzes",
      "C": "Ein indirekter Fragesatz mit Endstellung des Verbs",
      "D": "Eine höfliche Aufforderung im Hauptsatz mit Infinitivgruppe"
    },
    "answer": "D",
    "explanation": "„Wir bitten Sie“ ist ein Hauptsatz, an den sich die Infinitivgruppe „uns den Erhalt zu bestätigen“ anschließt. Es gibt keinen Konditional-, Frage- oder Relativsatz.",
    "id": 480
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Wendung leitet im formellen Brief eine Zusammenfassung ein?",
    "options": {
      "A": "Übrigens, mir fällt gerade etwas ein.",
      "B": "Das war's dann auch schon, glaube ich.",
      "C": "Na ja, und was ich Ihnen eigentlich noch sagen wollte, ist ja, dass das alles nicht so toll war.",
      "D": "Zusammenfassend lässt sich festhalten, dass die Leistung den Vereinbarungen nicht entsprach."
    },
    "answer": "D",
    "explanation": "Der Satz verwendet eine feste Zusammenfassungswendung und formuliert das Ergebnis klar. Die anderen Beispiele sind umgangssprachlich oder wirken zufällig.",
    "id": 481
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Aussage über die Anrede in einer E-Mail an eine unbekannte Person bei einer Universität stimmt?",
    "options": {
      "A": "Eine lockere Anrede wie „Hallo zusammen“ ist üblich.",
      "B": "Eine formelle Anrede mit „Sehr geehrte Damen und Herren“ ist üblich.",
      "C": "Man schreibt bei Universitäten ohne Anrede direkt den Text.",
      "D": "Man duzt die Mitarbeitenden der Universität, um sofort Nähe zu zeigen."
    },
    "answer": "B",
    "explanation": "Bei unbekannter Person gilt auch im E-Mail-Verkehr mit Institutionen die formelle Anrede. Duzen ohne Anlass oder fehlende Anrede ist nicht üblich.",
    "id": 482
  },
  {
    "domain": "schreiben_formell",
    "question": "Sie sollen in einem Brief um einen Termin bitten. Welcher Satz ist am höflichsten?",
    "options": {
      "A": "Dürfte ich Sie um einen Termin in der kommenden Woche bitten?",
      "B": "Termin nächste Woche, geht das?",
      "C": "Sie haben mir innerhalb dieser Woche einen verbindlichen Termin zu geben.",
      "D": "Ich komme nächste Woche vorbei und hoffe, dass das für Sie in Ordnung ist."
    },
    "answer": "A",
    "explanation": "Der Konjunktiv II mit „dürfte“ ist eine besonders höfliche Form der Bitte. Die anderen Varianten sind fordernd, eigenmächtig oder verkürzt.",
    "id": 483
  },
  {
    "domain": "schreiben_formell",
    "question": "In einem Brief steht: „Ich verbleibe mit freundlichen Grüßen.“ Welche Bewertung ist richtig?",
    "options": {
      "A": "Die Formel ist verbreitet, aber ein einfacheres „Mit freundlichen Grüßen“ ist üblicher.",
      "B": "Sie gehört in die Dichtung und Liedtexte und kommt in Briefen nicht vor.",
      "C": "Sie ist grammatisch falsch und sollte in Briefen deshalb vermieden werden.",
      "D": "Sie ist im privaten Brief an enge Freunde erlaubt, im Geschäftsverkehr dagegen unüblich und gilt als Fehler."
    },
    "answer": "A",
    "explanation": "„Ich verbleibe mit freundlichen Grüßen“ ist eine ältere, aber akzeptierte Variante. Heute wird meist die kürzere Standardformel bevorzugt.",
    "id": 484
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Wortwahl passt am besten zur Aufgabe, in einem Beitrag ein Ergebnis zu bewerten?",
    "options": {
      "A": "Das Ergebnis ist, wie es ist, und daran lässt sich auch nichts mehr ändern.",
      "B": "Das Ergebnis, naja, geht schon irgendwie.",
      "C": "Das Ergebnis ist meines Erachtens differenziert zu betrachten.",
      "D": "Das Ergebnis finde ich eher mittelmäßig, aber das ist Geschmacksache."
    },
    "answer": "C",
    "explanation": "„Meines Erachtens“ kennzeichnet eine Meinung im gehobenen Stil, und „differenziert“ drückt Abwägung aus. Die anderen Formulierungen sind inhaltsarm oder umgangssprachlich.",
    "id": 485
  },
  {
    "domain": "schreiben_formell",
    "question": "Wie schließt man einen formellen Brief am besten mit einem Ausblick ab?",
    "options": {
      "A": "Ich wünsche Ihnen noch einen schönen Tag, bis irgendwann.",
      "B": "Über eine baldige Klärung würde ich mich freuen.",
      "C": "Ich habe Ihnen jetzt gesagt, was ich zu sagen hatte.",
      "D": "Das war es von meiner Seite, schönen Tag."
    },
    "answer": "B",
    "explanation": "Der Ausblick auf eine Klärung bindet den Schluss an das Anliegen des Briefs. Die anderen Sätze sind abrupt oder unpassend salopp.",
    "id": 486
  },
  {
    "domain": "schreiben_formell",
    "question": "Welcher Satz enthält ein Funktionsverbgefüge, das für einen formellen Text geeignet ist?",
    "options": {
      "A": "Ich finde die Verzögerung doof.",
      "B": "Ich bringe meinen Unmut über die Verzögerung zum Ausdruck.",
      "C": "Ich sage ihnen einfach, dass ich sauer bin und es nicht mehr aushalte.",
      "D": "Ich meckere über die Verzögerung."
    },
    "answer": "B",
    "explanation": "„Zum Ausdruck bringen“ ist ein Funktionsverbgefüge der gehobenen Schriftsprache. Die anderen Sätze enthalten umgangssprachliche Wörter.",
    "id": 487
  },
  {
    "domain": "schreiben_formell",
    "question": "Welches Kriterium betrifft die Frage, ob alle Inhaltspunkte der Aufgabe bearbeitet wurden?",
    "options": {
      "A": "Hörverstehensniveau",
      "B": "Aussprachequalität",
      "C": "Aufgabenerfüllung",
      "D": "Interaktionsfähigkeit"
    },
    "answer": "C",
    "explanation": "Die Aufgabenerfüllung prüft, ob Inhalt, Adressat und Textsorte der Aufgabenstellung entsprechen. Aussprache und Interaktion gehören zum Sprechen, Hörverstehen zum Hören.",
    "id": 488
  },
  {
    "domain": "schreiben_formell",
    "question": "Sie schreiben im Auftrag eines Vereins an die Stadtverwaltung. Welche Unterschrift ist üblich?",
    "options": {
      "A": "Der Name der Person mit Vereinsstempel, aber ohne Angabe der Funktion",
      "B": "Die Funktion, etwa „Der Vorstand“, ohne den Namen der Person",
      "C": "Der volle Name mit Adresse und Geburtsdatum der unterzeichnenden Person",
      "D": "Name der Person mit Funktion, etwa „Anna Berger, Vorsitzende“"
    },
    "answer": "D",
    "explanation": "Bei einem Schreiben im Namen einer Organisation nennt man Namen und Funktion. Bei den anderen Beispielen fehlt die Funktion oder der Name, oder es werden unnötige Angaben gemacht.",
    "id": 489
  },
  {
    "domain": "schreiben_formell",
    "question": "Welcher Satz ist am wenigsten für einen formellen Brief geeignet?",
    "options": {
      "A": "Ich möchte Ihnen meine Bedenken mitteilen.",
      "B": "Dies entspricht nicht meinen Erwartungen.",
      "C": "Das ist doch wohl ein Witz, oder was?",
      "D": "Ich bitte um eine kurze Stellungnahme."
    },
    "answer": "C",
    "explanation": "Der Satz mit rhetorischer Frage und Umgangssprache gehört nicht in einen formellen Brief. Die übrigen Sätze sind sachlich und höflich.",
    "id": 490
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Funktion hat der Satz „Anbei finden Sie eine Kopie des Kaufvertrags“?",
    "options": {
      "A": "Er beendet die Korrespondenz.",
      "B": "Er äußert eine Beschwerde.",
      "C": "Er fragt nach dem Befinden des Empfängers.",
      "D": "Er verweist auf eine beigefügte Anlage."
    },
    "answer": "D",
    "explanation": "„Anbei“ kündigt beigelegte Unterlagen an, hier den Kaufvertrag. Weder Beschwerde noch Abschied noch Nachfrage liegen vor.",
    "id": 491
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Variante verbindet zwei Gedanken am besten gegensätzlich und formell?",
    "options": {
      "A": "Die Beratung war nett, und sonst gab es dazu auch nichts weiter zu sagen.",
      "B": "Zwar war die Beratung freundlich, dennoch blieb mein Problem ungelöst.",
      "C": "Die Beratung war halt irgendwie so.",
      "D": "Beratung nett, Problem nicht, schade."
    },
    "answer": "B",
    "explanation": "Das Paar „zwar … dennoch“ zeigt einen Gegensatz in formeller Schriftsprache. Die anderen Formen sind zu knapp oder inhaltsleer.",
    "id": 492
  },
  {
    "domain": "schreiben_formell",
    "question": "Warum sollte man im Beschwerdebrief auf Beschimpfungen verzichten?",
    "options": {
      "A": "Die Rechtschreibung des Briefes wird durch Beschimpfungen schlechter bewertet.",
      "B": "Beschimpfungen sind verboten, und die Behörde bringt sie zur Anzeige.",
      "C": "Sachlichkeit wirkt glaubwürdiger und erhöht die Chance auf Erfüllung der Forderung.",
      "D": "Beschimpfungen gelten als Stilmittel, das der Empfänger bei Briefen dieser Art erwartet."
    },
    "answer": "C",
    "explanation": "Ein sachlicher Ton stützt die Glaubwürdigkeit und die Erfolgsaussicht des Anliegens. Dass Beschimpfungen automatisch angezeigt würden, ist keine allgemeine Regel.",
    "id": 493
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Formulierung drückt aus, dass eine Behörde einen Antrag bearbeiten soll, im Passiv?",
    "options": {
      "A": "Ich bitte darum, dass mein Antrag zeitnah bearbeitet wird.",
      "B": "Ich bitte darum, dass Sie meinen Antrag zeitnah bearbeiten.",
      "C": "Bearbeiten Sie endlich meinen Antrag, sonst gibt es Ärger.",
      "D": "Ich hoffe, dass Sie meinen Antrag bald bearbeiten werden."
    },
    "answer": "A",
    "explanation": "„Wird bearbeitet“ ist ein Vorgangspassiv in einem höflichen Nebensatz. Die anderen Sätze stehen im Aktiv oder sind drohend formuliert.",
    "id": 494
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Aussage über das Absenden einer formellen E-Mail trifft zu?",
    "options": {
      "A": "Der Betreff bleibt am besten leer, damit die Mail neutral wirkt.",
      "B": "Ein Betreff ist bei Werbung üblich, bei Anfragen nicht.",
      "C": "Der Betreff sollte den Inhalt knapp und klar benennen.",
      "D": "Der Betreff gibt die Nachricht in ganzen Sätzen wieder."
    },
    "answer": "C",
    "explanation": "Ein knapper, aussagekräftiger Betreff erleichtert die Zuordnung der Nachricht. Leere oder überlange Betreffzeilen sind unpraktisch.",
    "id": 495
  },
  {
    "domain": "schreiben_formell",
    "question": "Sie wollen eine Entschuldigung im Brief ausdrücken. Welche Formel ist formell?",
    "options": {
      "A": "Ich bitte um Entschuldigung für die entstandenen Unannehmlichkeiten.",
      "B": "Tut mir leid, mein Fehler, ne?",
      "C": "Hoppla, da ist wohl was schiefgelaufen.",
      "D": "Sorry für den ganzen Stress, den ich Ihnen mit meiner Anfrage gemacht habe."
    },
    "answer": "A",
    "explanation": "Die Wendung „ich bitte um Entschuldigung“ gehört zur formellen Schriftsprache. Die anderen Varianten sind umgangssprachlich.",
    "id": 496
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Anrede passt bei einem Brief an Ihren Vermieter Herrn Lorenz, den Sie siezen?",
    "options": {
      "A": "Sehr geehrter Herr Lorenz,",
      "B": "Hallo Herr Lorenz, guten Tag!",
      "C": "Lieber Lorenz, guten Tag,",
      "D": "An meinen Vermieter Lorenz,"
    },
    "answer": "A",
    "explanation": "Die formelle Anrede mit Namen und Komma ist die übliche Form. „Hallo“ und „Lieber Lorenz“ sind zu vertraulich, „An meinen Vermieter“ ist keine Anrede.",
    "id": 497
  },
  {
    "domain": "schreiben_formell",
    "question": "Ein Brief enthält den Satz: „Dem Vertrag zufolge sind Reparaturen innerhalb von 14 Tagen vorzunehmen.“ Was drückt „sind … vorzunehmen“ aus?",
    "options": {
      "A": "Eine Vergangenheit im Plusquamperfekt, die einen früheren Vorgang beschreibt",
      "B": "Eine Notwendigkeit in Form des Passiversatzes mit „sein + zu + Infinitiv“",
      "C": "Eine Frage im Futur",
      "D": "Eine Möglichkeit im Konjunktiv I"
    },
    "answer": "B",
    "explanation": "Die Konstruktion „sein + zu + Infinitiv“ drückt Notwendigkeit aus und ersetzt das Passiv mit „müssen“. Konjunktiv I, Plusquamperfekt oder Frage liegen nicht vor.",
    "id": 498
  },
  {
    "domain": "schreiben_formell",
    "question": "Welcher Ausdruck gehört zum Bereich der Redewendungen, die in Briefen eher zu vermeiden sind?",
    "options": {
      "A": "Dies stellt ein Problem dar.",
      "B": "Dies ist nicht akzeptabel.",
      "C": "Hier besteht Klärungsbedarf.",
      "D": "Da liegt der Hund begraben."
    },
    "answer": "D",
    "explanation": "Redewendungen mit Bildern wie „da liegt der Hund begraben“ wirken im formellen Brief locker und sind besser zu vermeiden. Die anderen drei Formulierungen sind sachlich.",
    "id": 499
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Information gehört unbedingt in einen Brief, mit dem Sie einen Mangel reklamieren?",
    "options": {
      "A": "Eine Aufstellung der Preise anderer Anbieter für vergleichbare Leistungen",
      "B": "Eine Beschreibung der eigenen Wünsche für künftige Bestellungen bei diesem Anbieter",
      "C": "Ein Hinweis darauf, dass man bei Konkurrenzfirmen bereits Angebote eingeholt hat",
      "D": "Eine genaue Beschreibung des Mangels und der betroffenen Ware oder Leistung"
    },
    "answer": "D",
    "explanation": "Damit die Reklamation bearbeitet werden kann, müssen Mangel und betroffene Leistung genau benannt werden. Die anderen Angaben sind für die Bearbeitung nicht erforderlich.",
    "id": 500
  },
  {
    "domain": "schreiben_formell",
    "question": "Wie lässt sich der Satz „Wegen des Streiks fielen die Züge aus“ in einen Nebensatz umformen?",
    "options": {
      "A": "Wenn ein Streik wäre, fielen Züge aus.",
      "B": "Weil gestreikt wurde, fielen die Züge aus.",
      "C": "Die Züge fielen aus wegen Streik wird.",
      "D": "Obwohl gestreikt wurde, fielen die Züge nicht aus."
    },
    "answer": "B",
    "explanation": "Die Umformung des nominalen „wegen“-Ausdrucks in einen kausalen Nebensatz lautet „weil gestreikt wurde“. Die anderen Sätze verändern Sinn oder Grammatik.",
    "id": 501
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Wortfolge im Hauptsatz ist korrekt?",
    "options": {
      "A": "Gestern ich habe Ihnen die Unterlagen per Post geschickt.",
      "B": "Ich gestern habe Ihnen die Unterlagen per Post geschickt.",
      "C": "Gestern habe ich Ihnen die Unterlagen per Post geschickt.",
      "D": "Gestern habe ich geschickt Ihnen die Unterlagen per Post zu."
    },
    "answer": "C",
    "explanation": "Im Hauptsatz steht das finite Verb an zweiter Stelle, das Partizip am Ende. Die anderen Sätze verletzen diese Stellung.",
    "id": 502
  },
  {
    "domain": "schreiben_formell",
    "question": "Welcher Satz drückt einen Wunsch höflich im Konjunktiv II aus?",
    "options": {
      "A": "Ich habe gern eine Bestätigung gehabt.",
      "B": "Ich bin eine schriftliche Bestätigung.",
      "C": "Ich werde gern schriftliche Bestätigungen haben.",
      "D": "Ich hätte gern eine schriftliche Bestätigung."
    },
    "answer": "D",
    "explanation": "„Ich hätte gern“ ist die höfliche Form des Wunsches im Konjunktiv II. Die anderen Sätze sind grammatisch oder semantisch fehlerhaft.",
    "id": 503
  },
  {
    "domain": "schreiben_formell",
    "question": "Welche Formulierung bringt einen konkreten Verbesserungsvorschlag im Leser- oder Forumsbeitrag zum Ausdruck?",
    "options": {
      "A": "Ich schlage vor, die Öffnungszeiten der Bibliothek am Wochenende zu verlängern.",
      "B": "Die Öffnungszeiten der Bibliothek sind am Wochenende meiner Erfahrung nach zu kurz.",
      "C": "Man sollte sich Gedanken über die Zukunft der Bibliotheken machen, bevor es zu spät ist.",
      "D": "Öffnungszeiten sind ein Thema, das in jeder Stadt anders geregelt wird."
    },
    "answer": "A",
    "explanation": "Der Satz benennt mit „ich schlage vor“ eine konkrete Maßnahme. Die anderen Aussagen enthalten keinen Vorschlag.",
    "id": 504
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Sie beginnen Ihre Präsentation im Goethe-Zertifikat C1. Welcher Einstieg wirkt am passendsten?",
    "options": {
      "A": "Ich werde gleich anfangen, möchte aber vorher sagen, dass ich leider etwas nervös bin.",
      "B": "Zunächst möchte ich mich dafür entschuldigen, dass ich für dieses Thema nicht besonders gut vorbereitet bin.",
      "C": "Hi, heute geht es um Kreislaufwirtschaft, also um Recycling und so, ihr wisst schon.",
      "D": "„Ich möchte Ihnen heute das Thema Kreislaufwirtschaft vorstellen und dabei drei Aspekte beleuchten.“"
    },
    "answer": "D",
    "explanation": "Ein C1-Einstieg nennt das Thema und kündigt eine Gliederung an. Die übrigen Sätze sind unsicher, zu salopp oder entwerten das eigene Thema.",
    "id": 505
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Wendung eignet sich, um in der Präsentation zum zweiten Hauptpunkt überzuleiten?",
    "options": {
      "A": "Zum Schluss möchte ich mich bei Ihnen bedanken und die Präsentation beenden.",
      "B": "Nachdem ich die Ursachen erläutert habe, komme ich nun zu den Folgen.",
      "C": "Damit bin ich bei den Folgen angekommen, die ich bereits ausführlich dargestellt habe.",
      "D": "Als Nächstes erzähle ich Ihnen etwas ganz anderes, das mit den Ursachen nichts zu tun hat."
    },
    "answer": "B",
    "explanation": "Eine Überleitung verknüpft den abgeschlossenen Punkt mit dem nächsten. Die Alternativen wirken planlos oder beenden den Vortrag zu früh.",
    "id": 506
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Sie möchten eine eigene Meinung in der Präsentation einleiten. Welche Formulierung ist angemessen?",
    "options": {
      "A": "Man sagt halt oft, dass die Regelung gut sei, und damit hat sich das.",
      "B": "Meines Erachtens überwiegen die Vorteile der Regelung deutlich.",
      "C": "Ich finde die Regelung ziemlich cool, oder so ähnlich halt.",
      "D": "Das stimmt bestimmt, weil es auch die meisten Leute sagen, die ich kenne."
    },
    "answer": "B",
    "explanation": "„Meines Erachtens“ ist ein typisches Redemittel für die eigene Position im gehobenen Register. Die anderen Varianten sind umgangssprachlich oder ohne Begründung.",
    "id": 507
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Formulierung leitet den Schluss einer Präsentation am besten ein?",
    "options": {
      "A": "Ich weiß nicht, was ich zu diesem Thema noch sagen soll, tut mir leid.",
      "B": "Abschließend lässt sich festhalten, dass die Entwicklung differenziert zu bewerten ist.",
      "C": "Tja, das war es dann wohl so ungefähr, mehr fällt mir dazu nicht ein.",
      "D": "Jetzt habe ich leider vergessen, was ich als Schluss sagen wollte, tut mir wirklich leid."
    },
    "answer": "B",
    "explanation": "Eine Schlussformel fasst zusammen und nimmt Stellung. Die übrigen Sätze verraten Unsicherheit.",
    "id": 508
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Zu Ihrer Präsentation gehört ein Diagramm mit Zahlen. Wie leiten Sie es korrekt ein?",
    "options": {
      "A": "Die Grafik zeigt, dass der Anteil von 2015 bis 2024 kontinuierlich gestiegen ist.",
      "B": "Auf dieser Folie sehen Sie Zahlen zu verschiedenen Jahren, die ich jetzt nicht näher erläutere.",
      "C": "Ich zeige das Diagramm kurz, sage aber dazu nichts weiter und gehe weiter.",
      "D": "Die Grafik ist hübsch gestaltet und stammt von einer bekannten Agentur, mehr dazu später."
    },
    "answer": "A",
    "explanation": "Man benennt das Dargestellte und die zentrale Tendenz. Wortloses Zeigen oder vage Aussagen erfüllen die Aufgabe nicht.",
    "id": 509
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Ihre Präsentationszeit beträgt nur wenige Minuten. Wie teilen Sie sie sinnvoll ein?",
    "options": {
      "A": "Fünf Minuten Einleitung, danach ein kurzer Satz zum Hauptthema",
      "B": "Die gesamte Zeit für die Einleitung nutzen und das Hauptthema kurz am Ende erwähnen",
      "C": "Kurze Einleitung, zwei bis drei Hauptpunkte mit Beispielen, kurzer Schluss",
      "D": "Mit dem Schluss beginnen und danach die Hauptpunkte ohne Einleitung nennen"
    },
    "answer": "C",
    "explanation": "Eine klare Dreiteilung mit begrenzten Hauptpunkten passt in die Zeit. Ungleichmäßige Verteilung oder fehlende Struktur mindern die Bewertung.",
    "id": 510
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Sie haben einen Begriff vergessen. Wie reagieren Sie auf C1-Niveau am besten?",
    "options": {
      "A": "Sie schweigen und warten, bis die Prüfer Ihnen das passende Wort nennen und weiterhelfen, ohne selbst zu reden.",
      "B": "Sie umschreiben ihn, zum Beispiel: „Das ist eine Maßnahme, mit der man Abfall wiederverwertet.“",
      "C": "Sie wechseln an der Stelle in eine andere Sprache, die Ihnen das Wort liefert.",
      "D": "Sie brechen die Präsentation an dieser Stelle ab und bitten um eine neue Aufgabe."
    },
    "answer": "B",
    "explanation": "Umschreibungen sind eine anerkannte Kompensationsstrategie. Schweigen, Sprachwechsel oder Abbruch zeigen Schwäche.",
    "id": 511
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Aussage über das Präsentieren im Prüfungsteil ist richtig?",
    "options": {
      "A": "Sie müssen einen auswendig gelernten Text wörtlich aufsagen.",
      "B": "Sie sollen die Fragen der Prüfer beantworten und nichts vortragen.",
      "C": "Sie sollen frei sprechen und sich auf Stichpunkte stützen.",
      "D": "Sie dürfen den ausformulierten Text Wort für Wort vom Blatt ablesen."
    },
    "answer": "C",
    "explanation": "Frei gesprochene Beiträge mit Stichwörtern gelten als angemessen. Ablesen oder Auswendiglernen wirkt unnatürlich.",
    "id": 512
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Wie verweisen Sie höflich auf einen Aspekt, den Sie später noch behandeln?",
    "options": {
      "A": "Das hole ich später nach, falls dann noch Zeit bleibt.",
      "B": "Dazu komme ich nicht mehr, das ist ein Nebenthema.",
      "C": "Darauf werde ich gleich noch genauer eingehen.",
      "D": "Zu diesem Punkt gibt es später eine Folie, die nicht wichtig ist."
    },
    "answer": "C",
    "explanation": "Ein Vorverweis hält den Zusammenhang aufrecht; die anderen Antworten sind unhöflich oder inhaltlich leer.",
    "id": 513
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Wendung kennzeichnet ein Beispiel angemessen?",
    "options": {
      "A": "Als anschauliches Beispiel möchte ich die Situation in Skandinavien anführen.",
      "B": "Zum Beispiel wäre noch vieles zu nennen, aber das erwähne ich hier nicht im Einzelnen.",
      "C": "Beispiele dienen dazu, den Vortrag zu verlängern, und müssen nicht zum Thema passen.",
      "D": "Ich könnte dazu viele Beispiele nennen, verzichte aber darauf und gehe weiter."
    },
    "answer": "A",
    "explanation": "Beispiele werden ausdrücklich eingeführt und konkret benannt.",
    "id": 514
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Sie möchten Vor- und Nachteile gegenüberstellen. Welche Formulierung passt?",
    "options": {
      "A": "Einerseits ermöglicht die Technik Flexibilität, andererseits erhöht sie den Zeitdruck.",
      "B": "Die Technik ist modern, deshalb ist sie auch praktisch, und deshalb nutzen viele sie.",
      "C": "Die Technik ist gut, aber auch schlecht, wie man es gerade sehen will.",
      "D": "Die Technik bietet Flexibilität, außerdem spart sie Kosten und verbessert die Qualität."
    },
    "answer": "A",
    "explanation": "Das Paar „einerseits, andererseits“ strukturiert eine Abwägung.",
    "id": 515
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Formulierung klingt in einer Präsentation zu umgangssprachlich?",
    "options": {
      "A": "Diese Entwicklung ist bemerkenswert.",
      "B": "Es ist beachtlich, wie sich das entwickelt hat.",
      "C": "Die Dynamik dieser Entwicklung überrascht.",
      "D": "Das ist voll krass, wie sich das entwickelt hat."
    },
    "answer": "D",
    "explanation": "„Voll krass“ gehört in die Alltagssprache. Die anderen Sätze sind angemessen formuliert.",
    "id": 516
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Wie knüpfen Sie an die Frage eines Prüfers nach Ihrer Präsentation passend an?",
    "options": {
      "A": "Das ist ein berechtigter Einwand, dazu kann ich Folgendes sagen.",
      "B": "Das war nicht meine Aufgabe, bitte fragen Sie dazu jemand anderen.",
      "C": "Diese Frage ist unnötig und hat mit meiner Präsentation nichts zu tun.",
      "D": "Keine Ahnung, dafür bin ich nicht zuständig und weiß auch nichts."
    },
    "answer": "A",
    "explanation": "Höflich-sachliche Reaktion auf Rückfragen ist Teil der Interaktion; die anderen Antworten verweigern sie.",
    "id": 517
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welcher Satz dient dazu, ein Thema abzugrenzen?",
    "options": {
      "A": "Ich rede über die Dinge, die mir zu diesem Thema gerade einfallen.",
      "B": "Das Thema hat keine festen Grenzen, deshalb gebe ich keine Gliederung vor.",
      "C": "Ich beschränke mich im Folgenden auf die Situation in Deutschland.",
      "D": "Ich weiß nicht, wo ich bei diesem großen Thema anfangen soll."
    },
    "answer": "C",
    "explanation": "Abgrenzung begrenzt den Umfang und macht die Präsentation überschaubar.",
    "id": 518
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welches Redemittel drückt Zustimmung zu einer früheren eigenen Aussage mit Nachdruck aus?",
    "options": {
      "A": "Ich habe vorhin etwas gesagt, aber das gilt für den Rest nicht.",
      "B": "Wie bereits erwähnt, ist dieser Punkt von zentraler Bedeutung.",
      "C": "Das habe ich vorhin nicht gesagt, bitte vergessen Sie es wieder.",
      "D": "Irgendwie war das vorhin so, das hatte ich, glaube ich, schon gesagt."
    },
    "answer": "B",
    "explanation": "„Wie bereits erwähnt“ verweist auf eine frühere Aussage und stärkt den Zusammenhang.",
    "id": 519
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Ein Handout liegt bei Ihrer Präsentation bereit. Wie weisen Sie sinnvoll darauf hin?",
    "options": {
      "A": "Das Blatt, das ich hier ausgelegt habe, ist wahrscheinlich nicht besonders wichtig für Sie.",
      "B": "Auf dem Blatt steht alles, was ich sage, daher muss ich es nicht mehr erläutern.",
      "C": "Die wichtigsten Zahlen finden Sie zusätzlich in der Übersicht, die ich ausgelegt habe.",
      "D": "Ich habe da ein Blatt ausgelegt, aber ich sage nicht, was darauf steht."
    },
    "answer": "C",
    "explanation": "Ein gezielter Hinweis verbindet Material mit dem Vortrag; die anderen Sätze machen das Material wertlos.",
    "id": 520
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Strategie hilft, die Aufmerksamkeit der Zuhörer zu wecken?",
    "options": {
      "A": "Zu Beginn sehr leise und monoton in die Notizen zu sprechen",
      "B": "Mit einer langen Entschuldigung für die Aufregung zu beginnen",
      "C": "Mit einer überraschenden Zahl oder einer rhetorischen Frage zu beginnen",
      "D": "Die Einleitung wegzulassen und sofort mit dem Hauptteil des Vortrags zu starten"
    },
    "answer": "C",
    "explanation": "Eine Zahl oder Frage lenkt das Interesse. Entschuldigungen und Monotonie wirken dagegen.",
    "id": 521
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Formulierung drückt eine Einschränkung aus?",
    "options": {
      "A": "Dies gilt auch für andere Länder, in denen die Lage vergleichbar ist.",
      "B": "Dies gilt, weil es in der Praxis so üblich ist und bleibt.",
      "C": "Dies gilt daher als belegt und bedarf keiner weiteren Prüfung.",
      "D": "Dies gilt allerdings nur unter bestimmten Voraussetzungen."
    },
    "answer": "D",
    "explanation": "„Allerdings nur unter bestimmten Voraussetzungen“ relativiert eine Aussage.",
    "id": 522
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Sie wollen eine These vorsichtig formulieren. Welcher Satz tut das?",
    "options": {
      "A": "Es ließe sich argumentieren, dass die Maßnahme wenig Wirkung zeigt.",
      "B": "Es steht fest, dass die Maßnahme wenig Wirkung zeigt.",
      "C": "Offensichtlich zeigt die Maßnahme wenig Wirkung, das sieht man sofort.",
      "D": "Es ist hundertprozentig bewiesen, dass die Maßnahme nutzlos ist."
    },
    "answer": "A",
    "explanation": "Der Konjunktiv II und „sich argumentieren lassen“ drücken Vorsicht aus.",
    "id": 523
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Wie wirkt es sich auf die Bewertung aus, wenn Sie während der Präsentation Blickkontakt halten?",
    "options": {
      "A": "Es lenkt die Prüfer ab und wird negativ gewertet.",
      "B": "Es wird erwartet, hat aber keinen Einfluss auf die Note.",
      "C": "Es wirkt aufdringlich und führt zu Punktabzug.",
      "D": "Es unterstützt Interaktion und Souveränität."
    },
    "answer": "D",
    "explanation": "Blickkontakt gehört zur Präsentationskompetenz; Aussprache und Auftreten fließen mit ein.",
    "id": 524
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Mit welchem Satz wechseln Sie sinnvoll vom Hauptteil zum Fazit?",
    "options": {
      "A": "Damit beginne ich nun den zweiten Teil meines Vortrags.",
      "B": "Nun komme ich zu einem Nebenaspekt, der noch fehlt.",
      "C": "Dazu möchte ich noch einige Beispiele ergänzen.",
      "D": "Fassen wir die wichtigsten Ergebnisse noch einmal zusammen."
    },
    "answer": "D",
    "explanation": "Die Fazit-Einleitung kündigt eine Zusammenfassung an.",
    "id": 525
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Formulierung begründet eine Aussage überzeugend?",
    "options": {
      "A": "Das stimmt, weil viele Menschen es so sehen und es deshalb als richtig gilt.",
      "B": "Das liegt daran, dass die Nachfrage in den letzten Jahren stark gestiegen ist.",
      "C": "Das ist so, weil es früher auch so war und niemand es hinterfragt hat.",
      "D": "Das ist wahr, weil es in meiner Familie alle so sehen und bestätigen."
    },
    "answer": "B",
    "explanation": "Kausale Erklärung mit konkretem Sachverhalt ist überzeugender als Zirkelschluss.",
    "id": 526
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Sie bemerken, dass Sie sich versprochen haben. Wie reagieren Sie?",
    "options": {
      "A": "Sie brechen die Präsentation ab.",
      "B": "Sie entschuldigen sich ausführlich und verlieren den Faden.",
      "C": "Sie ignorieren den Fehler und beginnen von vorn.",
      "D": "Sie korrigieren sich kurz und sprechen ruhig weiter."
    },
    "answer": "D",
    "explanation": "Eine kurze Selbstkorrektur wird positiv gewertet, langes Entschuldigen unterbricht den Fluss.",
    "id": 527
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Formulierung leitet einen Vergleich ein?",
    "options": {
      "A": "Im Vergleich zu früheren Jahren fällt auf, dass die Preise deutlich gestiegen sind.",
      "B": "Vergleiche gehören nicht in Präsentationen, weil sie vom Thema ablenken und Zeit kosten.",
      "C": "Die Preise sind gestiegen, weshalb auch die Löhne gestiegen sind.",
      "D": "Früher war das Preisniveau gleich hoch, und jetzt ist es das ebenfalls."
    },
    "answer": "A",
    "explanation": "Vergleiche werden mit „im Vergleich zu“ eingeleitet und mit Beobachtungen gefüllt.",
    "id": 528
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Aussage über Sprechpausen in der Präsentation stimmt?",
    "options": {
      "A": "Man sollte beim Sprechen die Pausen möglichst ganz vermeiden.",
      "B": "Pausen zeigen, dass man sich nicht gut vorbereitet hat.",
      "C": "Pausen sollte man mit Füllwörtern wie ähm oder also überbrücken.",
      "D": "Gezielte Pausen strukturieren den Vortrag und lassen Gedanken wirken."
    },
    "answer": "D",
    "explanation": "Pausen gliedern; sie sind kein Fehler.",
    "id": 529
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welches Verb passt zu „eine These ___“?",
    "options": {
      "A": "abschalten",
      "B": "eintreten",
      "C": "aufstellen",
      "D": "ausliefern"
    },
    "answer": "C",
    "explanation": "Man stellt eine These auf. Die anderen Verben bilden keine feste Verbindung.",
    "id": 530
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Formulierung leitet eine Schlussfolgerung ein?",
    "options": {
      "A": "Zuvor hat sich gezeigt, dass gezielte Förderung bereits stattfand.",
      "B": "Dagegen ergibt sich, dass gezielte Förderung nicht nötig ist.",
      "C": "Hierzu lässt sich anmerken, dass es viele Förderprogramme gibt.",
      "D": "Daraus ergibt sich, dass gezielte Förderung nötig ist."
    },
    "answer": "D",
    "explanation": "„Daraus ergibt sich“ zieht eine Folgerung aus vorher Genanntem.",
    "id": 531
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Gesprächsstrategie ist bei Zeitdruck in der Präsentation sinnvoll?",
    "options": {
      "A": "Einen Nebenaspekt kürzen und zum Fazit übergehen",
      "B": "Die Einleitung wiederholen und das Fazit verkürzen",
      "C": "Schneller sprechen und dafür die Aussprache vernachlässigen",
      "D": "Das Fazit weglassen und mitten im Satz aufhören"
    },
    "answer": "A",
    "explanation": "Prioritäten setzen und das Fazit bewahren ist die beste Strategie.",
    "id": 532
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Wie spricht man das Publikum in der C1-Präsentation passend an?",
    "options": {
      "A": "Sehr geehrte Damen und Herren, liebe Prüfende",
      "B": "Na ihr da vorne, seid ihr bereit für den Vortrag?",
      "C": "He, Sie da hinten, hören Sie bitte mal zu!",
      "D": "Hey Leute, schön, dass ihr heute da seid!"
    },
    "answer": "A",
    "explanation": "Formelle Anrede entspricht dem Register der Prüfung.",
    "id": 533
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Aussage drückt eine Abschwächung aus?",
    "options": {
      "A": "Das ist die Wahrheit, Zweifel gibt es keine.",
      "B": "Das könnte man durchaus kritisch sehen.",
      "C": "Das sollte man nicht kritisieren dürfen.",
      "D": "Das ist falsch, und damit Schluss."
    },
    "answer": "B",
    "explanation": "Modalverb im Konjunktiv II und „durchaus“ mildern die Aussage.",
    "id": 534
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Ihr Präsentationsthema lautet „Vor- und Nachteile von Gleitzeit“. Welche Gliederung ist am sinnvollsten?",
    "options": {
      "A": "Eigene Einschätzung, Definition, Vorteile, Nachteile",
      "B": "Definition, Vorteile, Nachteile, eigene Einschätzung",
      "C": "Vorteile aufzählen, Nachteile weglassen, keine Einschätzung",
      "D": "Nachteile, Definition, Dank für die Aufmerksamkeit, Vorteile"
    },
    "answer": "B",
    "explanation": "Eine logische Abfolge von Klärung, Abwägung und Stellungnahme macht den Vortrag nachvollziehbar.",
    "id": 535
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welcher Ausdruck gehört zum Redemittel „Verweis auf eine Quelle“?",
    "options": {
      "A": "Ich habe in einer Zeitung gelesen, dass der Anteil recht hoch sei.",
      "B": "Laut einer aktuellen Erhebung des Statistischen Bundesamtes liegt der Anteil bei 18 Prozent.",
      "C": "Das weiß man einfach, dazu braucht man keine Quelle oder weitere Studie.",
      "D": "Irgendwer hat mir mal gesagt, dass es bei diesem Thema ziemlich viele seien."
    },
    "answer": "B",
    "explanation": "Eine Quellenangabe macht Zahlen glaubwürdig; unspezifische Berufung auf andere nicht.",
    "id": 536
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welcher Satz verbindet zwei Gedanken mit einem Gegensatz korrekt?",
    "options": {
      "A": "Die Reform war gut gemeint, hat jedoch ihr Ziel verfehlt.",
      "B": "Die Reform war gut gemeint, deshalb hat sie ihr Ziel verfehlt.",
      "C": "Die Reform war gut gemeint, sondern hat ihr Ziel verfehlt.",
      "D": "Die Reform war gut gemeint, folglich hat sie das Ziel erreicht."
    },
    "answer": "A",
    "explanation": "„Jedoch“ drückt den Gegensatz aus; „deshalb“ wäre ein Kausalzusammenhang, der hier nicht passt.",
    "id": 537
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Sie sollen in der Präsentation ein Ergebnis zusammenfassen. Welche Formulierung ist treffend?",
    "options": {
      "A": "Zusammenfassend lässt sich sagen, dass beide Ansätze Vor- und Nachteile haben.",
      "B": "Das war es dann auch schon wieder, glaub ich, mehr fällt mir dazu gerade nicht ein.",
      "C": "Ich nenne zum Schluss einige Nebenaspekte, die bisher nicht zur Sprache kamen.",
      "D": "Das Wichtigste habe ich ja bereits erwähnt, deshalb ist eine Zusammenfassung überflüssig."
    },
    "answer": "A",
    "explanation": "Eine Zusammenfassung bündelt die Kernaussage prägnant.",
    "id": 538
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Wie bringen Sie einen persönlichen Bezug in Ihre Präsentation ein?",
    "options": {
      "A": "Ich spreche darüber aus der Sicht eines unbeteiligten Beobachters ohne eigene Erfahrung.",
      "B": "Ich erzähle von den Erfahrungen meines Cousins, der das Thema aus der Praxis kennt.",
      "C": "Aus eigener Erfahrung kann ich bestätigen, dass die Umstellung Zeit braucht.",
      "D": "Persönliche Erfahrungen sind in Präsentationen nicht erlaubt und wirken unseriös."
    },
    "answer": "C",
    "explanation": "Persönliche Erfahrung veranschaulicht eine Aussage und wirkt authentisch.",
    "id": 539
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Formulierung drückt eine Wahrscheinlichkeit aus?",
    "options": {
      "A": "Es steht fest, dass sich der Trend fortsetzt.",
      "B": "Es ist ausgeschlossen, dass sich der Trend weiter fortsetzt.",
      "C": "Es ist davon auszugehen, dass sich der Trend fortsetzt.",
      "D": "Der Trend ist längst vorbei und wird nicht mehr zurückkommen."
    },
    "answer": "C",
    "explanation": "„Davon auszugehen“ drückt begründete Annahme aus.",
    "id": 540
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Wie leiten Sie eine Aufzählung in der Präsentation ein?",
    "options": {
      "A": "Dafür gibt es drei wesentliche Gründe: erstens, zweitens und drittens.",
      "B": "Dafür gibt es drei Gründe: erstens, zweitens, drittens und viertens.",
      "C": "Dafür gibt es viele Gründe, von denen ich einen herausgreife, ohne die anderen zu nennen.",
      "D": "Dafür gibt es drei Gründe, die ich im Folgenden ohne Gliederung und ohne Zusammenhang nenne."
    },
    "answer": "A",
    "explanation": "Eine nummerierte Aufzählung macht Struktur hörbar.",
    "id": 541
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Frage eignet sich als rhetorischer Einstieg?",
    "options": {
      "A": "Haben Sie schon einmal mit dem Gedanken gespielt, Ihren Arbeitsplatz zu wechseln?",
      "B": "Haben Sie sich schon einmal gefragt, wie viel Energie ein Rechenzentrum verbraucht?",
      "C": "Möchten Sie von mir wissen, wie lange meine Präsentation dauern wird?",
      "D": "Können Sie mich bitte alle gut hören, auch hinten im Raum?"
    },
    "answer": "B",
    "explanation": "Eine thematische rhetorische Frage weckt Interesse an der Sache.",
    "id": 542
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welches Merkmal gehört zur Bewertung der Präsentation im Bereich „Wortschatz“?",
    "options": {
      "A": "Häufiges Wiederholen derselben Wörter ohne Variation im Ausdruck",
      "B": "Alltagswörter in kurzen Sätzen ohne Fachbegriffe oder passende Umschreibungen im Text",
      "C": "Möglichst viele Fremdwörter, auch wenn sie nicht zum Thema passen",
      "D": "Ein differenzierter Ausdruck mit passenden Fachbegriffen und Umschreibungen"
    },
    "answer": "D",
    "explanation": "C1 verlangt ein breites, treffendes Vokabular, nicht bloße Fremdwortmenge.",
    "id": 543
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Aussage über das Tempo bei der Präsentation stimmt?",
    "options": {
      "A": "Man sollte während des ganzen Vortrags eher flüstern, um ruhig zu wirken.",
      "B": "Ein ruhiges, gleichmäßiges Tempo erhöht die Verständlichkeit.",
      "C": "Je schneller man spricht, desto höher fällt die Bewertung aus.",
      "D": "Das Tempo ist für die Bewertung der Aussprache ohne Bedeutung."
    },
    "answer": "B",
    "explanation": "Verständlichkeit hängt vom Sprechtempo ab; Hektik verschlechtert die Aussprache.",
    "id": 544
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Formulierung kritisiert höflich eine Position?",
    "options": {
      "A": "Das ist doch Unsinn, und das wissen Sie ganz genau, das sehen Sie doch selbst auch.",
      "B": "Ich teile diese Auffassung nur bedingt, da wichtige Aspekte unberücksichtigt bleiben.",
      "C": "Dazu möchte ich nichts sagen, da ich Ihre Position nicht beurteilen kann.",
      "D": "Das sehen Sie falsch, und ich muss Sie darauf hinweisen, dass Sie sich irren."
    },
    "answer": "B",
    "explanation": "Höfliche Kritik begründet die Einschränkung sachlich.",
    "id": 545
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Mit welchem Wort leiten Sie einen Zusatzgedanken ein?",
    "options": {
      "A": "vorausgesetzt",
      "B": "stattdessen",
      "C": "darüber hinaus",
      "D": "andernfalls"
    },
    "answer": "C",
    "explanation": "„Darüber hinaus“ ergänzt; die anderen Ausdrücke drücken Alternative oder Bedingung aus.",
    "id": 546
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Formulierung ist für den Schluss einer Präsentation ungeeignet?",
    "options": {
      "A": "So, das war es, ich hoffe, ich habe nichts Wichtiges vergessen, ach so, doch.",
      "B": "Vielen Dank für Ihre Aufmerksamkeit, ich freue mich auf Ihre Rückmeldungen dazu.",
      "C": "Abschließend möchte ich betonen, dass Handeln jetzt nötig ist.",
      "D": "Gern beantworte ich jetzt Ihre Fragen zu meiner Präsentation."
    },
    "answer": "A",
    "explanation": "Unsichere, fragmentarische Schlusssätze wirken unprofessionell.",
    "id": 547
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Wie gehen Sie mit einer komplizierten Zahl, etwa 3 218 450, in der Präsentation um?",
    "options": {
      "A": "Sie lassen die Zahl weg und sagen nichts.",
      "B": "Sie runden: „knapp 3,2 Millionen“.",
      "C": "Sie lesen jede Ziffer einzeln und langsam vor.",
      "D": "Sie sagen „ungefähr 3 Billionen“."
    },
    "answer": "B",
    "explanation": "Gerundete Angaben sind hörbar leichter zu erfassen.",
    "id": 548
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Funktion hat ein Zwischenfazit?",
    "options": {
      "A": "Es ersetzt das Schlusswort am Ende der gesamten Präsentation.",
      "B": "Es dient der Entspannung des Publikums und der Prüfer zwischendurch.",
      "C": "Es bündelt einen Abschnitt und erleichtert das Verständnis.",
      "D": "Es zeigt dem Publikum, dass der Vortrag nun zu Ende gegangen ist."
    },
    "answer": "C",
    "explanation": "Zwischenfazits geben Orientierung und stützen die Struktur.",
    "id": 549
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welches Verb passt: „einen Standpunkt ___“?",
    "options": {
      "A": "vertreten",
      "B": "vorspielen",
      "C": "abwiegeln",
      "D": "mitnehmen"
    },
    "answer": "A",
    "explanation": "Man vertritt einen Standpunkt (Kollokation).",
    "id": 550
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Sie möchten einen Fachbegriff erklären. Welche Wendung passt?",
    "options": {
      "A": "Nachhaltigkeit ist ein Wort aus dem Wörterbuch, das viele Menschen heute oft benutzen.",
      "B": "Unter Nachhaltigkeit versteht man ein Handeln, das kurzfristige Gewinne für heutige Generationen sichert.",
      "C": "Nachhaltigkeit bedeutet, dass man möglichst viele Ressourcen jetzt nutzt, um Wachstum zu erzeugen.",
      "D": "Unter Nachhaltigkeit versteht man ein Handeln, das Ressourcen für künftige Generationen schont."
    },
    "answer": "D",
    "explanation": "„Unter … versteht man“ ist die typische Definitionsformel.",
    "id": 551
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Aussage über die Betonung ist richtig?",
    "options": {
      "A": "Je leiser man spricht, desto besser wirkt die Betonung auf die Prüfer.",
      "B": "Betonung gilt als Übertreibung und wird in Prüfungen negativ bewertet.",
      "C": "Wichtige Wörter hebt man durch Betonung und kurze Pausen hervor.",
      "D": "Man sollte alle Wörter gleich stark betonen, damit nichts untergeht."
    },
    "answer": "C",
    "explanation": "Gezielte Betonung unterstützt Aussage und Aussprachebewertung.",
    "id": 552
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Formulierung stellt einen Zusammenhang her?",
    "options": {
      "A": "Dies steht im Gegensatz zu dem, was zum demografischen Wandel gesagt wurde.",
      "B": "Dies bedeutet das Gegenteil von dem, was vorher gesagt wurde.",
      "C": "Dies lässt sich unabhängig vom demografischen Wandel betrachten.",
      "D": "Dies steht in engem Zusammenhang mit dem demografischen Wandel."
    },
    "answer": "D",
    "explanation": "„In engem Zusammenhang“ stellt eine Beziehung zwischen Themen her.",
    "id": 553
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Ausdrucksweise passt zum Register einer C1-Präsentation?",
    "options": {
      "A": "Es waren so ein paar mehr, oder so, ich hab das nicht genau gezählt, glaube ich.",
      "B": "Da sind echt mega viele mehr gekommen als letztes Jahr, krass.",
      "C": "Die Zahl der Teilnehmenden hat sich innerhalb eines Jahres verdoppelt.",
      "D": "Voll die Menge Leute halt, kann man schwer zählen, so viele."
    },
    "answer": "C",
    "explanation": "Neutral-gehobener Stil mit präziser Angabe passt besser als Jugendsprache.",
    "id": 554
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Wie reagieren Sie, wenn ein Prüfer Ihre Präsentation unterbricht, um nachzufragen?",
    "options": {
      "A": "Sie ignorieren die Frage und sprechen mit dem vorbereiteten Text weiter.",
      "B": "Sie beenden die Präsentation an dieser Stelle und entschuldigen sich kurz.",
      "C": "Sie antworten ausführlich und lassen den vorbereiteten Text danach weg.",
      "D": "Sie gehen kurz auf die Frage ein und knüpfen dann an Ihren Gedankengang an."
    },
    "answer": "D",
    "explanation": "Flexible Interaktion zeigt Souveränität.",
    "id": 555
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Wendung leitet eine Gegenposition ein?",
    "options": {
      "A": "Kritiker wenden jedoch ein, dass die Kosten zu hoch seien.",
      "B": "Befürworter erklären deshalb, dass die Kosten vertretbar seien.",
      "C": "Kritiker werden von der Presse oft zitiert, obwohl ihre Zahl gering ist.",
      "D": "Kritiker gibt es zu diesem Thema nicht, weil alle zustimmen."
    },
    "answer": "A",
    "explanation": "„Wenden ein“ im Konjunktiv I gibt die Gegenposition indirekt wieder.",
    "id": 556
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Strategie ist bei einer Gedächtnislücke sinnvoll?",
    "options": {
      "A": "Die Prüfer bitten, den vorbereiteten Text noch einmal Satz für Satz vorzulesen",
      "B": "Auf Ihre Stichpunkte blicken und mit dem nächsten Punkt fortfahren",
      "C": "Mit dem Vortrag von vorn beginnen und den Anfang wiederholen",
      "D": "Den Raum kurz verlassen und nach einer Pause wiederkommen"
    },
    "answer": "B",
    "explanation": "Stichwortzettel überbrücken Lücken; Neuanfang kostet Zeit.",
    "id": 557
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Formulierung weist auf die Relevanz eines Themas hin?",
    "options": {
      "A": "Das Thema ist für Fachleute interessant, spielt im Alltag aber keine Rolle.",
      "B": "Das Thema war früher bedeutsam, hat inzwischen aber an Aktualität verloren.",
      "C": "Das Thema ist komplex und lässt sich schwer in kurzer Zeit erklären.",
      "D": "Das Thema gewinnt angesichts des Fachkräftemangels zunehmend an Bedeutung."
    },
    "answer": "D",
    "explanation": "„Gewinnt an Bedeutung“ begründet die Aktualität des Themas.",
    "id": 558
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Frage am Ende der Präsentation ist eine gelungene Überleitung zum Gespräch?",
    "options": {
      "A": "Das war es von mir, vielen Dank, eine Diskussion ist in der Prüfung nicht vorgesehen.",
      "B": "Fragen zu meiner Präsentation beantworte ich nicht, dafür fehlt mir die Zeit.",
      "C": "Wie sehen Sie das, möchten Sie etwas ergänzen oder anders bewerten?",
      "D": "Ich hoffe, ich habe Sie nicht gelangweilt und bitte um Entschuldigung für die Länge."
    },
    "answer": "C",
    "explanation": "Eine offene Rückfrage lädt zum Gespräch ein.",
    "id": 559
  },
  {
    "domain": "sprechen_praesentation",
    "question": "Welche Wendung verwenden Sie, um einen Gedanken zu verdeutlichen?",
    "options": {
      "A": "Als Gegenbeispiel möchte ich anführen, dass die Maßnahme kleine Betriebe benachteiligt.",
      "B": "Zum Schluss sei gesagt, dass die Maßnahme kleine Betriebe betrifft und viele Fragen offen lässt.",
      "C": "Zusammenfassend lässt sich sagen, dass die Maßnahme kleine Betriebe betrifft.",
      "D": "Anders ausgedrückt: Die Maßnahme entlastet vor allem kleine Betriebe."
    },
    "answer": "D",
    "explanation": "„Anders ausgedrückt“ leitet eine präzisierende Umformulierung ein.",
    "id": 560
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Ihr Gesprächspartner sagt: „Ich finde, Schüler sollten Handys im Unterricht ganz verbieten dürfen.“ Sie stimmen teilweise zu. Welche Reaktion passt im Register C1 am besten?",
    "options": {
      "A": "Nein, das sehe ich ganz anders, denn Sie wissen offenbar nichts über den Alltag an modernen Schulen und über die Arbeit der Lehrkräfte.",
      "B": "Da liegen Sie richtig, und ich habe dem nichts hinzuzufügen, weder für den Unterricht noch für die Pausen.",
      "C": "Ja, Handys sind ein Thema, über das ich eigentlich keine Meinung habe und auch nicht nachdenken möchte.",
      "D": "Da bin ich bei Ihnen, zumindest was den Unterricht selbst betrifft. Für Pausen würde ich allerdings eine Ausnahme machen."
    },
    "answer": "D",
    "explanation": "Die richtige Reaktion stimmt zu, schränkt aber mit „allerdings“ differenziert ein. Die anderen Reaktionen sind entweder zu pauschal, unhöflich oder zu vage.",
    "id": 561
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welcher Ausdruck ist für eine höfliche, aber deutliche Gegenposition in einer Diskussion am besten geeignet?",
    "options": {
      "A": "Ihr Standpunkt ist falsch, und ich werde ihn nicht länger diskutieren.",
      "B": "Dazu kann ich nichts sagen, weil ich mich damit nicht auskenne.",
      "C": "Ich sehe das ähnlich, möchte aber nichts weiter dazu sagen.",
      "D": "Ich verstehe Ihren Standpunkt, sehe die Sache aber etwas anders."
    },
    "answer": "D",
    "explanation": "Verständnis zu zeigen und dann sachlich zu widersprechen entspricht dem Register der Diskussion. Abwertung oder Beliebigkeit würde dagegen die Bewertung der Interaktion senken.",
    "id": 562
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Sie brauchen kurz Zeit, um über eine schwierige Frage nachzudenken. Welche Formulierung verschafft Ihnen Zeit, ohne unsicher zu wirken?",
    "options": {
      "A": "Das ist eine interessante Frage, über die ich einen Moment nachdenken muss.",
      "B": "Dazu habe ich keine Ahnung, und ich möchte auch nicht länger darüber nachdenken müssen.",
      "C": "Ich beantworte diese Frage lieber nicht, weil sie mir zu schwierig erscheint.",
      "D": "Fragen dieser Art halte ich für überflüssig, deshalb gehe ich darauf nicht ein."
    },
    "answer": "A",
    "explanation": "Eine gestaltete Denkpause bleibt im Gespräch und zeigt Souveränität. Schweigen oder Abwertung der Frage tun das nicht.",
    "id": 563
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Ihr Partner weicht vom Thema ab. Wie bringen Sie das Gespräch höflich zurück?",
    "options": {
      "A": "Würden Sie bitte endlich aufhören, ständig vom eigentlichen Thema abzuweichen und herumzureden?",
      "B": "Das ist ein spannender Nebenaspekt, deshalb bleiben wir jetzt bis zum Ende bei diesem.",
      "C": "Ich finde, dass wir ohnehin das Thema wechseln könnten, denn dieses interessiert mich nicht.",
      "D": "Darf ich noch einmal auf den ursprünglichen Punkt zurückkommen?"
    },
    "answer": "D",
    "explanation": "Die Frage in Form einer Bitte ist höflich und lenkt zurück. Befehlston oder ein Themenwechsel würden den Gesprächsfluss stören.",
    "id": 564
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Formulierung leitet eine Einschränkung Ihres Beitrags ein?",
    "options": {
      "A": "Deshalb halte ich die Kosten für gerechtfertigt und das Projekt für sinnvoll.",
      "B": "Allerdings darf man nicht vergessen, dass die Kosten erheblich sind.",
      "C": "Außerdem möchte ich ergänzen, dass die Kosten ebenfalls erheblich sind und wir sie nennen sollten.",
      "D": "Zunächst möchte ich mit einer ausführlichen Einleitung beginnen, bevor ich zur Sache komme."
    },
    "answer": "B",
    "explanation": "„Allerdings“ markiert einen Einwand gegen das bisher Gesagte. Die anderen Verbindungen fügen hinzu, schließen oder beginnen neu.",
    "id": 565
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Sie möchten die Aussage Ihres Gegenübers noch einmal in eigenen Worten wiedergeben, um Missverständnisse zu vermeiden. Welcher Satz ist geeignet?",
    "options": {
      "A": "Ich gebe jetzt kurz wieder, was ich gesagt habe, damit Sie es richtig verstehen.",
      "B": "Das haben Sie bestimmt anders gemeint, denn so etwas Absurdes würde niemand ernsthaft behaupten.",
      "C": "Sie haben nicht deutlich gesagt, was Sie eigentlich vertreten, deshalb frage ich nicht nach.",
      "D": "Wenn ich Sie richtig verstehe, sind Sie dafür, dass die Regeln gelockert werden."
    },
    "answer": "D",
    "explanation": "„Wenn ich Sie richtig verstehe“ leitet eine Rückversicherung ein. So sichert man Verständnis, ohne den Partner anzugreifen.",
    "id": 566
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Reaktion zeigt am besten aktives Zuhören in einer Diskussion?",
    "options": {
      "A": "Das ist ein wichtiger Gedanke. Könnten Sie das an einem Beispiel erläutern?",
      "B": "Das sehe ich auch so, und ich möchte gleich meinen eigenen Punkt anschließen.",
      "C": "Das wusste ich bereits, deshalb brauchen Sie dazu nichts mehr zu erklären.",
      "D": "Aha, interessant. Dann machen Sie bitte einfach weiter, ich höre hier zu."
    },
    "answer": "A",
    "explanation": "Eine konkrete Nachfrage zeigt Interesse und treibt das Gespräch voran. Knappe oder abweisende Antworten tun das nicht.",
    "id": 567
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Ihr Gesprächspartner sagt: „Atomkraft ist die einzige Lösung.“ Sie widersprechen mit einem Argument. Welcher Beitrag ist am überzeugendsten?",
    "options": {
      "A": "Nein, das ist falsch, weil ich Atomkraft nicht mag und das nicht näher begründen möchte.",
      "B": "Dagegen spricht, dass die Endlagerfrage bis heute ungeklärt ist und Bau und Betrieb sehr kostspielig bleiben.",
      "C": "Ich bin dagegen, und über diese Frage lasse ich mit mir weder jetzt noch in Zukunft diskutieren, das steht fest.",
      "D": "Viele Leute sagen das, also kann es nicht stimmen, und mehr gibt es dazu nicht zu sagen."
    },
    "answer": "B",
    "explanation": "Ein Gegenargument mit zwei konkreten Sachgründen überzeugt. Bloße Abneigung oder Diskussionsverweigerung bringt keine Sachebene.",
    "id": 568
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Wie reagieren Sie angemessen, wenn Ihr Gesprächspartner Sie unterbricht und Sie Ihren Gedanken zu Ende führen möchten?",
    "options": {
      "A": "Erlauben Sie mir bitte, kurz zu Ende zu führen, dann gehe ich gern auf Ihren Einwand ein.",
      "B": "Seien Sie jetzt bitte still und lassen Sie mich endlich in Ruhe aussprechen, was ich sagen will.",
      "C": "Dann sage ich eben nichts mehr und überlasse Ihnen jetzt das Gespräch, wenn Sie wollen.",
      "D": "Ich habe vergessen, was ich sagen wollte, aber das ist auch nicht so wichtig."
    },
    "answer": "A",
    "explanation": "Die höfliche Bitte setzt eine Grenze und bietet zugleich Interaktion an. Grobheit oder Rückzug sind keine guten Strategien.",
    "id": 569
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welcher Ausdruck gehört NICHT in eine höfliche Zustimmung auf C1-Niveau?",
    "options": {
      "A": "Das sehe ich genauso, und die Kosten sinken sogar.",
      "B": "Ich kann Ihnen in diesem Punkt nur beipflichten.",
      "C": "Ich teile Ihre Einschätzung im Wesentlichen.",
      "D": "Gar nicht übel, was du da zusammengestottert hast."
    },
    "answer": "D",
    "explanation": "Der Satz wirkt herablassend und beleidigend. Die übrigen Ausdrücke sind typische höfliche Zustimmungsformeln.",
    "id": 570
  },
  {
    "domain": "sprechen_diskussion",
    "question": "In der Diskussion möchten Sie ein Argument durch ein persönliches Beispiel stützen. Welche Einleitung ist passend?",
    "options": {
      "A": "Zu diesem Beispiel fällt mir leider nichts ein, also lasse ich es lieber ganz.",
      "B": "Das ist so, und zwar deshalb, weil ich es hier ausdrücklich so festlege und bestimme.",
      "C": "Man hat mir einmal erzählt, dass irgendjemand das schon einmal irgendwo gesagt haben soll, glaube ich.",
      "D": "Ich kann das aus eigener Erfahrung bestätigen: Bei meinem letzten Arbeitgeber war das genauso."
    },
    "answer": "D",
    "explanation": "Ein Beispiel aus eigener Erfahrung macht die Aussage konkret und glaubwürdig. Vages Hörensagen oder Autoritätsanspruch tun das nicht.",
    "id": 571
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Sie sind mit der Meinung Ihres Partners nicht einverstanden, möchten aber die Atmosphäre erhalten. Was ist die beste Strategie?",
    "options": {
      "A": "Das Thema einfach wechseln, ohne sich weiter mit der Meinung des Partners zu befassen.",
      "B": "Schweigen und möglichst gar nicht auf das reagieren, was der Partner gesagt hat.",
      "C": "Erst einen Punkt anerkennen, dann Ihre Sicht sachlich begründen.",
      "D": "Den Partner sofort scharf kritisieren, damit er sofort sieht, dass man stärker argumentiert."
    },
    "answer": "C",
    "explanation": "Anerkennen und dann begründen verbindet Interaktion mit Sachlichkeit. Das wird in der Bewertung der Interaktion positiv gewertet.",
    "id": 572
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Ihr Partner äußert eine These, für die Sie keine Belege sehen. Wie fragen Sie höflich nach?",
    "options": {
      "A": "Das haben Sie sich doch ausgedacht, deshalb nehme ich es nicht ernst.",
      "B": "Ich kenne die Studien, und keine bestätigt Ihre Behauptung.",
      "C": "Worauf stützen Sie diese Annahme, wenn ich fragen darf?",
      "D": "Sie reden sehr viel und beweisen am Ende aber nichts."
    },
    "answer": "C",
    "explanation": "Die Frage nach der Grundlage ist höflich und sachlich. Unterstellungen oder pauschale Behauptungen würden den Partner angreifen.",
    "id": 573
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Aussage gehört zu den Redemitteln für eine Zusammenfassung am Ende einer Diskussion?",
    "options": {
      "A": "Das war Unsinn, was wir hier besprochen haben, und ich bereue es, daran teilgenommen zu haben.",
      "B": "Ach, es ist schon recht spät geworden, deshalb muss ich jetzt leider ganz schnell gehen.",
      "C": "Ich habe neue Argumente, die zwar nicht zum Thema passen, aber trotzdem wichtig sind, wie ich finde, und vorstellen möchte.",
      "D": "Fassen wir zusammen: Wir sind uns einig, dass Förderung nötig ist, uneins bleiben wir bei der Finanzierung."
    },
    "answer": "D",
    "explanation": "Eine Zusammenfassung benennt Einigkeit und offene Punkte. Das strukturiert die Diskussion.",
    "id": 574
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Sie wollen den Standpunkt des Partners aufgreifen und ihn weiterführen. Welche Einleitung passt?",
    "options": {
      "A": "Sagen Sie bitte nichts mehr dazu, denn jetzt bin ich dran und rede in Ruhe weiter.",
      "B": "Ich wiederhole noch einmal wörtlich, was ich vorhin schon zweimal gesagt habe.",
      "C": "Das gehört nicht hierher, deshalb erzähle ich jetzt etwas ganz anderes zu meinem Lieblingsthema.",
      "D": "Daran anknüpfend möchte ich ergänzen, dass auch die Umweltfolgen eine Rolle spielen."
    },
    "answer": "D",
    "explanation": "„Daran anknüpfend“ stellt eine Verbindung zum Vorredner her und fügt Neues hinzu. Das fördert die Kohärenz.",
    "id": 575
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Ein Prüfer bittet Sie, auf den Einwand Ihres Partners einzugehen. Welche Reaktion zeigt Interaktionsfähigkeit?",
    "options": {
      "A": "Der Einwand ist berechtigt, deshalb würde ich meinen Vorschlag um eine Übergangsfrist erweitern.",
      "B": "Ich weiß leider nicht, was Sie mit Ihrem Einwand gemeint haben, und kann daher nichts sagen.",
      "C": "Ich habe meine Meinung bereits klar gesagt und bleibe aus Prinzip bei dieser Meinung, Punkt, und damit Schluss.",
      "D": "Der Einwand ist mir gleichgültig, deshalb ändere ich daran auch nichts und sage nichts dazu."
    },
    "answer": "A",
    "explanation": "Das Eingehen auf den Einwand mit einer Anpassung des Vorschlags zeigt echte Interaktion. Beharren ohne Reaktion tut das nicht.",
    "id": 576
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Ihr Partner behauptet: „Niemand liest mehr Bücher.“ Welche Erwiderung ist differenziert?",
    "options": {
      "A": "Bücher sind für die moderne Gesellschaft unwichtig geworden und kaum der Rede wert, finde ich.",
      "B": "Doch, selbstverständlich lesen die Menschen heute mehr Bücher als je zuvor, das zeigen die Zahlen und Statistiken der letzten Jahre.",
      "C": "Ich sage dazu bloß: Das ist falsch, und mehr müssen Sie von mir nicht hören, weil ich recht habe.",
      "D": "Das trifft nicht ganz zu: Zwar sinkt die Zahl der Vielleser, doch Hörbücher und E-Books gleichen einen Teil aus."
    },
    "answer": "D",
    "explanation": "Die differenzierte Erwiderung korrigiert die Übertreibung mit zwei Aspekten. Pauschales Gegenteil überzeugt nicht.",
    "id": 577
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Wendung eignet sich, um eine eigene Position klar einzuleiten?",
    "options": {
      "A": "Die anderen haben schon vieles gesagt, deshalb sage ich lieber nichts mehr dazu.",
      "B": "Meiner Ansicht nach überwiegen die Vorteile, und zwar aus zwei Gründen.",
      "C": "Ich möchte mich zu dieser Frage nicht festlegen, weil es dazu viele Meinungen gibt.",
      "D": "Es ließe sich vielleicht argumentieren, dass manches dafür sprechen könnte, aber sicher bin ich nicht."
    },
    "answer": "B",
    "explanation": "Eine klare Position mit Ankündigung von Gründen wirkt strukturiert. Floskeln oder Verweigerung schwächen den Beitrag.",
    "id": 578
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Sie haben eine Frage Ihres Partners nicht verstanden. Was ist die beste Reaktion?",
    "options": {
      "A": "Entschuldigung, ich habe die Frage nicht ganz erfasst. Könnten Sie sie bitte anders formulieren?",
      "B": "Ich erkläre laut, dass die Frage keinen Sinn ergibt und deshalb nicht zulässig ist, Punkt, und gehe weiter.",
      "C": "Ich schweige so lange, bis die Frage vergessen ist oder jemand anders zu sprechen beginnt.",
      "D": "Ich nicke einfach freundlich und antworte irgendetwas, in der Hoffnung, dass es passt."
    },
    "answer": "A",
    "explanation": "Höfliches Nachfragen ist erlaubt und wirkt kompetent. Raten oder Schweigen gefährdet das Gespräch.",
    "id": 579
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welcher Satz drückt eine Konzession (Zugeständnis) aus?",
    "options": {
      "A": "Falls das Projekt zu teuer wäre, wäre es für uns alle sinnlos und überflüssig.",
      "B": "Zwar ist das Projekt teuer, dennoch halte ich es für sinnvoll.",
      "C": "Nachdem das Projekt teuer geworden war, begann der Bau.",
      "D": "Weil das Projekt teuer ist, halte ich es für sinnvoll."
    },
    "answer": "B",
    "explanation": "„Zwar ... dennoch“ ist die klassische Konzessivstruktur. Die anderen Sätze drücken Grund, Bedingung oder Zeit aus.",
    "id": 580
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Ihr Partner scheint unsicher und schweigt. Wie ermutigen Sie ihn höflich, sich zu äußern?",
    "options": {
      "A": "Mich würde Ihre Sicht dazu interessieren. Was meinen Sie?",
      "B": "Ich rede dann einfach weiter und warte nicht auf Ihre Meinung.",
      "C": "Nun sagen Sie endlich auch etwas, sonst reden wir nicht weiter.",
      "D": "Wenn Sie nichts sagen, hat die ganze Diskussion hier keinen Sinn mehr."
    },
    "answer": "A",
    "explanation": "Eine offene Einladung fördert das Gespräch und beweist Einfühlungsvermögen. Druck oder Rückzug schaden der Interaktion.",
    "id": 581
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welcher Satz ist der passendste Einstieg in einen Gegenvorschlag?",
    "options": {
      "A": "Ein möglicher Kompromiss wäre, die Regel zunächst nur für ein Jahr zu testen.",
      "B": "Ich habe zu diesem Thema keinen Vorschlag und möchte auch keinen entwickeln.",
      "C": "Sie müssen sich meinem Vorschlag unterordnen, und Änderungen sind nicht vorgesehen.",
      "D": "Alles bleibt so, wie es bisher war, und an der Regel wird nichts geändert."
    },
    "answer": "A",
    "explanation": "Der Konjunktiv II „wäre“ formuliert eine vorsichtige Alternative. Die anderen Sätze blockieren das Gespräch.",
    "id": 582
  },
  {
    "domain": "sprechen_diskussion",
    "question": "In der Prüfung sagt Ihr Partner etwas, das Sie für faktisch falsch halten. Wie reagieren Sie am besten?",
    "options": {
      "A": "Sie lügen, und das ist auch für alle Anwesenden offensichtlich, also hören Sie bitte damit auf.",
      "B": "Ich lasse die Zahl stehen, auch wenn sie nach meiner Überzeugung nicht stimmen kann.",
      "C": "Ich unterbreche Sie sofort und korrigiere Ihre Aussage lautstark vor allen Anwesenden.",
      "D": "Soweit ich weiß, liegt die Zahl deutlich niedriger. Vielleicht sollten wir das gemeinsam klären."
    },
    "answer": "D",
    "explanation": "Eine vorsichtige Korrektur mit Vorschlag zur Klärung wahrt Höflichkeit und Sachlichkeit. Direkte Beschuldigung ist nicht angemessen.",
    "id": 583
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Formulierung zeigt Distanzierung von einer Behauptung, ohne sie zu verwerfen?",
    "options": {
      "A": "Dazu gibt es nichts weiter zu sagen, und ich beende diesen Punkt hiermit.",
      "B": "Ich teile Ihre Meinung nicht, und darüber gibt es auch keinen Grund zu reden.",
      "C": "Das ist richtig, und ich habe dazu nichts hinzuzufügen oder einzuschränken, danke.",
      "D": "Das mag sein, aber ich bin nicht sicher, ob sich das so verallgemeinern lässt."
    },
    "answer": "D",
    "explanation": "„Das mag sein, aber“ ist ein typisches Zugeständnis mit Vorbehalt. Der Satz öffnet das Gespräch.",
    "id": 584
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Sie möchten eine neue Idee einbringen, ohne den Gesprächsfluss zu stören. Welche Einleitung ist geeignet?",
    "options": {
      "A": "Dürfte ich einen weiteren Aspekt einbringen, der bisher zu kurz kam?",
      "B": "Jetzt rede ich eine Weile, und Sie hören bitte schweigend zu, ohne mich zu unterbrechen.",
      "C": "Ich hätte zwar eine neue Idee, behalte sie aber lieber für mich.",
      "D": "Egal, was Sie gerade gesagt haben, ich erzähle jetzt von etwas ganz anderem."
    },
    "answer": "A",
    "explanation": "Die höfliche Frage kündigt den neuen Aspekt an und erhält die Höflichkeit. Der Rest wirkt unhöflich oder passiv.",
    "id": 585
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Aussage über eine gelungene Diskussion im Sprechen ist richtig?",
    "options": {
      "A": "Man geht auf Beiträge des Partners ein und führt eigene Argumente mit Begründungen an.",
      "B": "Man stimmt allem zu, was der Partner sagt, um jeden Konflikt zu vermeiden.",
      "C": "Man spricht möglichst lange und ausführlich, ohne dabei auf Äußerungen des Partners zu achten.",
      "D": "Man liest einen vorher sorgfältig geschriebenen Text laut vor, ohne ihn frei zu variieren."
    },
    "answer": "A",
    "explanation": "Interaktion bedeutet Eingehen auf den Partner und eigene begründete Beiträge. Ablesen oder bloßes Zustimmen genügt nicht.",
    "id": 586
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Ihr Partner nennt ein Argument, das Sie überzeugt. Welche Reaktion ist am natürlichsten und stilsicher?",
    "options": {
      "A": "Das mag sein, ich habe dazu aber schon vorhin alles Wichtige gesagt.",
      "B": "Ich gebe nicht nach, selbst wenn Ihr Argument stimmt.",
      "C": "Das Argument leuchtet mir ein, es hat mich zum Umdenken gebracht.",
      "D": "Das ist zwar logisch, aber ich verwerfe es sofort und ohne Prüfung."
    },
    "answer": "C",
    "explanation": "Der Satz zeigt Offenheit und Einsicht ohne Gesichtsverlust. Die anderen Reaktionen wirken starr.",
    "id": 587
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Formulierung leitet ein Beispiel ein?",
    "options": {
      "A": "Nehmen Sie das, was ich sage, bitte nicht so persönlich oder gar beleidigend.",
      "B": "Nehmen Sie bitte zur Kenntnis, dass ich zu diesem Thema nichts weiter sagen werde.",
      "C": "Nehmen wir etwa den Fall einer Kleinstadt ohne Anbindung an den Fernverkehr.",
      "D": "Nehmen wir einmal an, es sei zu spät, dann bräuchten wir nichts mehr zu planen."
    },
    "answer": "C",
    "explanation": "„Nehmen wir etwa den Fall“ ist eine typische Beispielformel. Die anderen Sätze haben andere Funktionen.",
    "id": 588
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Sie vertreten die Gegenseite einer Position, die Ihnen vorgegeben wurde. Was sollten Sie tun?",
    "options": {
      "A": "Sich weigern und die zugewiesene Rolle ablehnen, weil sie der Meinung widerspricht.",
      "B": "Das Gespräch auf ein anderes, vertrauteres Thema umlenken, um sicherer zu wirken.",
      "C": "Die Rolle konsequent einnehmen und sachlich mit Argumenten untermauern.",
      "D": "Auf eigene Argumente verzichten und stattdessen dem Partner wiederholt zustimmen."
    },
    "answer": "C",
    "explanation": "Aufgabenerfüllung heißt, die Rolle einzunehmen. Verweigerung oder Themenwechsel würden die Bewertung senken.",
    "id": 589
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Ihr Partner kommentiert: „Das ist doch Theorie.“ Welche Erwiderung belegt die Praxistauglichkeit?",
    "options": {
      "A": "Theorie und Praxis lassen sich ohnehin nicht vergleichen, daher nenne ich keine Beispiele.",
      "B": "Das Modell wurde bisher nirgends erprobt, weshalb sich eine Aussage zur Praxis nicht treffen lässt.",
      "C": "In der Praxis hat sich das Modell in mehreren Städten bereits bewährt, etwa in Zürich.",
      "D": "Das stimmt, es hat keinen Sinn, so etwas in der Praxis ausprobieren zu wollen."
    },
    "answer": "C",
    "explanation": "Ein konkreter Beleg aus der Praxis entkräftet den Einwand. Der Rest weicht aus.",
    "id": 590
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Sie möchten ein Gegenargument vorwegnehmen. Welche Formulierung ist dafür typisch?",
    "options": {
      "A": "Dagegen wird kaum jemand etwas einwenden, weil die Vorteile ohnehin offensichtlich sind.",
      "B": "Man könnte einwenden, dass die Umsetzung zu teuer sei; dem lässt sich entgegnen, dass langfristig Kosten entfallen.",
      "C": "Dazu werden bestimmt noch Einwände kommen, auf die ich später im Gespräch reagieren werde.",
      "D": "Ein möglicher Einwand wäre, dass die Umsetzung zu teuer ist; darauf gehe ich nicht ein."
    },
    "answer": "B",
    "explanation": "Das Vorwegnehmen eines Einwands samt Entgegnung ist rhetorisch stark. Das Beispiel nutzt Konjunktiv I für fremde Rede.",
    "id": 591
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Wie reagieren Sie, wenn Ihr Partner Ihre Aussage verdreht?",
    "options": {
      "A": "Sie haben meine Aussage absichtlich falsch wiedergegeben, und das ist nicht in Ordnung.",
      "B": "Das habe ich so nicht gesagt. Mein Punkt war vielmehr, dass die Entscheidung vertagt werden sollte.",
      "C": "Ich sage dazu nichts mehr, es ist ohnehin egal, was von meiner Aussage am Ende bleibt.",
      "D": "Doch, genau das habe ich gesagt, und ich nehme davon nichts zurück, auch nicht einen Teil."
    },
    "answer": "B",
    "explanation": "Die Richtigstellung ist ruhig und präzise. Beschimpfung oder Rückzug sind unangemessen.",
    "id": 592
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Sie möchten einen Vorschlag des Partners unterstützen und gleichzeitig ergänzen. Welche Aussage ist stimmig?",
    "options": {
      "A": "Dem würde ich mich nicht anschließen, auch nicht in Teilen oder mit Einschränkungen.",
      "B": "Dem würde ich mich anschließen und gern noch einen Gesichtspunkt hinzufügen.",
      "C": "Ihr Vorschlag ist gut, und darum möchte ich dazu nichts mehr sagen.",
      "D": "Ich schließe mich an, möchte aber ausdrücklich nichts mehr dazu hinzufügen oder ergänzen."
    },
    "answer": "B",
    "explanation": "Zustimmung plus Ergänzung ist ein typisches Interaktionsmuster. Die anderen Reaktionen sind unpassend.",
    "id": 593
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Formulierung drückt Ungewissheit angemessen aus?",
    "options": {
      "A": "Ich nenne Zahlen, die ich ungefähr im Kopf habe, und stelle sie als gesichert dar.",
      "B": "Ich vermeide eine Aussage zu den Zahlen und halte mich stattdessen an allgemeine Dinge.",
      "C": "Ich bin mir nicht ganz sicher, aber ich vermute, dass die Zahlen eher niedriger liegen.",
      "D": "Ich weiß das genau, auch wenn ich dafür keinen Beleg oder keine Quelle vorlegen kann."
    },
    "answer": "C",
    "explanation": "Offene Unsicherheit ist legitim und wirkt redlich. Erfundene Zahlen oder Totalverweigerung nicht.",
    "id": 594
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Bei der Diskussion ist Ihre Zeit fast abgelaufen. Wie schließen Sie Ihren Beitrag elegant?",
    "options": {
      "A": "Mehr fällt mir zu diesem Thema nicht ein, deshalb höre ich lieber gleich auf.",
      "B": "Abschließend möchte ich betonen, dass beide Positionen berechtigte Anliegen haben.",
      "C": "Ich mache jetzt einfach Schluss, weil die Zeit abgelaufen ist, und sage nichts mehr dazu.",
      "D": "Abschließend stelle ich fest, dass meine Position die einzig richtige ist."
    },
    "answer": "B",
    "explanation": "Ein Schlusswort mit „abschließend“ gibt dem Beitrag Rahmen. Ein abrupter Abbruch oder Rechthaberei wirkt schwächer.",
    "id": 595
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Sie vertreten eine Ansicht, die Ihr Partner stark ablehnt. Welcher Redebeitrag wirkt am deeskalierendsten?",
    "options": {
      "A": "Ich kann nachvollziehen, dass das Thema Emotionen weckt. Lassen Sie uns die Fakten Schritt für Schritt prüfen.",
      "B": "Sie haben von dem Thema offenbar keine Ahnung, deshalb sollten wir lieber aufhören, bevor es noch peinlicher wird.",
      "C": "Regen Sie sich bitte nicht so auf, das Thema ist ohnehin nicht so wichtig, wie Sie denken, glauben Sie mir.",
      "D": "Ich beende dieses Gespräch hiermit, denn mit Ihnen ist ein Austausch nicht mehr sinnvoll, tut mir leid."
    },
    "answer": "A",
    "explanation": "Empathie plus sachlicher Vorschlag deeskaliert. Vorwürfe oder Abbruch tun das Gegenteil.",
    "id": 596
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Aussage zeigt die Fähigkeit, Argumente zu gewichten?",
    "options": {
      "A": "Am schwersten wiegt meiner Ansicht nach der ökologische Aspekt, danach folgen die Kosten.",
      "B": "Alle Argumente sind gleichwertig, deshalb muss man sie nicht ordnen.",
      "C": "Ich nenne mehrere Argumente nacheinander, ohne eines davon zu bevorzugen.",
      "D": "Argumente müssen nicht gewichtet werden, solange sie überzeugend klingen."
    },
    "answer": "A",
    "explanation": "Das Gewichten zeigt Reflexion und Struktur. Beliebigkeit tut das nicht.",
    "id": 597
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Der Partner fragt: „Wie stehen Sie zu Studiengebühren?“ Welche Antwort beginnt strukturiert?",
    "options": {
      "A": "Dazu habe ich eine feste Meinung, die ich Ihnen gleich ohne weitere Begründung mitteile.",
      "B": "Ich antworte auf solche Fragen lieber nicht, weil sie politisch sind und leicht Streit erzeugen.",
      "C": "Dazu gibt es zwei Seiten: Einerseits entlasten Gebühren den Staat, andererseits können sie Schwächere abschrecken.",
      "D": "Studiengebühren sind ein viel diskutiertes Thema, zu dem ich noch nicht nachgedacht habe."
    },
    "answer": "C",
    "explanation": "„Einerseits ... andererseits“ liefert ein klares Gerüst. Die übrigen Antworten sind leer oder abweisend.",
    "id": 598
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welcher Satz verbindet das eigene Argument mit dem des Vorredners am besten?",
    "options": {
      "A": "Ihr Punkt ist falsch, meiner dagegen ist richtig, und damit ist die Sache erledigt.",
      "B": "Ihr Punkt ist interessant, ich möchte aber lieber ein ganz anderes Thema ansprechen.",
      "C": "Das gehört meiner Meinung nach nicht zusammen, deshalb trennen wir beide Punkte besser.",
      "D": "Das knüpft an Ihren Punkt an: Wenn Fahrpreise sinken, steigt auch die Nutzung."
    },
    "answer": "D",
    "explanation": "Die Verknüpfung zeigt Kohärenz und Interaktion. Der Rest trennt eher.",
    "id": 599
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welches Verhalten wird in der Paar-Prüfung negativ bewertet?",
    "options": {
      "A": "Auf die Beiträge des Partners einzugehen und sie in die eigene Argumentation einzubauen.",
      "B": "Eigene Meinungen zu begründen und dabei Beispiele aus dem Alltag zu verwenden.",
      "C": "Den Partner ständig zu unterbrechen und nicht zu Wort kommen zu lassen.",
      "D": "Dem Partner ausreichend Raum zu geben und seine Beiträge aufmerksam aufzunehmen."
    },
    "answer": "C",
    "explanation": "Dominantes Unterbrechen beeinträchtigt die Interaktion. Die anderen Verhaltensweisen sind erwünscht.",
    "id": 600
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Mit welcher Formulierung kann man zeigen, dass man eine Diskussion beenden möchte, ohne unhöflich zu sein?",
    "options": {
      "A": "Hiermit erkläre ich die Diskussion für beendet und bitte Sie, nun nichts mehr dazu zu sagen.",
      "B": "Ich glaube, wir drehen uns im Kreis, deshalb sollten Sie Ihre Position endlich aufgeben.",
      "C": "Ich denke, wir haben die wichtigsten Punkte besprochen. Vielleicht können wir hier einen Schlussstrich ziehen.",
      "D": "Ich möchte die Diskussion beenden, weil mir die Zeit für Ihre weiteren Beiträge zu schade ist."
    },
    "answer": "C",
    "explanation": "Eine höfliche Schlussformel mit Rückblick wirkt souverän. Ein Befehl oder eine Beleidigung tut das nicht.",
    "id": 601
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Frage ist eine geeignete Rückfrage, um die Position des Partners zu klären?",
    "options": {
      "A": "Sie wollen also behaupten, die Gebühr sei überflüssig, oder wie soll man das verstehen?",
      "B": "Meinen Sie damit, dass die Gebühr ganz entfallen sollte, oder nur teilweise?",
      "C": "Wie viele Personen sind Ihrer Meinung nach von der Gebühr betroffen, Herr Müller?",
      "D": "Können Sie bitte noch einmal die genaue Höhe der Gebühr nennen, die Sie vorhin erwähnten?"
    },
    "answer": "B",
    "explanation": "Eine präzise Rückfrage klärt, was gemeint ist. Die anderen Fragen sind persönlich oder unpassend.",
    "id": 602
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Aussage drückt eine Prognose mit Vorbehalt aus?",
    "options": {
      "A": "Es ist sicher, dass sich die Lage in den nächsten Jahren verschlechtert, ohne Zweifel.",
      "B": "Es ist anzunehmen, dass sich die Lage in den kommenden Jahren entspannen dürfte.",
      "C": "Die Lage wird sich in den kommenden Jahren entspannen, das lässt sich klar vorhersagen.",
      "D": "Es wäre denkbar gewesen, dass sich die Lage in den vergangenen Jahren entspannt hat."
    },
    "answer": "B",
    "explanation": "„Anzunehmen“ und „dürfte“ markieren eine vorsichtige Einschätzung. Absolute Aussagen sind hier unpassend.",
    "id": 603
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Wie reagieren Sie, wenn Sie einen Fehler im eigenen Beitrag bemerken?",
    "options": {
      "A": "Entschuldigung, ich möchte meinen Beitrag überspringen und gleich zum nächsten Punkt übergehen.",
      "B": "Entschuldigung, ich muss mich korrigieren: Es waren nicht zwanzig, sondern zwölf Prozent.",
      "C": "Ich ändere die Zahl in meinem nächsten Satz, ohne den Fehler ausdrücklich zu erwähnen.",
      "D": "Ich erkläre, dass die falsche Zahl in der Aufgabenstellung so vorgegeben war."
    },
    "answer": "B",
    "explanation": "Eine kurze Selbstkorrektur wirkt souverän. Schweigen oder Schuldzuweisung nicht.",
    "id": 604
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Verbindung eignet sich, um Gegensätze zu verdeutlichen?",
    "options": {
      "A": "Obwohl die einen die Idee begrüßen, stimmen auch andere ihr gern zu.",
      "B": "Deshalb begrüßen die einen die Idee, weil andere sie kategorisch ablehnen.",
      "C": "Während die einen die Idee begrüßen, lehnen andere sie kategorisch ab.",
      "D": "Weil die einen die Idee begrüßen, lehnen andere sie nicht ab."
    },
    "answer": "C",
    "explanation": "„Während“ kann einen Gegensatz ausdrücken. Die anderen Konnektoren passen nicht zu dieser Funktion.",
    "id": 605
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Ihr Partner äußert Zweifel an Ihrer Zahlenangabe. Welche Reaktion ist angemessen?",
    "options": {
      "A": "Ich habe die Zahl bereits genannt, und Wiederholungen bringen die Diskussion nicht weiter.",
      "B": "Ich muss gestehen, dass ich die Zahl bloß geraten habe und keine Quelle kenne.",
      "C": "Das ist eine Frage der Interpretation, und über Interpretationen lässt sich nicht streiten.",
      "D": "Ich kann die Quelle gern nennen: Es handelt sich um die Erhebung des Statistischen Bundesamts."
    },
    "answer": "D",
    "explanation": "Die Nennung der Quelle stärkt die Glaubwürdigkeit. Ausweichen oder Eingeständnis des Ratens schwächt sie.",
    "id": 606
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Sie wollen Ihre Zustimmung abstufen. Welcher Satz drückt eine eingeschränkte Zustimmung aus?",
    "options": {
      "A": "Im Großen und Ganzen stimme ich Ihnen zu, in einem Detail jedoch nicht.",
      "B": "Ich stimme Ihnen nicht zu, weder im Großen noch im Detail.",
      "C": "Ich stimme Ihnen im Prinzip zu, halte aber Ihre Argumente insgesamt für unbrauchbar.",
      "D": "Ich stimme Ihnen zu, ohne Einschränkung und ohne weitere Ergänzung."
    },
    "answer": "A",
    "explanation": "„Im Großen und Ganzen“ plus Einschränkung ist abgestufte Zustimmung. Die anderen sind absolut.",
    "id": 607
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Formulierung drückt eine Gegenfrage aus, die zum Nachdenken anregt?",
    "options": {
      "A": "Wäre es nicht denkbar, dass die Ursache an ganz anderer Stelle liegt?",
      "B": "Würden Sie bitte meine Frage wiederholen, damit ich sie besser verstehen kann?",
      "C": "Es liegt klar an der Ursache, die ich genannt habe, und das sollten Sie akzeptieren.",
      "D": "Ich bleibe bei meiner Meinung, denn andere Ursachen kommen für mich nicht infrage."
    },
    "answer": "A",
    "explanation": "Die Frage im Konjunktiv öffnet eine alternative Sichtweise. Die anderen Sätze schließen das Gespräch.",
    "id": 608
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Vorgehensweise ist bei einer vorgegebenen Diskussionsaufgabe sinnvoll?",
    "options": {
      "A": "Einen Punkt der Aufgabe ansprechen und diesen dafür besonders ausführlich darstellen.",
      "B": "Alle Teile der Aufgabe berücksichtigen, auch wenn nicht alle Punkte gleich lang behandelt werden.",
      "C": "Zuhören und möglichst wenig sagen, damit man in der Prüfung keinen Fehler machen kann, das ist sicherer.",
      "D": "Die Aufgabe knapp zusammenfassen und danach über ein verwandtes Thema sprechen."
    },
    "answer": "B",
    "explanation": "Aufgabenerfüllung verlangt, auf die vorgegebenen Aspekte einzugehen. Themenwechsel würde die Bewertung mindern.",
    "id": 609
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Ein Argument Ihres Partners ist sehr stark. Wie reagieren Sie, ohne Ihre Position aufzugeben?",
    "options": {
      "A": "Das Argument ist stichhaltig, deshalb gebe ich meine Einschätzung auf und schließe mich Ihnen an.",
      "B": "Dieses Argument überzeugt mich nicht, weil es von Ihnen kommt und nicht von einem anerkannten Fachmann.",
      "C": "Das ist stichhaltig. Dennoch bleibe ich bei meiner Einschätzung, weil ein anderer Faktor stärker ins Gewicht fällt.",
      "D": "Ich wiederhole noch einmal meinen ersten Satz, ohne auf das Argument des Partners näher einzugehen."
    },
    "answer": "C",
    "explanation": "Anerkennung plus Begründung der eigenen Position zeigt Souveränität. Ignorieren oder Aufgeben nicht.",
    "id": 610
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Redewendung beschreibt, dass man in der Diskussion zum Kern kommt?",
    "options": {
      "A": "Um es auf den Punkt zu bringen: Die Maßnahme ist sinnvoll, aber zu spät.",
      "B": "Auf der Hand liegt es, die eigene Meinung zunächst für sich zu behalten.",
      "C": "Um die Kurve zu kriegen, wechselt man in der Diskussion am besten das Thema.",
      "D": "Aus dem Rahmen fallen heißt, sich genau an das Thema der Diskussion zu halten."
    },
    "answer": "A",
    "explanation": "„Auf den Punkt bringen“ bedeutet, das Wesentliche zu sagen. Die Alternativen sagen das Gegenteil.",
    "id": 611
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Reaktion auf die Aussage „Das ist doch alles zu teuer“ ist argumentativ am stärksten?",
    "options": {
      "A": "Nein, es ist nicht zu teuer, und damit ist das Argument für mich widerlegt und erledigt.",
      "B": "Kurzfristig mag das stimmen, langfristig sparen die Maßnahmen jedoch Energiekosten in erheblichem Umfang.",
      "C": "Das stimmt so nicht, denn andere Länder geben für Maßnahmen dieser Art deutlich mehr aus.",
      "D": "Teuer ist ein relativer Begriff, deshalb möchte ich dazu an dieser Stelle der Diskussion lieber nichts sagen."
    },
    "answer": "B",
    "explanation": "Der Einwand wird differenziert mit zeitlicher Perspektive entkräftet. Die anderen Antworten bieten keine Begründung.",
    "id": 612
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welche Formulierung ist ein geeigneter Ausdruck der Skepsis gegenüber einer Prognose?",
    "options": {
      "A": "Ich halte diese Vorhersage für zutreffend und bin von ihr überzeugt.",
      "B": "Diese Vorhersage ist zweifellos richtig, das lässt sich heute schon sagen.",
      "C": "Ob sich diese Vorhersage bewahrheitet, halte ich für fraglich.",
      "D": "Mich interessiert, wann sich diese Vorhersage bewahrheiten wird."
    },
    "answer": "C",
    "explanation": "„Halte ich für fraglich“ drückt Skepsis aus. Die anderen Sätze machen keine Wertung.",
    "id": 613
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Sie bemerken, dass Ihr Gesprächspartner ein Argument wiederholt. Wie weisen Sie höflich darauf hin?",
    "options": {
      "A": "Das haben Sie bereits gesagt, und ich bitte Sie, es in dieser Diskussion nicht erneut zu erwähnen.",
      "B": "Diesen Punkt hatten wir bereits kurz angesprochen. Vielleicht können wir uns nun einem weiteren Aspekt zuwenden.",
      "C": "Das wiederholte Argument ist leider nicht stichhaltig, daher gehen wir darauf nicht weiter ein.",
      "D": "Vielleicht fassen Sie Ihr Argument bitte noch einmal zusammen, damit wir es besser verstehen."
    },
    "answer": "B",
    "explanation": "Der Hinweis wird höflich formuliert und bietet eine Weiterführung an. Vorwürfe oder Spott sind unpassend.",
    "id": 614
  },
  {
    "domain": "sprechen_diskussion",
    "question": "Welcher Beitrag verknüpft zwei Gedanken mit einer Folgerung?",
    "options": {
      "A": "Die Mieten steigen, und Familien suchen Wohnungen, und beide Themen sind für die Stadt wichtig.",
      "B": "Ich habe vor zwei Jahren eine Wohnung gemietet, und seitdem hat sich bei mir nichts mehr geändert, auch nicht die Miete.",
      "C": "Wenn die Mieten weiter steigen, ist zu befürchten, dass sich Familien die Innenstadt nicht mehr leisten können.",
      "D": "Die Innenstadt wird saniert, und im Frühling beginnen dort die Bauarbeiten für ein neues Kino."
    },
    "answer": "C",
    "explanation": "Der Konditionalsatz mit Folgerung verbindet Ursache und Wirkung. Die anderen Aussagen verknüpfen nichts.",
    "id": 615
  },
  {
    "question": "Der Moderator sagte: „Die Verhandlungen sind gescheitert.“ Wie lautet die indirekte Rede im Konjunktiv I?",
    "options": {
      "A": "Der Moderator sagte, die Verhandlungen wären gescheitert worden.",
      "B": "Der Moderator sagte, die Verhandlungen sind gescheitert gewesen.",
      "C": "Der Moderator sagte, die Verhandlungen seien gescheitert.",
      "D": "Der Moderator sagte, die Verhandlungen würden gescheitert sein."
    },
    "answer": "C",
    "explanation": "Aus „sind gescheitert“ wird im Konjunktiv I Gegenwart/Perfekt „seien gescheitert“. Die anderen Formen bilden ein unpassendes Passiv, einen Indikativ oder eine unübliche würde-Form.",
    "domain": "grammatik_konjunktiv",
    "id": 616
  },
  {
    "question": "Welche Form ist der Konjunktiv I von „haben“ in der 3. Person Plural? „Die Zeugen erklärten, sie ... nichts gesehen.“",
    "options": {
      "A": "haben",
      "B": "hatten",
      "C": "habten",
      "D": "hätten"
    },
    "answer": "D",
    "explanation": "Der Konjunktiv I „haben“ ist mit dem Indikativ identisch und wäre nicht erkennbar; deshalb weicht man auf den Konjunktiv II „hätten“ aus. „Hatten“ ist Indikativ Präteritum.",
    "domain": "grammatik_konjunktiv",
    "id": 617
  },
  {
    "question": "Welcher Satz ist ein irrealer Konditionalsatz der Vergangenheit?",
    "options": {
      "A": "Wenn ich den Termin kenne, komme ich gern vorbei.",
      "B": "Wenn ich den Termin gekannt hätte, wäre ich gekommen.",
      "C": "Wenn ich den Termin kannte, kam ich meist pünktlich.",
      "D": "Wenn ich den Termin kennen würde, käme ich noch vorbei."
    },
    "answer": "B",
    "explanation": "Der irreale Bedingungssatz der Vergangenheit steht im Konjunktiv II Plusquamperfekt: hätte gekannt, wäre gekommen. Die anderen Sätze beschreiben Realis oder Gegenwart.",
    "domain": "grammatik_konjunktiv",
    "id": 618
  },
  {
    "question": "Welche Form passt? „Wenn ich mehr Zeit ..., würde ich ein Instrument lernen.“",
    "options": {
      "A": "habe",
      "B": "hatte",
      "C": "hätte",
      "D": "haben würden"
    },
    "answer": "C",
    "explanation": "Im Konditionalsatz der Gegenwart steht der Konjunktiv II „hätte“. „Habe“ ist Indikativ Präsens, „hatte“ ist Indikativ Präteritum, und „haben würden“ passt nicht zum Subjekt „ich“.",
    "domain": "grammatik_konjunktiv",
    "id": 619
  },
  {
    "question": "Welcher Satz drückt eine höfliche Bitte aus?",
    "options": {
      "A": "Können Sie mir bitte den Bericht zuzusenden.",
      "B": "Sie senden mir bitte den Bericht, ja bitte.",
      "C": "Ob Sie mir den Bericht zusenden, kann ich nicht sagen.",
      "D": "Könnten Sie mir bitte den Bericht zusenden?"
    },
    "answer": "D",
    "explanation": "Der Konjunktiv II „Könnten“ mildert die Bitte. Die anderen Sätze sind ungrammatisch oder verändern den Sinn.",
    "domain": "grammatik_konjunktiv",
    "id": 620
  },
  {
    "question": "Der Kunde sagte: „Ich habe die Ware nicht erhalten.“ Welche indirekte Rede ist korrekt?",
    "options": {
      "A": "Der Kunde sagte, er habe die Ware nicht erhalten.",
      "B": "Der Kunde sagte, er sei die Ware nicht erhalten worden.",
      "C": "Der Kunde sagte, er habe die Ware nicht zu erhalten.",
      "D": "Der Kunde sagte, er werde die Ware nicht erhalten haben."
    },
    "answer": "A",
    "explanation": "Für die Vergangenheit wird Konjunktiv I von „haben“ plus Partizip gebildet: „er habe erhalten“. Die anderen Formen sind grammatisch falsch.",
    "domain": "grammatik_konjunktiv",
    "id": 621
  },
  {
    "question": "Welche Wendung drückt einen irrealen Vergleich aus?",
    "options": {
      "A": "Er tut so, weil er alles weiß.",
      "B": "Er tut so, obwohl er alles weiß.",
      "C": "Er tut so, als ob er alles wüsste.",
      "D": "Er tut so, damit er alles weiß."
    },
    "answer": "C",
    "explanation": "„Als ob“ leitet einen irrealen Vergleich ein und verlangt den Konjunktiv II. Die übrigen Konjunktionen sind real.",
    "domain": "grammatik_konjunktiv",
    "id": 622
  },
  {
    "question": "Welche Form ersetzt „gingen“ sinnvoll als Konjunktiv II im Satz „Wenn alle ... , wäre es still“?",
    "options": {
      "A": "gehen",
      "B": "gingen",
      "C": "gegangen",
      "D": "gehen würde"
    },
    "answer": "B",
    "explanation": "„Gingen“ ist Konjunktiv II von „gehen“ (identisch mit dem Präteritum). „Gehen würde“ passt nicht zum Subjekt „alle“, „gehen“ ist Indikativ und „gegangen“ ein Partizip.",
    "domain": "grammatik_konjunktiv",
    "id": 623
  },
  {
    "question": "In welchem Satz ist der Konjunktiv II fehlerhaft gebildet?",
    "options": {
      "A": "Wenn ich Zeit hätte, würde ich dir helfen.",
      "B": "Wenn ich Zeit hätte, ich würde dir helfen.",
      "C": "Hätte ich Zeit, würde ich dir helfen.",
      "D": "Ich würde dir helfen, wenn ich Zeit hätte."
    },
    "answer": "B",
    "explanation": "Im Hauptsatz nach einem vorangestellten Nebensatz muss das Verb direkt folgen: „..., würde ich dir helfen“. Die Fassung „Wenn ich Zeit hätte, ich würde dir helfen“ stellt das Verb falsch, die anderen Sätze sind korrekt.",
    "domain": "grammatik_konjunktiv",
    "id": 624
  },
  {
    "question": "Welcher Satz steht im Konjunktiv II der Gegenwart?",
    "options": {
      "A": "Er würde gern mehr reisen.",
      "B": "Er ist gern gereist.",
      "C": "Er reiste gern mehr.",
      "D": "Er hat gern mehr reisen gewollt."
    },
    "answer": "A",
    "explanation": "„Würde reisen“ ist der Konjunktiv II der Gegenwart. Die anderen Sätze stehen im Indikativ.",
    "domain": "grammatik_konjunktiv",
    "id": 625
  },
  {
    "question": "Wie wird der Wunsch „Ich wäre gern gesund“ in der Vergangenheit ausgedrückt?",
    "options": {
      "A": "Wäre ich doch gesund geworden!",
      "B": "Wenn ich doch gesund sei!",
      "C": "Wäre ich doch gesund gewesen!",
      "D": "Wäre ich doch bald gesund!"
    },
    "answer": "C",
    "explanation": "Der irreale Wunsch der Vergangenheit wird mit dem Konjunktiv II Plusquamperfekt von „sein“ gebildet: wäre gesund gewesen.",
    "domain": "grammatik_konjunktiv",
    "id": 626
  },
  {
    "question": "Welche Form ist der Konjunktiv I von „sein“ in der 3. Person Singular?",
    "options": {
      "A": "sei",
      "B": "wäre",
      "C": "ist",
      "D": "war"
    },
    "answer": "A",
    "explanation": "„Er sei“ ist der Konjunktiv I. „Wäre“ ist Konjunktiv II, „ist“ ist Indikativ Präsens, „war“ Indikativ Präteritum.",
    "domain": "grammatik_konjunktiv",
    "id": 627
  },
  {
    "question": "Welche Ersatzform wird benutzt, wenn der Konjunktiv I mit dem Indikativ identisch ist? Der Sprecher sagte: „Wir kommen morgen.“",
    "options": {
      "A": "Der Sprecher sagte, sie kämen morgen.",
      "B": "Der Sprecher sagte, sie kommen morgen.",
      "C": "Der Sprecher sagte, sie kamen morgen.",
      "D": "Der Sprecher sagte, sie seien morgen gekommen."
    },
    "answer": "A",
    "explanation": "„Kommen“ im Konjunktiv I wäre mit dem Indikativ identisch; man weicht auf Konjunktiv II „kämen“ aus. Die anderen Formen sind Indikativ oder falsch.",
    "domain": "grammatik_konjunktiv",
    "id": 628
  },
  {
    "question": "Welcher Satz enthält eine korrekte Vermutung in der Vergangenheit mit Konjunktiv II?",
    "options": {
      "A": "Er hatte den Zug verpassen können.",
      "B": "Er hätte den Zug verpassen können.",
      "C": "Er hat den Zug verpassen können.",
      "D": "Er wäre den Zug verpassen können."
    },
    "answer": "B",
    "explanation": "„Hätte verpassen können“ ist Konjunktiv II der Vergangenheit mit Modalverb (Ersatzinfinitiv). Die anderen Formen sind ungrammatisch.",
    "domain": "grammatik_konjunktiv",
    "id": 629
  },
  {
    "question": "Welche Aussage über „würde + Infinitiv“ stimmt?",
    "options": {
      "A": "Sie wird zur Wiedergabe fremder Aussagen in der indirekten Rede verwendet.",
      "B": "Sie ist in der Schriftsprache falsch und wird in Texten von Lehrern korrigiert.",
      "C": "Sie bezeichnet eine abgeschlossene Handlung in der Vergangenheit, nicht den Wunsch oder die Bitte.",
      "D": "Die Konstruktion ersetzt oft starke Konjunktiv-II-Formen, die selten oder unklar sind."
    },
    "answer": "D",
    "explanation": "Die würde-Form ist eine übliche Ersatzform, besonders bei schwachen Verben. Sie ist weder auf indirekte Rede beschränkt noch generell falsch.",
    "domain": "grammatik_konjunktiv",
    "id": 630
  },
  {
    "question": "Wie lautet der Konjunktiv II von „werfen“ (er)?",
    "options": {
      "A": "werfe",
      "B": "würfe",
      "C": "warf",
      "D": "würfen"
    },
    "answer": "B",
    "explanation": "Starke Verben bilden den Konjunktiv II mit Umlaut vom Präteritumstamm: warf, würfe. „Werfe“ wäre der Konjunktiv I.",
    "domain": "grammatik_konjunktiv",
    "id": 631
  },
  {
    "question": "Welcher Satz drückt einen Ratschlag im Konjunktiv II aus?",
    "options": {
      "A": "An deiner Stelle würde ich den Vertrag zuerst prüfen lassen.",
      "B": "Ich habe den Vertrag zuerst prüfen lassen müssen, das war nötig.",
      "C": "Du lässt den Vertrag zuerst prüfen, sonst nichts weiter.",
      "D": "Der Vertrag wird geprüft, bevor du unterschreibst."
    },
    "answer": "A",
    "explanation": "„An deiner Stelle würde ich“ ist die typische Konjunktiv-II-Konstruktion für Ratschläge. Die anderen Sätze sind Indikative.",
    "domain": "grammatik_konjunktiv",
    "id": 632
  },
  {
    "question": "Was drückt „Man hätte früher reagieren sollen“ aus?",
    "options": {
      "A": "Eine Anordnung für das künftige Verhalten",
      "B": "Eine Kritik an einer verpassten Möglichkeit",
      "C": "Eine Bitte um Erlaubnis für später",
      "D": "Eine Vermutung über die Gegenwart heute im Gespräch"
    },
    "answer": "B",
    "explanation": "Konjunktiv II Plusquamperfekt mit „sollen“ drückt aus, dass eine Handlung hätte erfolgen müssen, aber nicht erfolgte. Es ist eine Kritik an Vergangenem.",
    "domain": "grammatik_konjunktiv",
    "id": 633
  },
  {
    "question": "Welche Form ist korrekt? „Er behauptet, er ... den Brief nie gesehen.“ (Konjunktiv I)",
    "options": {
      "A": "hat",
      "B": "hätte",
      "C": "habe",
      "D": "haben"
    },
    "answer": "C",
    "explanation": "Die 3. Person Singular Konjunktiv I von „haben“ lautet „habe“. „Hat“ ist Indikativ, „hätte“ Konjunktiv II.",
    "domain": "grammatik_konjunktiv",
    "id": 634
  },
  {
    "question": "Welcher Satz verwendet Konjunktiv I in der Berichterstattung korrekt?",
    "options": {
      "A": "Die Ministerin betonte, die Lage ist stabil.",
      "B": "Die Ministerin betonte, die Lage sei stabil.",
      "C": "Die Ministerin betonte, die Lage stabil sei.",
      "D": "Die Ministerin betonte, dass die Lage sei, stabil."
    },
    "answer": "B",
    "explanation": "„Sei“ ist Konjunktiv I und passt für indirekte Rede. Die anderen Sätze enthalten Fehler in Tempus oder Wortstellung.",
    "domain": "grammatik_konjunktiv",
    "id": 635
  },
  {
    "question": "Welcher Satz drückt einen irrealen Wunsch aus?",
    "options": {
      "A": "Wenn es doch nur nicht so heiß wäre!",
      "B": "Es ist heute sehr heiß.",
      "C": "Bei dieser Hitze trinke ich viel Wasser.",
      "D": "Es wird morgen noch heißer, hat man gesagt."
    },
    "answer": "A",
    "explanation": "„Wenn doch nur … wäre“ ist ein irrealer Wunschsatz im Konjunktiv II. Die anderen Sätze sind Indikative.",
    "domain": "grammatik_konjunktiv",
    "id": 636
  },
  {
    "question": "Welche Form ist falsch? Wenn wir mehr Personal ..., könnten wir die Aufträge schneller erledigen.",
    "options": {
      "A": "hätten",
      "B": "bekämen",
      "C": "haben",
      "D": "einstellen würden"
    },
    "answer": "C",
    "explanation": "„Haben“ wäre Indikativ und passt nicht in den irrealen Bedingungssatz. Die anderen drei Formen drücken die Irrealität aus.",
    "domain": "grammatik_konjunktiv",
    "id": 637
  },
  {
    "question": "Wie lautet die indirekte Rede? „Wir haben alle Daten geprüft“, erklärten die Forscher.",
    "options": {
      "A": "Die Forscher erklärten, sie haben alle Daten geprüft.",
      "B": "Die Forscher erklärten, sie hatten alle Daten geprüft.",
      "C": "Die Forscher erklärten, sie hätten alle Daten geprüft.",
      "D": "Die Forscher erklärten, wir hätten alle Daten geprüft."
    },
    "answer": "C",
    "explanation": "Das Pronomen wechselt auf „sie“, und weil „haben“ im Konjunktiv I dem Indikativ gleicht, steht „hätten“. „Hatten“ ist Präteritum Indikativ, „wir“ bleibt falsch.",
    "domain": "grammatik_konjunktiv",
    "id": 638
  },
  {
    "question": "Welcher Satz drückt aus, dass etwas knapp nicht eingetreten ist?",
    "options": {
      "A": "Der Zug ist wirklich ohne uns abgefahren.",
      "B": "Der Zug fährt in Kürze ohne uns ab.",
      "C": "Der Zug sollte ohne uns pünktlich abfahren.",
      "D": "Beinahe wäre der Zug ohne uns abgefahren."
    },
    "answer": "D",
    "explanation": "„Beinahe wäre … abgefahren“ ist Konjunktiv II und beschreibt eine nicht eingetretene Situation. Die anderen Sätze beschreiben reale Ereignisse.",
    "domain": "grammatik_konjunktiv",
    "id": 639
  },
  {
    "question": "Welche Funktion erfüllt der Konjunktiv II in „Ich hätte gern einen Kaffee“?",
    "options": {
      "A": "Er drückt aus, dass der Kaffee nicht existiert.",
      "B": "Er stellt eine Vermutung über den Kaffee an.",
      "C": "Er berichtet fremde Äußerungen über den Kaffee.",
      "D": "Er macht den Wunsch höflicher."
    },
    "answer": "D",
    "explanation": "Der Konjunktiv II „hätte“ ist hier eine höfliche Form des Wunsches. Es handelt sich nicht um Irrealis oder indirekte Rede.",
    "domain": "grammatik_konjunktiv",
    "id": 640
  },
  {
    "question": "In welchem Satz ist der Konjunktiv der indirekten Rede NICHT nötig?",
    "options": {
      "A": "Er behauptete, er komme morgen.",
      "B": "Er sagt, dass er morgen kommt.",
      "C": "Sie meinte, es sei zu spät.",
      "D": "Der Zeuge gab an, er habe nichts bemerkt."
    },
    "answer": "B",
    "explanation": "In der gesprochenen Sprache steht nach einem Verb der Aussage mit „dass“ häufig der Indikativ. Journalistisch bleibt Konjunktiv I üblich, aber der Indikativ ist nicht falsch.",
    "domain": "grammatik_konjunktiv",
    "id": 641
  },
  {
    "question": "Welche Form ergänzt den Satz richtig? „Wäre er früher aufgestanden, ... er den Bus nicht verpasst.“",
    "options": {
      "A": "wäre",
      "B": "würde",
      "C": "hätte",
      "D": "hat"
    },
    "answer": "C",
    "explanation": "„Verpassen“ bildet das Perfekt mit „haben“; im Konjunktiv II Plusquamperfekt heißt es „hätte verpasst“. „Wäre“ würde ein Verb der Bewegung verlangen.",
    "domain": "grammatik_konjunktiv",
    "id": 642
  },
  {
    "question": "Wie lautet der Konjunktiv II von „können“ in der 1. Person Singular?",
    "options": {
      "A": "kann",
      "B": "könnte",
      "C": "konnte",
      "D": "könne"
    },
    "answer": "B",
    "explanation": "Der Konjunktiv II von „können“ ist „könnte“. „Konnte“ ist Präteritum Indikativ, „könne“ Konjunktiv I.",
    "domain": "grammatik_konjunktiv",
    "id": 643
  },
  {
    "question": "Welcher Satz ist ein Konditionalsatz ohne „wenn“?",
    "options": {
      "A": "Wäre das Wetter besser, gingen wir wandern.",
      "B": "Wenn das Wetter besser wäre, gingen wir wandern.",
      "C": "Falls das Wetter besser wäre, gingen wir wandern.",
      "D": "Sofern das Wetter besser wäre, gingen wir wandern."
    },
    "answer": "A",
    "explanation": "Der Konditionalsatz mit Spitzenstellung des Verbs („Wäre …“) braucht kein „wenn“. Die anderen Sätze haben eine konditionale Konjunktion.",
    "domain": "grammatik_konjunktiv",
    "id": 644
  },
  {
    "question": "Welcher Satz enthält einen Konjunktiv I mit Zukunftsbezug?",
    "options": {
      "A": "Die Firma teilte mit, sie werde den Standort schließen.",
      "B": "Die Firma teilte mit, sie schloss den Standort.",
      "C": "Die Firma teilte mit, sie hatte den Standort geschlossen.",
      "D": "Die Firma teilte mit, sie würde geschlossen werden."
    },
    "answer": "A",
    "explanation": "„Werde schließen“ ist Konjunktiv I Futur. Die anderen Formen stehen in einem anderen Tempus oder sind unüblich.",
    "domain": "grammatik_konjunktiv",
    "id": 645
  },
  {
    "question": "Wie lautet der Konjunktiv II von „ich dürfte“ im Plusquamperfekt?",
    "options": {
      "A": "ich wäre gedurft",
      "B": "ich hatte gedurft",
      "C": "ich hätte gedurft",
      "D": "ich dürfte gehabt"
    },
    "answer": "C",
    "explanation": "„Dürfen“ bildet das Perfekt mit „haben“; Konjunktiv II Plusquamperfekt: „hätte gedurft“. Meist steht allerdings der Ersatzinfinitiv bei Verbgruppen.",
    "domain": "grammatik_konjunktiv",
    "id": 646
  },
  {
    "question": "Welcher Satz drückt eine Möglichkeit aus, die in der Gegenwart unwahrscheinlich ist?",
    "options": {
      "A": "Es konnte sein, dass die Regelung sich ändert.",
      "B": "Es kann sein, dass die Regelung sich änderte.",
      "C": "Es könnte sein, dass die Regelung bald geändert wird.",
      "D": "Es wird sein, dass die Regelung sich ändern konnte."
    },
    "answer": "C",
    "explanation": "„Könnte“ drückt eine vorsichtige Möglichkeit aus. Die anderen Formen sind falsch gebildet.",
    "domain": "grammatik_konjunktiv",
    "id": 647
  },
  {
    "question": "Welcher Satz ist eine korrekte Passivform im Konjunktiv II?",
    "options": {
      "A": "Das Projekt hätte ohne Hilfe nicht abgeschlossen.",
      "B": "Das Projekt ist ohne Hilfe nicht abgeschlossen werden.",
      "C": "Das Projekt würde ohne Hilfe nicht abgeschlossen geworden.",
      "D": "Das Projekt wäre ohne Hilfe nicht abgeschlossen worden."
    },
    "answer": "D",
    "explanation": "Der Konjunktiv II Passiv Vergangenheit lautet: wäre abgeschlossen worden. Die anderen Varianten sind falsch gebildet.",
    "domain": "grammatik_konjunktiv",
    "id": 648
  },
  {
    "question": "Welche Aussage trifft auf „hätte … können“ zu?",
    "options": {
      "A": "Sie bezeichnet eine nicht genutzte Möglichkeit in der Vergangenheit.",
      "B": "Sie bezeichnet eine Pflicht, die in der Zukunft erfüllt werden soll.",
      "C": "Sie bezeichnet eine tatsächlich erfolgte Handlung in der Vergangenheit.",
      "D": "Sie bezeichnet eine Handlung, die gleichzeitig zur Äußerung stattfindet."
    },
    "answer": "A",
    "explanation": "„Hätte können“ beschreibt, was möglich gewesen wäre, aber nicht geschah. Es ist ein irrealer Gebrauch.",
    "domain": "grammatik_konjunktiv",
    "id": 649
  },
  {
    "question": "Wie wird „Er fragte: ‚Kommst du mit?‘“ in die indirekte Rede gesetzt?",
    "options": {
      "A": "Er fragte, ob ich mitkäme.",
      "B": "Er fragte, dass ich mitkäme.",
      "C": "Er fragte, mitkäme ich.",
      "D": "Er fragte, ob ich mitgekommen bin."
    },
    "answer": "A",
    "explanation": "Eine Entscheidungsfrage wird mit „ob“ eingeleitet, das Verb steht am Ende im Konjunktiv. „Dass“ passt nicht zu einer Frage, und die Wortstellung „mitkäme ich“ ist im Nebensatz falsch.",
    "domain": "grammatik_konjunktiv",
    "id": 650
  },
  {
    "question": "Welcher Satz drückt eine Aufforderung in der indirekten Rede aus?",
    "options": {
      "A": "Sie bat ihn, er hat die Unterlagen schicken.",
      "B": "Sie bat ihn, er wird die Unterlagen geschickt.",
      "C": "Sie bat ihn, er möge die Unterlagen schicken.",
      "D": "Sie bat ihn, dass er die Unterlagen schicken."
    },
    "answer": "C",
    "explanation": "„Möge“ (Konjunktiv I von „mögen“) kann Aufforderungen und Wünsche in der indirekten Rede ausdrücken. Die anderen Sätze sind grammatisch falsch.",
    "domain": "grammatik_konjunktiv",
    "id": 651
  },
  {
    "question": "Welche Aussage über Konjunktiv I und II in der indirekten Rede stimmt?",
    "options": {
      "A": "Konjunktiv II ist in der indirekten Rede verboten, weil er irreal wirkt und Zweifel weckt, daher meidet man ihn.",
      "B": "Konjunktiv I wird im gesprochenen Alltag verwendet, in Texten aber nicht.",
      "C": "Konjunktiv II steht in der indirekten Rede bei Aussagen über die Zukunft.",
      "D": "Konjunktiv II ersetzt den Konjunktiv I, wenn dieser nicht vom Indikativ zu unterscheiden ist."
    },
    "answer": "D",
    "explanation": "Die Ersatzregel besagt: Fällt Konjunktiv I mit dem Indikativ zusammen, nimmt man Konjunktiv II. Andere Annahmen entsprechen nicht dem Usus.",
    "domain": "grammatik_konjunktiv",
    "id": 652
  },
  {
    "question": "Welcher Satz enthält einen Irrealis der Gegenwart mit Modalverb?",
    "options": {
      "A": "Wenn ich konnte, kündigte ich sofort.",
      "B": "Wenn ich kann, kündige ich sofort.",
      "C": "Wenn ich gekonnt habe, kündige ich sofort.",
      "D": "Wenn ich könnte, würde ich sofort kündigen."
    },
    "answer": "D",
    "explanation": "„Könnte … würde kündigen“ ist ein Irrealis der Gegenwart. Die anderen Varianten sind Indikative.",
    "domain": "grammatik_konjunktiv",
    "id": 653
  },
  {
    "question": "Welche Form ist der Konjunktiv II von „sollen“ (er)?",
    "options": {
      "A": "solle",
      "B": "sollte",
      "C": "sollen",
      "D": "sollt"
    },
    "answer": "B",
    "explanation": "Der Konjunktiv II von „sollen“ lautet „sollte“; formgleich mit dem Präteritum. „Solle“ ist Konjunktiv I.",
    "domain": "grammatik_konjunktiv",
    "id": 654
  },
  {
    "question": "Welche Vermutung passt? „Er ... den Termin vergessen haben, sonst wäre er hier.“",
    "options": {
      "A": "darf",
      "B": "durfte",
      "C": "dürfte",
      "D": "dürfen"
    },
    "answer": "C",
    "explanation": "„Dürfte“ drückt eine Vermutung aus („wahrscheinlich hat er …“). „Darf“ und „durfte“ drücken Erlaubnis aus.",
    "domain": "grammatik_konjunktiv",
    "id": 655
  },
  {
    "question": "Welcher Satz ist korrekt gebildet?",
    "options": {
      "A": "Hätte ich das gewusst, wäre ich früher gekommen.",
      "B": "Hätte ich das gewusst, hätte ich früher gekommen.",
      "C": "Wäre ich das gewusst, wäre ich früher gekommen.",
      "D": "Hätte ich das wusste, wäre ich früher gekommen."
    },
    "answer": "A",
    "explanation": "„Wissen“ bildet das Perfekt mit „haben“, „kommen“ mit „sein“. Daraus ergibt sich: hätte gewusst, wäre gekommen.",
    "domain": "grammatik_konjunktiv",
    "id": 656
  },
  {
    "question": "Welche indirekte Rede ist korrekt? Sie sagte: „Ich werde nächste Woche anrufen.“",
    "options": {
      "A": "Sie sagte, sie wurde nächste Woche anrufen.",
      "B": "Sie sagte, ich werde nächste Woche anrufen.",
      "C": "Sie sagte, sie würde nächste Woche angerufen.",
      "D": "Sie sagte, sie werde nächste Woche anrufen."
    },
    "answer": "D",
    "explanation": "Das Futur wird mit Konjunktiv I „werde“ wiedergegeben; das Pronomen wechselt auf „sie“. Die anderen Varianten sind falsch gebildet oder nicht verschoben.",
    "domain": "grammatik_konjunktiv",
    "id": 657
  },
  {
    "question": "Warum wird in der Berichterstattung der Konjunktiv I verwendet?",
    "options": {
      "A": "Er zeigt, dass die Aussage durch den Autor garantiert wahr ist.",
      "B": "Er macht deutlich, dass die Aussage von einer anderen Person stammt.",
      "C": "Er zeigt, dass der Autor die Aussage für falsch oder zweifelhaft hält.",
      "D": "Er ersetzt in der Zeitungssprache das Präteritum bei allen Verben."
    },
    "answer": "B",
    "explanation": "Konjunktiv I markiert distanzierte Wiedergabe fremder Aussagen; er sagt weder etwas über Wahrheit noch über Falschheit.",
    "domain": "grammatik_konjunktiv",
    "id": 658
  },
  {
    "question": "Welche Form drückt aus, dass die Bedingung nicht erfüllt ist? „Wenn er pünktlich gewesen ..., hätten wir den Flug erreicht.“",
    "options": {
      "A": "war",
      "B": "hätte",
      "C": "wäre",
      "D": "würde"
    },
    "answer": "C",
    "explanation": "„Sein“ bildet das Plusquamperfekt mit „wäre gewesen“. „War“ ist Indikativ, „hätte“ passt nicht zu „sein“.",
    "domain": "grammatik_konjunktiv",
    "id": 659
  },
  {
    "question": "Welche Verbform passt? „Er tut, als ob er krank ... .“",
    "options": {
      "A": "ist",
      "B": "wäre",
      "C": "sein",
      "D": "war"
    },
    "answer": "B",
    "explanation": "Nach „als ob“ steht der Konjunktiv II: „wäre“. „Ist“ und „war“ sind Indikativ, „sein“ ist der Infinitiv.",
    "domain": "grammatik_konjunktiv",
    "id": 660
  },
  {
    "question": "Welcher Satz drückt eine Empfehlung höflich aus?",
    "options": {
      "A": "Sie müssen sich vorher informieren.",
      "B": "Sie haben sich vorher informiert, oder?",
      "C": "Sie sollten sich vorher informieren.",
      "D": "Informieren Sie sich vorher bitte!"
    },
    "answer": "C",
    "explanation": "„Sollten“ im Konjunktiv II ist die höfliche Form der Empfehlung. Die anderen Sätze sind direkter oder Aussagen.",
    "domain": "grammatik_konjunktiv",
    "id": 661
  },
  {
    "question": "Welche Form ergänzt: „Wenn der Chef nicht so streng ... , wäre die Stimmung besser.“",
    "options": {
      "A": "ist",
      "B": "wäre",
      "C": "würde",
      "D": "hätte"
    },
    "answer": "B",
    "explanation": "„Streng sein“ verlangt im Konjunktiv II „wäre“. „Ist“ ist Indikativ.",
    "domain": "grammatik_konjunktiv",
    "id": 662
  },
  {
    "question": "Wie lautet die indirekte Rede? „Gestern haben wir den Auftrag erhalten“, sagte die Firmenchefin.",
    "options": {
      "A": "Die Firmenchefin sagte, sie haben gestern den Auftrag erhalten.",
      "B": "Die Firmenchefin sagte, wir hätten gestern den Auftrag erhalten.",
      "C": "Die Firmenchefin sagte, sie wären am Vortag den Auftrag erhalten.",
      "D": "Die Firmenchefin sagte, sie hätten am Vortag den Auftrag erhalten."
    },
    "answer": "D",
    "explanation": "Zeitangaben wechseln („gestern“ wird „am Vortag“), das Pronomen wechselt zu „sie“, und der Konjunktiv II „hätten“ ersetzt den formgleichen Konjunktiv I. Die anderen Varianten sind falsch.",
    "domain": "grammatik_konjunktiv",
    "id": 663
  },
  {
    "question": "Welche Aussage über Konjunktiv II der Vergangenheit stimmt?",
    "options": {
      "A": "Er wird mit „hätte“ oder „wäre“ plus Partizip II gebildet.",
      "B": "Er wird mit „würde“ plus Partizip II gebildet.",
      "C": "Er wird mit dem Präteritumstamm und einem Umlaut gebildet.",
      "D": "Er existiert im heutigen Deutsch nicht mehr als eigene Form."
    },
    "answer": "A",
    "explanation": "Konjunktiv II Plusquamperfekt: Hilfsverb im Konjunktiv II plus Partizip II (hätte gesagt, wäre gegangen).",
    "domain": "grammatik_konjunktiv",
    "id": 664
  },
  {
    "question": "Welche Form drückt die Irrealität bei „Ich wünschte, er ... hier.“",
    "options": {
      "A": "ist",
      "B": "sein",
      "C": "war",
      "D": "wäre"
    },
    "answer": "D",
    "explanation": "Nach „wünschen“ steht ein irrealer Wunsch im Konjunktiv II: „wäre“. „Ist“ und „war“ sind Indikativ, „sein“ ist der Infinitiv.",
    "domain": "grammatik_konjunktiv",
    "id": 665
  },
  {
    "question": "In welchem Satz ist „würde“ stilistisch problematisch?",
    "options": {
      "A": "Wenn ich Zeit haben würde, würde ich dich besuchen.",
      "B": "Ich würde dich besuchen, wenn ich Zeit hätte.",
      "C": "Hätte ich mehr Zeit, würde ich dich gern bald besuchen.",
      "D": "Ich besuchte dich sofort, wenn ich Zeit hätte."
    },
    "answer": "A",
    "explanation": "Die doppelte würde-Form im Wenn- und im Hauptsatz gilt als schwerfällig; im Wenn-Satz steht besser „hätte“.",
    "domain": "grammatik_konjunktiv",
    "id": 666
  },
  {
    "question": "Welche Version enthält die korrekte Bildung der indirekten Rede im Perfekt? Der Zeuge sagte: „Ich bin nach Hause gegangen.“",
    "options": {
      "A": "Der Zeuge sagte, er wäre nach Hause gegangen sein.",
      "B": "Der Zeuge sagte, er sei nach Hause geht.",
      "C": "Der Zeuge sagte, er ist nach Hause gegangen sein.",
      "D": "Der Zeuge sagte, er sei nach Hause gegangen."
    },
    "answer": "D",
    "explanation": "Perfekt in der indirekten Rede: Konjunktiv I von „sein“ plus Partizip II. Die anderen Formen sind falsch.",
    "domain": "grammatik_konjunktiv",
    "id": 667
  },
  {
    "question": "Welcher Satz drückt aus, dass ein Ereignis nicht eingetreten ist, aber erwartet wurde?",
    "options": {
      "A": "Das wird bis zum Ende der nächsten Woche erledigt sein.",
      "B": "Das hätte eigentlich schon letzte Woche erledigt sein sollen.",
      "C": "Das ist bereits letzte Woche erledigt worden, ohne Probleme.",
      "D": "Das war letzte Woche gerade erst fertig geworden und abgeschlossen."
    },
    "answer": "B",
    "explanation": "„Hätte … sein sollen“ drückt aus, dass die Erledigung erwartet, aber nicht erfolgt ist. Die anderen Sätze sind Indikative.",
    "domain": "grammatik_konjunktiv",
    "id": 668
  },
  {
    "question": "Welche Form ist korrekt? „Die Mitarbeiter fragten, ob der Plan realistisch ... .“",
    "options": {
      "A": "wurde",
      "B": "wäre sein",
      "C": "werden",
      "D": "sei"
    },
    "answer": "D",
    "explanation": "In der indirekten Frage steht Konjunktiv I („sei“). „Ist“ ist ebenfalls umgangssprachlich möglich, aber nicht formal, „wäre sein“ ist falsch.",
    "domain": "grammatik_konjunktiv",
    "id": 669
  },
  {
    "question": "Welche Konstruktion drückt einen Wunsch in der Gegenwart aus?",
    "options": {
      "A": "Ich wünschte, ich hätte mehr Freizeit.",
      "B": "Ich wünschte, ich hatte mehr Freizeit.",
      "C": "Ich wünsche, ich habe mehr Freizeit.",
      "D": "Ich wünschte, ich habe mehr Freizeit."
    },
    "answer": "A",
    "explanation": "Ein irrealer Wunsch verlangt Konjunktiv II („hätte“). Indikativformen sind hier falsch.",
    "domain": "grammatik_konjunktiv",
    "id": 670
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Formulierung ersetzt den Relativsatz korrekt? «Die Studie, die gestern veröffentlicht wurde, sorgt für Aufsehen.»",
    "options": {
      "A": "Die gestern veröffentlichende Studie sorgt für Aufsehen.",
      "B": "Die veröffentlicht gestern Studie sorgt für Aufsehen.",
      "C": "Die gestern zu veröffentlichende Studie sorgt für Aufsehen.",
      "D": "Die gestern veröffentlichte Studie sorgt für Aufsehen."
    },
    "answer": "D",
    "explanation": "Ein Passivsatz mit abgeschlossener Handlung wird durch das Partizip II als Attribut ersetzt. Das Partizip I wäre aktivisch und gleichzeitig, und zu plus Partizip I drückt eine Notwendigkeit aus.",
    "id": 671
  },
  {
    "domain": "grammatik_partizip",
    "question": "Wie lautet das Partizipialattribut für: «Die Kinder, die im Garten spielen, sind laut.»",
    "options": {
      "A": "Die spielend im Garten Kinder sind laut.",
      "B": "Die im Garten spielenden Kinder sind laut.",
      "C": "Die im Garten zu spielenden Kinder sind laut.",
      "D": "Die im Garten gespielten Kinder sind laut."
    },
    "answer": "B",
    "explanation": "Eine aktive, gleichzeitige Handlung wird mit dem Partizip I plus Adjektivendung wiedergegeben. Das Partizip II würde Vergangenheit oder Passiv anzeigen.",
    "id": 672
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Aussage über das Partizip II als Attribut trifft zu?",
    "options": {
      "A": "Es kann bei Verben der Bewegung gebildet werden, die sein als Hilfsverb haben.",
      "B": "Bei transitiven Verben hat es meist passive Bedeutung und drückt Abgeschlossenheit aus.",
      "C": "Es verlangt die Ergänzung zu vor dem Verb und ändert dabei die Zeitstufe des ganzen Satzes.",
      "D": "Es drückt eine Handlung aus, die gerade andauert und deshalb aktiv zu verstehen ist."
    },
    "answer": "B",
    "explanation": "Das Partizip II transitiver Verben wirkt passivisch und vorzeitig, etwa in «das gelöste Problem». Gleichzeitigkeit gehört zum Partizip I.",
    "id": 673
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Satz enthält ein Gerundiv (zu plus Partizip I) mit der Bedeutung einer Möglichkeit?",
    "options": {
      "A": "Die bewältigende Aufgabe dauert lange.",
      "B": "Die Aufgabe ist an einem Tag nicht zu bewältigen.",
      "C": "Die bewältigte Aufgabe ist an einem Tag erledigt.",
      "D": "Die Aufgabe war schon lange bewältigt."
    },
    "answer": "B",
    "explanation": "«Ist zu bewältigen» entspricht «kann bewältigt werden». Die anderen Sätze bilden Partizip II oder Partizip I ohne zu.",
    "id": 674
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Umformung des Gerundivs ist richtig? «Die zu beachtenden Regeln stehen im Handbuch.»",
    "options": {
      "A": "Die Regeln, die beachtet werden müssen, stehen im Handbuch.",
      "B": "Die Regeln, die beachtet haben, stehen im Handbuch.",
      "C": "Die Regeln, die beachtet wurden, standen damals im Handbuch.",
      "D": "Die Regeln, die beachtend sind, stehen im Handbuch."
    },
    "answer": "A",
    "explanation": "Zu plus Partizip I bedeutet «müssen» oder «können» im Passiv. Die anderen Varianten sind aktiv oder bleiben im Präteritum.",
    "id": 675
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Form ist korrekt? «Das ... Kind sollte ins Bett gehen.»",
    "options": {
      "A": "müde gewordenes",
      "B": "müde wordene",
      "C": "müde gewordene",
      "D": "müdes gewordene"
    },
    "answer": "C",
    "explanation": "Das Partizip II von werden als Vollverb lautet geworden, nicht worden, und es bekommt die Neutrum-Endung -e nach dem bestimmten Artikel.",
    "id": 676
  },
  {
    "domain": "grammatik_partizip",
    "question": "In welchem Satz ist das erweiterte Partizipialattribut grammatisch richtig?",
    "options": {
      "A": "Der lehrende seit Jahren an der Universität Professor geht in Rente.",
      "B": "Der seit Jahren an der Universität lehrende Professor geht in Rente.",
      "C": "Der seit Jahren lehrende an der Universität Professor geht in Rente.",
      "D": "Der Professor seit Jahren an der Universität lehrende geht in Rente."
    },
    "answer": "B",
    "explanation": "Das erweiterte Partizipialattribut steht zwischen Artikel und Nomen, und das Partizip steht unmittelbar vor dem Bezugswort.",
    "id": 677
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Funktion hat das Partizip in «Die geschlossene Tür blieb stumm»?",
    "options": {
      "A": "Es ersetzt als Pronomen das Subjekt des ganzen Satzes.",
      "B": "Es drückt als Verb eine gerade stattfindende Handlung im Präsens aus.",
      "C": "Es beschreibt als Adjektiv einen Zustand nach abgeschlossener Handlung.",
      "D": "Es bildet als Teil des Perfekts mit haben die Vergangenheit des Satzes."
    },
    "answer": "C",
    "explanation": "«Geschlossene» ist hier ein attributives Partizip II mit Zustandsbedeutung. Ein Perfekt würde ein Hilfsverb benötigen.",
    "id": 678
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Version ist korrekt? «Die Firma, die ... Mitarbeiter sucht, wächst.»",
    "options": {
      "A": "neuen",
      "B": "neu",
      "C": "neue",
      "D": "neuer"
    },
    "answer": "C",
    "explanation": "Nach dem Relativpronomen im Plural steht Adjektiv ohne Artikel im Akkusativ Plural, also «neue Mitarbeiter». Eine Variante mit -en wäre falsch.",
    "id": 679
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Satz lässt sich sinnvoll in ein Partizip-I-Attribut umformen?",
    "options": {
      "A": "Der Redner, der den Saal begeisterte, bekam Applaus.",
      "B": "Der Redner, der den Saal begeistern wird, bekam Applaus.",
      "C": "Der Redner, der den Saal begeistert hatte, bekam Applaus.",
      "D": "Der Redner, der begeistert wurde, bekam Applaus."
    },
    "answer": "A",
    "explanation": "Nur ein aktiver Relativsatz mit gleichzeitiger Handlung ergibt «der den Saal begeisternde Redner». Plusquamperfekt oder Zukunft verlangen andere Formen.",
    "id": 680
  },
  {
    "domain": "grammatik_partizip",
    "question": "Wie wird «Die Leute, die auf den Bus warteten» als Partizipialattribut ausgedrückt?",
    "options": {
      "A": "Die auf den Bus wartenden Leute",
      "B": "Die wartenden auf den Bus Leute",
      "C": "Die auf den Bus gewarteten Leute",
      "D": "Die auf den Bus zu wartenden Leute"
    },
    "answer": "A",
    "explanation": "Warten ist intransitiv, und die Handlung ist gleichzeitig und aktiv, daher Partizip I. Ein Partizip II von warten kann hier nicht passivisch gebildet werden.",
    "id": 681
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welches Partizip passt zum Sinn? «Das von der Regierung ... Gesetz tritt im Januar in Kraft.»",
    "options": {
      "A": "verabschiedende",
      "B": "zu verabschiedende",
      "C": "verabschieden",
      "D": "verabschiedete"
    },
    "answer": "D",
    "explanation": "Das Gesetz wurde verabschiedet, die Handlung ist abgeschlossen und passiv, daher Partizip II. Zu verabschiedende würde Zukünftiges bezeichnen.",
    "id": 682
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Aussage über das Partizip I als Attribut ist richtig?",
    "options": {
      "A": "Es hat aktive Bedeutung und drückt Gleichzeitigkeit mit dem Hauptverb aus.",
      "B": "Es steht als Prädikat des Satzes und wird mit sein oder haben gebildet.",
      "C": "Es hat passive Bedeutung und drückt eine Vorzeitigkeit zum Hauptverb des Satzes aus.",
      "D": "Es wird als Attribut nicht dekliniert und behält seine Grundform."
    },
    "answer": "A",
    "explanation": "Das Partizip I wird mit Infinitiv plus -d gebildet, ist aktivisch und gleichzeitig. Es wird wie ein Adjektiv dekliniert.",
    "id": 683
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Satz enthält einen Fehler?",
    "options": {
      "A": "Die gestern abgeschlossene Verhandlung dauerte lange.",
      "B": "Die laufende Verhandlung dauert lange.",
      "C": "Die gestern abgeschlossen Verhandlung dauerte lange.",
      "D": "Die zu führende Verhandlung dauert lange."
    },
    "answer": "C",
    "explanation": "In „die gestern abgeschlossen Verhandlung“ fehlt die Adjektivendung am Partizip. Die anderen Sätze sind korrekt dekliniert.",
    "id": 684
  },
  {
    "domain": "grammatik_partizip",
    "question": "Wie lautet die korrekte Version? «Der von den Kollegen ... Vorschlag wurde angenommen.»",
    "options": {
      "A": "unterstütztes",
      "B": "unterstützte",
      "C": "unterstützende",
      "D": "unterstützten"
    },
    "answer": "B",
    "explanation": "Der Vorschlag wurde unterstützt, also Partizip II. Die Endung -e steht nach dem bestimmten Artikel im Maskulinum Nominativ.",
    "id": 685
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Aussage über die Partizipialkonstruktion trifft zu: «Die ins Wasser gefallene Tasse»?",
    "options": {
      "A": "Die Konstruktion ist falsch, weil das Partizip II intransitiver Verben kein Attribut sein kann, auch bei fallen.",
      "B": "Sie muss mit dem Partizip I «fallende» gebildet werden, um grammatisch richtig zu sein.",
      "C": "Das Partizip II von fallen drückt ein abgeschlossenes Geschehen aus, obwohl fallen intransitiv ist.",
      "D": "Sie ist aktiv und gleichzeitig, weil fallen ein Verb der Bewegung ist und kein Passiv bildet."
    },
    "answer": "C",
    "explanation": "Bei Verben der Zustandsveränderung mit sein ist das Partizip II attributiv möglich und bezeichnet ein abgeschlossenes Geschehen.",
    "id": 686
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Relativsatz entspricht «der sich nähernde Zug»?",
    "options": {
      "A": "der Zug, der genähert werden muss",
      "B": "der Zug, der sich genähert wurde",
      "C": "der Zug, der sich nähert",
      "D": "der Zug, der sich genähert hatte"
    },
    "answer": "C",
    "explanation": "Das Partizip I «nähernde» entspricht einem aktiven Präsens. Passivformen und Plusquamperfekt passen nicht.",
    "id": 687
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Satz verwendet zu plus Partizip I korrekt?",
    "options": {
      "A": "Die zu erwartende Kosten liegen bei 5.000 Euro.",
      "B": "Die zu erwartet Kosten liegen bei 5.000 Euro.",
      "C": "Die erwarteten zu Kosten liegen bei 5.000 Euro.",
      "D": "Die zu erwartenden Kosten liegen bei 5.000 Euro."
    },
    "answer": "D",
    "explanation": "Beim Gerundiv wird das Partizip I dekliniert, und im Plural ohne Artikelwechsel lautet es «die zu erwartenden Kosten».",
    "id": 688
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Umformung ist richtig? «Die Erdbeben, die man kaum vorhersagen kann, …»",
    "options": {
      "A": "Die kaum vorherzusagenden Erdbeben …",
      "B": "Die kaum vorhergesagten zu Erdbeben …",
      "C": "Die vorhersagen kaum Erdbeben …",
      "D": "Die kaum vorhersagenden Erdbeben …"
    },
    "answer": "A",
    "explanation": "«Kann vorhersagen» wird zum Gerundiv mit zu: bei trennbaren Verben steht zu zwischen Präfix und Stamm, also vorherzusagen.",
    "id": 689
  },
  {
    "domain": "grammatik_partizip",
    "question": "Wie wird «mit zu viel Zucker versehene Getränke» grammatisch korrekt eingeordnet?",
    "options": {
      "A": "Als Partizip I mit aktiver Bedeutung und Gleichzeitigkeit",
      "B": "Als Relativsatz im Präteritum mit Hilfsverb haben",
      "C": "Als Gerundiv mit der Bedeutung «können» oder «müssen»",
      "D": "Als erweitertes Partizipialattribut mit Partizip II"
    },
    "answer": "D",
    "explanation": "«Versehen» ist Partizip II, die Erweiterung steht davor. Die Bedeutung ist passiv und abgeschlossen.",
    "id": 690
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Erweiterung ist stilistisch üblich in Fachtexten? «Die ... Materialien werden geprüft.»",
    "options": {
      "A": "die im Labor zu entwickelten",
      "B": "die im Labor entwickelnden",
      "C": "die entwickelnd im Labor",
      "D": "im Labor entwickelten"
    },
    "answer": "D",
    "explanation": "Entwickeln wird passivisch gebraucht, daher Partizip II. Zu plus Partizip II existiert nicht.",
    "id": 691
  },
  {
    "domain": "grammatik_partizip",
    "question": "Wie viele Informationen enthält «der seit 2015 jährlich in Berlin stattfindende Kongress»?",
    "options": {
      "A": "Das Subjekt, weil der Rest als Nebensatz stehen bleiben muss",
      "B": "Zeit, Häufigkeit und Ort der Handlung, vor dem Bezugswort gebündelt",
      "C": "Den Ort der Handlung, weil Zeitangaben im Partizipialattribut nicht stehen dürfen",
      "D": "Keine zusätzliche Information, weil das Partizip hier kein Attribut ist"
    },
    "answer": "B",
    "explanation": "Erweiterte Partizipialattribute bündeln mehrere Angaben vor dem Nomen und sind typisch für Wissenschaftsprosa.",
    "id": 692
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welches Verb bildet das Partizip I korrekt?",
    "options": {
      "A": "überzeugte",
      "B": "überzeugt werdend",
      "C": "übergezeugt",
      "D": "überzeugend"
    },
    "answer": "D",
    "explanation": "Das Partizip I wird aus dem Infinitiv durch Anhängen von -d gebildet: überzeugen, überzeugend.",
    "id": 693
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Version ist zu bevorzugen? «Das Projekt, das bereits seit Monaten läuft, …»",
    "options": {
      "A": "Das bereits seit Monaten laufende Projekt …",
      "B": "Das laufen bereits seit Monaten Projekt …",
      "C": "Das bereits seit Monaten gelaufene Projekt …",
      "D": "Das bereits seit Monaten zu laufende Projekt …"
    },
    "answer": "A",
    "explanation": "Eine noch andauernde Handlung wird mit Partizip I ausgedrückt. Partizip II würde Abschluss bedeuten.",
    "id": 694
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Satz drückt eine Notwendigkeit aus?",
    "options": {
      "A": "Die abschließenden Verträge liegen nach der Sitzung in der Mappe vor.",
      "B": "Die abgeschlossen Verträge liegen bis Freitag dann vor.",
      "C": "Die abgeschlossenen Verträge liegen seit Freitag unterzeichnet vor.",
      "D": "Die abzuschließenden Verträge müssen bis Freitag vorliegen."
    },
    "answer": "D",
    "explanation": "Zu plus Partizip I («abzuschließenden») bedeutet, dass die Verträge noch abgeschlossen werden müssen.",
    "id": 695
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Funktion hat das Partizip in «Er kam lächelnd herein»?",
    "options": {
      "A": "Es bildet das Passiv des Satzes zusammen mit dem Hilfsverb werden.",
      "B": "Es ist ein attributives Partizip II, das ein Nomen näher beschreibt.",
      "C": "Es dient als Adverbial und beschreibt die Art und Weise der Handlung.",
      "D": "Es steht als Subjekt des Satzes und wird dekliniert."
    },
    "answer": "C",
    "explanation": "Hier steht das Partizip I unflektiert als Adverbial, nicht als Attribut.",
    "id": 696
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Satz ist stilistisch am ehesten für einen Fachtext geeignet?",
    "options": {
      "A": "Man hat Daten erhoben und dann wurden sie ausgewertet.",
      "B": "Wir haben die Daten ausgewertet, die wir erhoben haben.",
      "C": "Die Daten, die wir erhoben haben, haben wir ausgewertet.",
      "D": "Die im Rahmen der Studie erhobenen Daten wurden ausgewertet."
    },
    "answer": "D",
    "explanation": "Das erweiterte Partizipialattribut ist kompakt und passt zum Nominalstil wissenschaftlicher Texte.",
    "id": 697
  },
  {
    "domain": "grammatik_partizip",
    "question": "Wie lautet das Partizip II von «mitbringen»?",
    "options": {
      "A": "mitgebracht",
      "B": "mitzugebracht",
      "C": "gemitbracht",
      "D": "mitbringt"
    },
    "answer": "A",
    "explanation": "Bei trennbaren Verben steht -ge- zwischen Präfix und Stamm: mitgebracht.",
    "id": 698
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Erklärung zum Fehler passt: «Der nicht erklärende Sachverhalt blieb offen»?",
    "options": {
      "A": "Hier fehlt die passive Bedeutung, richtig wäre «der nicht erklärte Sachverhalt».",
      "B": "Es fehlt die Endung -en am Partizip, sonst ist der Satz richtig.",
      "C": "Das Partizip muss vor dem Artikel stehen, damit der Satz stimmt.",
      "D": "Es muss ein Komma vor dem Wort Sachverhalt stehen, sonst ist der Satz insgesamt richtig."
    },
    "answer": "A",
    "explanation": "Ein Sachverhalt wird erklärt, er erklärt nicht selbst; deshalb passiert die Handlung passiv, und es braucht das Partizip II.",
    "id": 699
  },
  {
    "domain": "grammatik_partizip",
    "question": "Wie wird «die zu lösende Aufgabe» in einem Satz paraphrasiert?",
    "options": {
      "A": "Die Aufgabe hat gelöst.",
      "B": "Die Aufgabe muss gelöst werden.",
      "C": "Die Aufgabe wurde gelöst haben.",
      "D": "Die Aufgabe löst sich selbst."
    },
    "answer": "B",
    "explanation": "Das Gerundiv ist passivisch mit modalem Sinn, also «muss gelöst werden».",
    "id": 700
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Satz verwendet das Partizip als Adverbial korrekt?",
    "options": {
      "A": "Das Kind lief geweint nach Hause.",
      "B": "Das Kind lief weinend nach Hause.",
      "C": "Das Kind lief zu weinend nach Hause.",
      "D": "Das Kind lief weinende nach Hause."
    },
    "answer": "B",
    "explanation": "Als Adverbial bleibt das Partizip I unflektiert, daher «weinend».",
    "id": 701
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Version enthält ein Partizip, das sich auf das Subjekt bezieht und korrekt steht?",
    "options": {
      "A": "Setzend sich die Mutter auf das Sofa, war sie müde.",
      "B": "Müde vom langen Tag, setzte sich die Mutter aufs Sofa.",
      "C": "Die Mutter müde setzte sich vom langen Tag aufs Sofa hin.",
      "D": "Müde vom langen Tag, klingelte das Telefon im Wohnzimmer."
    },
    "answer": "B",
    "explanation": "Die satzwertige Partizipialkonstruktion bezieht sich auf das Subjekt des Hauptsatzes, hier die Mutter.",
    "id": 702
  },
  {
    "domain": "grammatik_partizip",
    "question": "Was gilt für die Zeitstufe von «ein vor Jahren gegründetes Unternehmen»?",
    "options": {
      "A": "Die Gründung liegt vor dem Zeitpunkt der Aussage.",
      "B": "Die Gründung steht erst in den nächsten Jahren noch bevor.",
      "C": "Die Zeitangabe «vor Jahren» ist in diesem Attribut unzulässig.",
      "D": "Das Unternehmen gründet sich gerade erst in diesem Moment."
    },
    "answer": "A",
    "explanation": "Das Partizip II zeigt Vorzeitigkeit und Abschluss, passend zu «vor Jahren».",
    "id": 703
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Form ist korrekt? «Wegen des ... Lärms blieben wir zu Hause.»",
    "options": {
      "A": "anhaltenden",
      "B": "anhaltendem",
      "C": "anhaltender",
      "D": "anhaltende"
    },
    "answer": "A",
    "explanation": "Nach dem bestimmten Artikel im Genitiv Singular Maskulinum steht -en: des anhaltenden Lärms.",
    "id": 704
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Satz lässt sich nicht sinnvoll mit Partizip II als Attribut umformen?",
    "options": {
      "A": "Die Rechnung, die bezahlt wurde, ist abgelegt.",
      "B": "Die Tür, die geöffnet wurde, quietscht.",
      "C": "Die Besucher, die nach Hause gehen, sind müde.",
      "D": "Der Brief, der geschrieben wurde, liegt da."
    },
    "answer": "C",
    "explanation": "Aktive Vorgänge mit gleichzeitiger Handlung (gehen) werden mit Partizip I wiedergegeben. Die anderen drei sind abgeschlossene Passive.",
    "id": 705
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Aussage über die Wortstellung stimmt?",
    "options": {
      "A": "Das erweiterte Attribut kann keine Präpositionalgruppen oder Zeitangaben enthalten, sondern Adjektive.",
      "B": "Das Partizip steht am Anfang der Erweiterung, direkt hinter dem Artikel und vor allen anderen Teilen.",
      "C": "Das erweiterte Attribut steht zwischen Artikel und Nomen, und das Partizip steht vor dem Bezugswort.",
      "D": "Das erweiterte Attribut steht nach dem Nomen und wird durch Kommas vom Rest des Satzes abgetrennt."
    },
    "answer": "C",
    "explanation": "Die Reihenfolge ist Artikel, Erweiterung, Partizip, Nomen. Der Relativsatz dagegen steht nach dem Nomen.",
    "id": 706
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Form drückt Vorzeitigkeit aus?",
    "options": {
      "A": "die ausgefüllten Formulare",
      "B": "die füllenden aus Formulare",
      "C": "die ausfüllenden Formulare",
      "D": "die auszufüllenden Formulare"
    },
    "answer": "A",
    "explanation": "Das Partizip II zeigt Abschluss. Das Gerundiv bezeichnet eine künftige Aufgabe, das Partizip I Gleichzeitigkeit.",
    "id": 707
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Variante ist grammatisch richtig?",
    "options": {
      "A": "Die ausgezeichnete von dem Autor Biografie",
      "B": "Die von dem Autor ausgezeichnete Biografie",
      "C": "Die von dem Autor Biografie ausgezeichnete",
      "D": "Die von dem Autor ausgezeichnet Biografie"
    },
    "answer": "B",
    "explanation": "Die Endung am Partizip und seine Position unmittelbar vor dem Nomen sind verbindlich.",
    "id": 708
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Bedeutung hat «der noch zu klärende Sachverhalt»?",
    "options": {
      "A": "Er wurde bereits vor langer Zeit geklärt und ist abgeschlossen.",
      "B": "Er klärt sich selbst und braucht keine weitere Handlung.",
      "C": "Er klärt gerade etwas auf und ist daher aktiv beteiligt.",
      "D": "Er muss oder kann noch geklärt werden."
    },
    "answer": "D",
    "explanation": "Das Gerundiv zu plus Partizip I drückt eine noch ausstehende Handlung im Passiv aus.",
    "id": 709
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Satz ist stilistisch überladen und sollte entzerrt werden?",
    "options": {
      "A": "Der Abgeordnete trat zurück, nachdem die Abstimmung zur Reform beendet war und das Ergebnis der Sitzung für alle feststand.",
      "B": "Der die von der Regierung in der letzten Woche zur Abstimmung gestellte Reform ablehnende Abgeordnete trat zurück.",
      "C": "Die von der Regierung abgelehnte Reform wurde später überarbeitet und dem Parlament neu vorgelegt.",
      "D": "Der Abgeordnete, der die Reform der Regierung ablehnte, trat unmittelbar nach der Abstimmung zurück."
    },
    "answer": "B",
    "explanation": "Mehrfach verschachtelte Attribute erschweren das Verstehen; ein Relativsatz ist hier lesbarer.",
    "id": 710
  },
  {
    "domain": "grammatik_partizip",
    "question": "In welchem Satz steht das Partizip richtig?",
    "options": {
      "A": "Der betreffend ihn Bescheid kam gestern an.",
      "B": "Der ihn betreffende Bescheid kam gestern an.",
      "C": "Der betreffen ihn Bescheid kam gestern an.",
      "D": "Der ihn betroffene Bescheid kam gestern an."
    },
    "answer": "B",
    "explanation": "«Betreffen» ist ein aktives Verb, daher Partizip I: der ihn betreffende Bescheid.",
    "id": 711
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Formulierung ist die verbale Entsprechung von «die geplante Erweiterung»?",
    "options": {
      "A": "Die Erweiterung, die zu planen ist (gewesen wäre)",
      "B": "Die Erweiterung, die selbst plant",
      "C": "Die Erweiterung, die geplant ist (wurde)",
      "D": "Die Erweiterung, die planend ist"
    },
    "answer": "C",
    "explanation": "Das Partizip II ersetzt ein Zustands- oder Vorgangspassiv. Aktiv planen kann eine Erweiterung nicht.",
    "id": 712
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Aussage über Verben ohne Passiv ist wichtig?",
    "options": {
      "A": "Bei intransitiven Verben wie wohnen ist nur Partizip I als Attribut sinnvoll.",
      "B": "Partizip II ist bei wohnen die übliche Form als Attribut im Satz, wie bei allen Verben.",
      "C": "Intransitive Verben haben kein Partizip und bilden Relativsätze.",
      "D": "Partizip I ist bei intransitiven Verben im Attribut nicht zulässig."
    },
    "answer": "A",
    "explanation": "«Die dort wohnenden Menschen» ist richtig, «die dort gewohnten Menschen» ergibt keinen Sinn.",
    "id": 713
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Satz drückt die Bedeutung «können» mit einem Gerundiv aus?",
    "options": {
      "A": "Der Fehler wurde leicht behebt.",
      "B": "Der Fehler ist leicht zu beheben.",
      "C": "Der Fehler ist leicht behoben.",
      "D": "Der Fehler behebt sich leicht."
    },
    "answer": "B",
    "explanation": "«Ist leicht zu beheben» steht für «kann leicht behoben werden». «Ist behoben» zeigt nur den Zustand.",
    "id": 714
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Version enthält einen Fehler in der Endung?",
    "options": {
      "A": "ein überzeugendes Argument",
      "B": "überzeugende Argumente",
      "C": "ein überzeugende Argument",
      "D": "das überzeugende Argument"
    },
    "answer": "C",
    "explanation": "Nach dem unbestimmten Artikel im Neutrum Nominativ lautet die Endung -es: ein überzeugendes Argument.",
    "id": 715
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Version ist am besten? «Unternehmen, die nachhaltig wirtschaften, …»",
    "options": {
      "A": "Nachhaltig wirtschaftende Unternehmen …",
      "B": "Nachhaltig zu wirtschaftende Unternehmen …",
      "C": "Nachhaltig gewirtschaftete Unternehmen …",
      "D": "Nachhaltig Unternehmen wirtschaftende …"
    },
    "answer": "A",
    "explanation": "Wirtschaften ist aktiv und gleichzeitig, deshalb Partizip I. Die anderen Varianten ändern die Bedeutung.",
    "id": 716
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche der folgenden Aussagen zur Zeichensetzung ist richtig?",
    "options": {
      "A": "Das Komma steht zwischen Artikel und Partizip und trennt beide ab.",
      "B": "Ein erweitertes Partizipialattribut wird durch zwei Kommas eingeschlossen.",
      "C": "Vor dem Nomen steht ein Semikolon, das die Erweiterung vom Rest des Satzes abgrenzt.",
      "D": "Ein erweitertes Partizipialattribut vor dem Nomen wird nicht durch Komma abgetrennt."
    },
    "answer": "D",
    "explanation": "Es steht kein Komma, weil das Attribut Teil der Nominalgruppe ist.",
    "id": 717
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Satz verwendet das Partizip als Adjektiv mit Steigerung richtig?",
    "options": {
      "A": "Das begeisternder Argument überzeugte alle.",
      "B": "Das mehr begeisternde Argument überzeugte alle.",
      "C": "Das begeisterndste Argument überzeugte alle.",
      "D": "Das begeisterendste Argument überzeugte alle."
    },
    "answer": "C",
    "explanation": "Partizipien können wie Adjektive gesteigert werden: begeisternd, begeisternder, am begeisterndsten, mit korrekter Endung.",
    "id": 718
  },
  {
    "domain": "grammatik_partizip",
    "question": "Wie lautet die korrekte Kurzfassung? «Das Medikament, das gegen Allergien hilft, …»",
    "options": {
      "A": "Das gegen Allergien zu helfende Medikament …",
      "B": "Das helfend gegen Allergien Medikament …",
      "C": "Das gegen Allergien geholfene Medikament …",
      "D": "Das gegen Allergien helfende Medikament …"
    },
    "answer": "D",
    "explanation": "Helfen ist intransitiv und aktiv, die Handlung gleichzeitig, daher Partizip I.",
    "id": 719
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Funktion erfüllt das erweiterte Partizipialattribut im Text?",
    "options": {
      "A": "Es ersetzt das finite Verb des Hauptsatzes und steht am Satzende.",
      "B": "Es leitet einen Nebensatz mit einer Konjunktion wie weil oder obwohl ein.",
      "C": "Es verdichtet Informationen und ersetzt einen Relativsatz.",
      "D": "Es verändert die Wortart des Nomens in ein Verb im Passiv."
    },
    "answer": "C",
    "explanation": "Das erweiterte Partizipialattribut ist eine Verdichtung, die den Text kürzer und formeller macht.",
    "id": 720
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Satz ist korrekt?",
    "options": {
      "A": "Die auf der Konferenz diskutierende Vorschläge wurden angenommen.",
      "B": "Die diskutierten auf der Konferenz Vorschläge wurden angenommen.",
      "C": "Die auf der Konferenz zu diskutierten Vorschläge wurden angenommen.",
      "D": "Die auf der Konferenz diskutierten Vorschläge wurden angenommen."
    },
    "answer": "D",
    "explanation": "Partizip II mit korrekter Endung -en im Plural und direkter Position vor dem Nomen.",
    "id": 721
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Version passt in einen Zeitungstext über abgeschlossene Ereignisse? «Die am Samstag … Demonstration verlief friedlich.»",
    "options": {
      "A": "stattgefundene",
      "B": "stattfindende",
      "C": "stattfinden",
      "D": "stattzufindende"
    },
    "answer": "A",
    "explanation": "Die Demonstration hat bereits stattgefunden, daher Partizip II (Vorzeitigkeit).",
    "id": 722
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welcher Satz bildet das Partizip I korrekt aus «einladen»?",
    "options": {
      "A": "Die einladen Geste beruhigte die Gäste.",
      "B": "Die einladende Geste beruhigte die Gäste.",
      "C": "Die zu einladende Geste beruhigte die Gäste.",
      "D": "Die eingeladende Geste beruhigte die Gäste."
    },
    "answer": "B",
    "explanation": "Das Partizip I entsteht aus dem Infinitiv plus -d (einladend) und erhält die Adjektivendung. Ein ge- wird dabei nicht eingefügt.",
    "id": 723
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Konstruktion kann den Satz «Der Zeuge, der vor Gericht aussagte, wirkte nervös» ersetzen?",
    "options": {
      "A": "Der vor Gericht ausgesagte Zeuge wirkte nervös.",
      "B": "Der Zeuge vor Gericht aussagende wirkte nervös.",
      "C": "Der vor Gericht auszusagende Zeuge wirkte nervös.",
      "D": "Der vor Gericht aussagende Zeuge wirkte nervös."
    },
    "answer": "D",
    "explanation": "Aussagen ist aktiv, die Handlung gleichzeitig mit wirkte, daher Partizip I. Partizip II würde ein abgeschlossenes Passiv bedeuten.",
    "id": 724
  },
  {
    "domain": "grammatik_partizip",
    "question": "Welche Aussage über «das zu streichende Wort» ist korrekt?",
    "options": {
      "A": "Das Wort hat soeben etwas gestrichen und ist weg.",
      "B": "Das Wort wurde bereits gestrichen.",
      "C": "Das Wort soll oder muss gestrichen werden.",
      "D": "Das Wort streicht gerade etwas im Text."
    },
    "answer": "C",
    "explanation": "Zu plus Partizip I hat passive, modale Bedeutung: das Wort muss gestrichen werden.",
    "id": 725
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Formulierung ist die korrekte Nominalisierung des Satzes „Weil die Preise stiegen, kauften weniger Menschen ein“?",
    "options": {
      "A": "Wegen den gestiegenen Preise kauften weniger Menschen ein.",
      "B": "Dank der gestiegenen Preise kauften weniger Menschen ein.",
      "C": "Trotz der gestiegenen Preise kauften weniger Menschen ein.",
      "D": "Aufgrund der gestiegenen Preise kauften weniger Menschen ein."
    },
    "answer": "D",
    "explanation": "Aufgrund mit Genitiv gibt den Grund wieder. Trotz drückt einen Gegensatz aus, dank einen positiven Grund, und wegen mit Dativ und falscher Endung ist hier nicht korrekt.",
    "id": 726
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Wandeln Sie in den Verbalstil um: „Nach dem Abschluss des Vertrages zog die Firma um.“",
    "options": {
      "A": "Obwohl der Vertrag abgeschlossen war, zog die Firma um.",
      "B": "Nachdem der Vertrag abgeschlossen worden war, zog die Firma um.",
      "C": "Bevor der Vertrag abgeschlossen wurde, zog die Firma um.",
      "D": "Während der Vertrag abgeschlossen wurde, zog die Firma um."
    },
    "answer": "B",
    "explanation": "Das nominale „nach dem Abschluss“ entspricht dem Nebensatz mit nachdem im Plusquamperfekt. Während, bevor und obwohl verändern die zeitliche oder logische Beziehung.",
    "id": 727
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welcher Satz steht im Nominalstil?",
    "options": {
      "A": "Die Kunden stimmten zu, weil die Läden länger geöffnet haben.",
      "B": "Die Verlängerung der Öffnungszeiten stieß auf Zustimmung bei den Kunden.",
      "C": "Wenn die Läden länger öffnen, freuen sich die Kunden darüber.",
      "D": "Die Läden öffnen künftig länger, und die Kunden begrüßen diese Änderung ausdrücklich."
    },
    "answer": "B",
    "explanation": "Verlängerung, Zustimmung und die Genitivgruppe sind typische Nominalisierungen. Die übrigen Sätze sind mit Verben und Nebensätzen formuliert.",
    "id": 728
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Präposition passt: „___ eines Staus kam der Chef zu spät.“",
    "options": {
      "A": "Entgegen",
      "B": "Infolge",
      "C": "Trotz",
      "D": "Anstelle"
    },
    "answer": "B",
    "explanation": "Infolge mit Genitiv nennt eine Ursache. Trotz würde einen Widerspruch ausdrücken, und entgegen sowie anstelle passen inhaltlich nicht.",
    "id": 729
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Wie lautet der Verbalstil von „Bei Regen fällt das Fest aus“?",
    "options": {
      "A": "Wenn es regnet, fällt das Fest aus.",
      "B": "Weil es regnet, fällt das Fest aus.",
      "C": "Damit es regnet, fällt das Fest aus.",
      "D": "Obwohl es regnet, fällt das Fest aus."
    },
    "answer": "A",
    "explanation": "Bei plus Nomen entspricht einer Bedingung, also einem Konditionalsatz mit wenn. Weil gäbe einen Grund an, obwohl und damit ändern die Aussage.",
    "id": 730
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Nominalisierung bildet das Verb „entscheiden“?",
    "options": {
      "A": "das Entscheid",
      "B": "der Entscheidende",
      "C": "die Entscheidung",
      "D": "die Entscheiderei"
    },
    "answer": "C",
    "explanation": "Die Ableitung auf -ung ist die gebräuchliche Nominalisierung. Die anderen Formen sind kein üblicher Name des Vorgangs.",
    "id": 731
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Formen Sie in den Nominalstil um: „Obwohl er krank war, nahm er am Wettkampf teil.“",
    "options": {
      "A": "Wegen seiner Krankheit nahm er am Wettkampf teil.",
      "B": "Trotz seiner Krankheit nahm er am Wettkampf teil.",
      "C": "Dank seiner Krankheit nahm er am Wettkampf teil.",
      "D": "Nach seiner Krankheit nahm er am Wettkampf teil."
    },
    "answer": "B",
    "explanation": "Obwohl drückt einen Gegengrund aus, im Nominalstil also trotz mit Genitiv. Wegen und dank geben Gründe an, nach eine zeitliche Folge.",
    "id": 732
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Version ist grammatisch korrekt?",
    "options": {
      "A": "Die Entdeckung des Impfstoffs von dem Forscherteam wurde gefeiert worden.",
      "B": "Die Entdeckung dem Impfstoff durch Forscherteam wurde gefeiert.",
      "C": "Die Entdeckung des Impfstoffs durch das Forscherteam wurde gefeiert.",
      "D": "Die Entdecken des Impfstoffs bei dem Forscherteam wurde gefeiert."
    },
    "answer": "C",
    "explanation": "Der Urheber wird im Nominalstil mit durch oder von angeschlossen, das Objekt steht im Genitiv. Die anderen Varianten enthalten Fehler bei Genus, Kasus oder Hilfsverb.",
    "id": 733
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Aus dem Satz „Man kann die Ergebnisse nicht beweisen“ wird im Nominalstil:",
    "options": {
      "A": "Der Beweis die Ergebnisse ist nicht gegeben.",
      "B": "Die Ergebnisse sind beweisend nicht gegeben.",
      "C": "Die Beweisbarkeit der Ergebnisse ist nicht gegeben.",
      "D": "Die Beweisung von Ergebnissen ist gegeben nicht."
    },
    "answer": "C",
    "explanation": "Das Adjektiv beweisbar wird zu Beweisbarkeit, das Funktionsverb gegeben sein wird passend gewählt. Die übrigen Formulierungen sind unidiomatisch.",
    "id": 734
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Umformung bewahrt die Bedeutung von „Nach der Ankunft des Zuges stiegen die Fahrgäste aus“?",
    "options": {
      "A": "Nachdem der Zug angekommen war, stiegen die Fahrgäste aus.",
      "B": "Obwohl der Zug ankam, stiegen die Fahrgäste aus.",
      "C": "Bevor der Zug ankam, stiegen die Fahrgäste aus.",
      "D": "Während der Zug nicht ankam, stiegen die Fahrgäste aus."
    },
    "answer": "A",
    "explanation": "Nach plus Nomen drückt Vorzeitigkeit aus, im Nebensatz also nachdem mit Plusquamperfekt. Bevor kehrt die Reihenfolge um.",
    "id": 735
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Wendung drückt im Nominalstil eine Bedingung aus?",
    "options": {
      "A": "im Falle eines Ausfalls",
      "B": "seit einem Ausfall",
      "C": "trotz eines Ausfalls",
      "D": "infolge eines Ausfalls"
    },
    "answer": "A",
    "explanation": "Im Falle plus Genitiv entspricht dem Konditionalsatz mit falls. Trotz gibt einen Gegengrund, infolge eine Ursache, und seit eine Zeitangabe.",
    "id": 736
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Wie lautet der Verbalstil von „durch die Erhöhung der Steuern“?",
    "options": {
      "A": "obwohl die Steuern erhöht werden",
      "B": "damit die Steuern erhöht werden",
      "C": "sodass die Steuern erhöht werden",
      "D": "indem die Steuern erhöht werden"
    },
    "answer": "D",
    "explanation": "Durch plus Nominalisierung gibt oft das Mittel an und wird zu indem. Obwohl, damit und sodass haben andere Funktionen.",
    "id": 737
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "In welchem Satz wird ein Funktionsverbgefüge verwendet?",
    "options": {
      "A": "Die Behörde nahm die Anträge in Bearbeitung.",
      "B": "Die Behörde bearbeitete die Anträge schnell und zügig.",
      "C": "Die Behörde las die Anträge gründlich durch.",
      "D": "Die Anträge lagen auf dem Tisch der Behörde."
    },
    "answer": "A",
    "explanation": "„In Bearbeitung nehmen“ ersetzt das einfache Verb bearbeiten durch ein Gefüge aus Nomen und Verb. Die anderen Sätze verwenden einfache Verben.",
    "id": 738
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Nominalisierung gehört zum Adjektiv „wirksam“?",
    "options": {
      "A": "die Wirksamung",
      "B": "die Wirksung",
      "C": "die Wirksamkeit",
      "D": "die Wirksamheit"
    },
    "answer": "C",
    "explanation": "Die Endung -keit macht aus wirksam das Nomen Wirksamkeit. Wirkung gehört zum Verb wirken und hat eine andere Bedeutung.",
    "id": 739
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Wandeln Sie um: „Die Firma hat den Umsatz gesteigert, was zu mehr Einstellungen führte.“",
    "options": {
      "A": "Der Umsatz steigerte führte zu mehr Einstellungen.",
      "B": "Die Steigerung des Umsatzes führte zu mehr Einstellungen.",
      "C": "Der Steigerung den Umsatzes führte zu mehr Einstellungen.",
      "D": "Die Steigern des Umsatzes führte zu mehr Einstellungen."
    },
    "answer": "B",
    "explanation": "Aus dem Verb steigern wird die Steigerung, das Objekt steht im Genitiv. Die anderen Optionen verwenden falsche Kasus oder Formen.",
    "id": 740
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Konstruktion entspricht dem Nominalstil „Beim Verlassen des Raumes bitte das Licht ausschalten“?",
    "options": {
      "A": "Weil Sie den Raum verlassen, schalten Sie bitte das Licht aus.",
      "B": "Nachdem Sie den Raum verlassen haben, schalten Sie bitte das Licht aus.",
      "C": "Wenn Sie den Raum verlassen, schalten Sie bitte das Licht aus.",
      "D": "Obwohl Sie den Raum verlassen, schalten Sie bitte das Licht aus."
    },
    "answer": "C",
    "explanation": "Bei plus nominalisiertem Infinitiv beschreibt Gleichzeitigkeit oder Bedingung, wiedergegeben mit wenn. Nachdem würde die Reihenfolge verschieben.",
    "id": 741
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welcher Satz verwendet eine Präposition mit Genitiv?",
    "options": {
      "A": "Bei das schlechte Wetter wurde das Spiel abgesagt.",
      "B": "Mit dem schlechten Wetter wurde das Spiel abgesagt.",
      "C": "Wegen des schlechten Wetters wurde das Spiel abgesagt.",
      "D": "Aus schlechtem Wetter wurde das Spiel abgesagt."
    },
    "answer": "C",
    "explanation": "Wegen verlangt formal den Genitiv. Die anderen Beispiele sind entweder inhaltlich unpassend oder haben falsche Kasus.",
    "id": 742
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Wie wird „Die Studierenden bewerben sich“ als Nomen-Verb-Verbindung ausgedrückt?",
    "options": {
      "A": "Die Studierenden machen sich Bewerbung.",
      "B": "Die Studierenden setzen eine Bewerbung ab.",
      "C": "Die Studierenden bewerben eine Bewerbung.",
      "D": "Die Studierenden reichen eine Bewerbung ein."
    },
    "answer": "D",
    "explanation": "Eine Bewerbung einreichen ist das übliche Funktionsverbgefüge. Die anderen Kombinationen sind keine feststehenden Wendungen.",
    "id": 743
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Umformung ist richtig? „Trotz der Verspätung der Lieferung blieb die Kundin ruhig.“",
    "options": {
      "A": "Obwohl die Lieferung sich verspätete, blieb die Kundin ruhig.",
      "B": "Nachdem die Lieferung sich verspätete, blieb die Kundin ruhig.",
      "C": "Damit die Lieferung sich verspätete, blieb die Kundin ruhig.",
      "D": "Weil die Lieferung sich verspätete, blieb die Kundin ruhig."
    },
    "answer": "A",
    "explanation": "Trotz entspricht dem konzessiven Nebensatz mit obwohl. Weil, nachdem und damit verändern die Bedeutung.",
    "id": 744
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Nominalisierung ist korrekt gebildet?",
    "options": {
      "A": "die Verstand",
      "B": "der Verständnisung",
      "C": "das Verstehung",
      "D": "das Verständnis"
    },
    "answer": "D",
    "explanation": "Aus verstehen kann Verständnis gebildet werden. Die anderen Formen existieren nicht oder haben eine andere Bedeutung (Verstand).",
    "id": 745
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Was ist ein typisches Merkmal des Nominalstils?",
    "options": {
      "A": "Direkte Rede, Ausrufe und viele Fragesätze im Dialog",
      "B": "Viele Nebensätze mit weil, dass und wenn nach dem Hauptsatz",
      "C": "Kurze Sätze mit Imperativ und vielen Verben im Präsens",
      "D": "Häufige Nomen auf -ung, -heit, -keit und Genitivattribute"
    },
    "answer": "D",
    "explanation": "Der Nominalstil verdichtet Information in Nomen und Attributen. Nebensätze und Imperative kennzeichnen eher den Verbalstil bzw. gesprochene Sprache.",
    "id": 746
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welcher Satz ist im Nominalstil formuliert?",
    "options": {
      "A": "Man führte neue Regeln ein, und das machte den ganzen Betrieb sicherer als vorher.",
      "B": "Die Einführung neuer Regeln verbesserte die Sicherheit am Arbeitsplatz.",
      "C": "Als man neue Regeln einführte, wurde der Arbeitsplatz sicherer.",
      "D": "Wenn man Regeln einführt, wird es am Arbeitsplatz sicherer."
    },
    "answer": "B",
    "explanation": "Einführung und Verbesserung stehen als Nomen im Subjekt und Satzkern. Die anderen Varianten arbeiten mit Verben und Nebensätzen.",
    "id": 747
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Bilden Sie den Verbalstil: „Bei Überschreitung der Frist verfällt der Anspruch.“",
    "options": {
      "A": "Obwohl die Frist überschritten wird, verfällt der Anspruch.",
      "B": "Weil die Frist überschritten wird, verfällt der Anspruch.",
      "C": "Damit die Frist überschritten wird, verfällt der Anspruch.",
      "D": "Wenn die Frist überschritten wird, verfällt der Anspruch."
    },
    "answer": "D",
    "explanation": "Bei plus Nomen mit Bedingung entspricht wenn. Weil, obwohl und damit geben eine falsche logische Beziehung an.",
    "id": 748
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Präposition wählt man im Nominalstil für einen Zweck („damit die Mitarbeiter geschützt sind“)?",
    "options": {
      "A": "zum Schutz der Mitarbeiter",
      "B": "wegen der Mitarbeiterlage",
      "C": "trotz der Lage der Mitarbeiter",
      "D": "infolge der Mitarbeiterzahl"
    },
    "answer": "A",
    "explanation": "Zum Schutz drückt den Zweck aus. Trotz und infolge passen nicht zur Zweckangabe, und wegen nennt eine Ursache.",
    "id": 749
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Umformung enthält ein Funktionsverbgefüge?",
    "options": {
      "A": "Die Firma las den Plan sorgfältig durch, Seite für Seite.",
      "B": "Die Firma lehnte den Plan nach einer Sitzung sofort ab.",
      "C": "Die Firma schloss den Plan nach der Besprechung endlich und rasch ab.",
      "D": "Die Firma kam zu dem Schluss, dass der Plan scheitern würde."
    },
    "answer": "D",
    "explanation": "Zu einem Schluss kommen ist ein Gefüge aus Nomen und Verb mit der Bedeutung folgern. Die anderen Sätze verwenden einfache Verben.",
    "id": 750
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Aus dem Satz „Die Regierung beschloss, die Steuern zu senken“ wird:",
    "options": {
      "A": "Die Regierung beschließt zu senken von Steuern.",
      "B": "Die Regierung fasste die Beschließung, die Steuern senken.",
      "C": "Die Regierung fasste den Beschluss zur Senkung der Steuern.",
      "D": "Die Regierung beschloss die Senkung bei den Steuern gesenkt."
    },
    "answer": "C",
    "explanation": "Einen Beschluss fassen ist das typische Funktionsverbgefüge, die Senkung wird mit dem Genitiv angeschlossen. Die übrigen Sätze sind ungrammatisch.",
    "id": 751
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Wie lautet die nominale Entsprechung zu „weil das Gerät defekt ist“?",
    "options": {
      "A": "dank das Gerät defekt",
      "B": "nach dem Defekt am Gerät",
      "C": "trotz des Defekts des Geräts",
      "D": "wegen des Defekts des Geräts"
    },
    "answer": "D",
    "explanation": "Wegen mit Genitiv gibt den Grund an. Trotz und dank kehren Bedeutung bzw. Wertung um, und „dank das Gerät defekt“ ist ungrammatisch.",
    "id": 752
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Was ist ein Vorteil des Nominalstils in wissenschaftlichen Texten?",
    "options": {
      "A": "Er verdichtet Information und wirkt sachlich.",
      "B": "Er vermeidet Abstraktion und bleibt bei Bildern.",
      "C": "Er ist für Leser leicht zu verstehen und wirkt lebendig.",
      "D": "Er enthält mehr direkte Anrede an den Leser und Fragen."
    },
    "answer": "A",
    "explanation": "Nominalstil verdichtet Aussagen und wirkt neutral, kann aber schwerer zu lesen sein. Direkte Anrede ist selten, und er arbeitet gerade mit Abstrakta.",
    "id": 753
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Form ist richtig: „Die Gründung ___ Vereins war 1999.“",
    "options": {
      "A": "des",
      "B": "den",
      "C": "der Verein",
      "D": "dem"
    },
    "answer": "A",
    "explanation": "Das Genitivattribut zu Gründung steht im Genitiv, bei maskulinen Nomen mit des. Dem, den oder der Verein wären im falschen Fall.",
    "id": 754
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welcher Satz drückt eine Folge nominal aus?",
    "options": {
      "A": "Wenn der Strom ausfällt, steht die gesamte Anlage still.",
      "B": "Der Ausfall des Stroms hatte den Stillstand der Anlage zur Folge.",
      "C": "Die Anlage stand still, obwohl der Strom plötzlich und unerwartet ausfiel.",
      "D": "Der Strom fiel aus, und danach stand die Anlage still."
    },
    "answer": "B",
    "explanation": "„Zur Folge haben“ ist ein nominales Funktionsverbgefüge mit Nominalisierungen Ausfall und Stillstand. Die anderen Sätze sind verbal.",
    "id": 755
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Wie verbalisiert man „zur Vermeidung von Missverständnissen“?",
    "options": {
      "A": "nachdem Missverständnisse vermieden wurden",
      "B": "um Missverständnisse zu vermeiden",
      "C": "weil Missverständnisse vermieden werden",
      "D": "obwohl Missverständnisse vermieden werden"
    },
    "answer": "B",
    "explanation": "Zur plus Nominalisierung gibt einen Zweck an, im Verbalstil also um zu. Die anderen Konjunktionen passen nicht.",
    "id": 756
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Präposition drückt im Nominalstil einen Gegengrund aus?",
    "options": {
      "A": "aufgrund",
      "B": "ungeachtet",
      "C": "angesichts",
      "D": "folglich"
    },
    "answer": "B",
    "explanation": "Ungeachtet mit Genitiv bedeutet trotz. Infolge, aufgrund und dank nennen Ursachen.",
    "id": 757
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Umformung hat denselben Inhalt wie „Er arbeitet, um Geld zu verdienen“?",
    "options": {
      "A": "Er arbeitet zum Zweck des Geldverdienens.",
      "B": "Er arbeitet wegen des Geldverdienens.",
      "C": "Er arbeitet trotz des Geldverdienens.",
      "D": "Er arbeitet infolge des Geldverdienens."
    },
    "answer": "A",
    "explanation": "Zum Zweck drückt Absicht aus. Wegen, infolge und trotz haben andere Bedeutungen.",
    "id": 758
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welches Nomen gehört zum Verb „sich entwickeln“?",
    "options": {
      "A": "die Entwicklung",
      "B": "der Entwickler der",
      "C": "die Entwicklerin des",
      "D": "das Entwickeln des"
    },
    "answer": "A",
    "explanation": "Die Entwicklung ist die gängige Nominalisierung des Vorgangs. Entwickler bezeichnet eine Person, nicht den Vorgang.",
    "id": 759
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welcher Satz ist stilistisch am stärksten nominal?",
    "options": {
      "A": "Nachdem die Behörde alle Unterlagen geprüft hatte, hat sie diese genehmigt.",
      "B": "Die Behörde prüfte die Unterlagen gründlich und genehmigte sie dann.",
      "C": "Nach Prüfung der Unterlagen erfolgte die Genehmigung durch die Behörde.",
      "D": "Die Behörde untersuchte die Unterlagen und gab ihre Zustimmung zu dem Vorgang."
    },
    "answer": "C",
    "explanation": "Prüfung, Genehmigung und das Substantiv erfolgen prägen den Behördenstil. Die übrigen Sätze verwenden einfache Verben.",
    "id": 760
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Wie lautet der Verbalstil von „beim Eintreffen der Gäste“?",
    "options": {
      "A": "obwohl die Gäste eintrafen",
      "B": "weil die Gäste eintrafen",
      "C": "als die Gäste eintrafen",
      "D": "damit die Gäste eintrafen"
    },
    "answer": "C",
    "explanation": "Beim plus Nominalisierung beschreibt Gleichzeitigkeit und entspricht als oder wenn. Die anderen Konjunktionen geben eine falsche Beziehung an.",
    "id": 761
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Bilden Sie die Nominalisierung: „Man erwartet, dass die Zahl der Anmeldungen steigt.“",
    "options": {
      "A": "Der Anstieg der Anmeldezahlen wird erwartet.",
      "B": "Erwartung steigt der Anmeldung.",
      "C": "Die Anstiegen der Anmeldungen erwartet.",
      "D": "Die steigende Erwartet der Anmeldungszahlen."
    },
    "answer": "A",
    "explanation": "Aus steigen wird der Anstieg, und erwarten bleibt als Verb. Die anderen Varianten sind grammatisch falsch.",
    "id": 762
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Präposition passt in „___ der gestiegenen Nachfrage investiert die Firma in neue Maschinen“, wenn die Nachfrage der Grund ist?",
    "options": {
      "A": "Statt",
      "B": "Angesichts",
      "C": "Entgegen",
      "D": "Ungeachtet"
    },
    "answer": "B",
    "explanation": "Angesichts mit Genitiv gibt den Anlass an. Ungeachtet drückt einen Gegengrund aus, statt eine Alternative, entgegen einen Widerspruch.",
    "id": 763
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Version ist ein typischer Verbalstil?",
    "options": {
      "A": "Der Lärm führte zur Beschwerde.",
      "B": "Die Beschwerde fand statt, trotz Lärms.",
      "C": "Die Beschwerde der Mieter erfolgte wegen des anhaltenden Lärms.",
      "D": "Die Mieter beschwerten sich, weil der Lärm nicht aufhörte."
    },
    "answer": "D",
    "explanation": "Hier werden Verben und ein Nebensatz verwendet, der Rest der Optionen arbeitet mit Nominalisierungen.",
    "id": 764
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Wie lässt sich „nach der Verabschiedung des Gesetzes“ umformulieren?",
    "options": {
      "A": "indem das Gesetz im Parlament verabschiedet wurde",
      "B": "nachdem das Gesetz verabschiedet worden war",
      "C": "bevor das Gesetz verabschiedet wurde",
      "D": "obwohl das Gesetz verabschiedet wurde"
    },
    "answer": "B",
    "explanation": "Nach drückt Vorzeitigkeit aus, im Nebensatz mit nachdem und Plusquamperfekt. Bevor kehrt die Reihenfolge um.",
    "id": 765
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Wie lässt sich „Die Mitarbeiter wurden entlassen, weil das Unternehmen sparen musste“ nominal wiedergeben?",
    "options": {
      "A": "Trotz der Sparmaßnahmen des Unternehmens im Jahr wurden die Mitarbeiter entlassen.",
      "B": "Aufgrund von Sparmaßnahmen des Unternehmens wurden die Mitarbeiter entlassen.",
      "C": "Bei Sparmaßnahmen des Unternehmens sind die Mitarbeiter nicht entlassen.",
      "D": "Dank der Sparmaßnahmen des Unternehmens wurden die Mitarbeiter entlassen."
    },
    "answer": "B",
    "explanation": "Aufgrund nennt den Grund, trotz wäre konzessiv, dank bewertet positiv, und die Aussage „sind nicht entlassen“ stimmt inhaltlich nicht.",
    "id": 766
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Aus „Er kann gut schwimmen“ wird im Nominalstil:",
    "options": {
      "A": "Er schwimmt eine gute Fähigkeit aus dem Können.",
      "B": "Er hat das gute Schwimmen gekonnt.",
      "C": "Er besitzt eine gute Schwimmfähigkeit.",
      "D": "Seine Schwimmen ist wirklich sehr gut."
    },
    "answer": "C",
    "explanation": "Aus können und schwimmen entsteht die Schwimmfähigkeit, ergänzt durch ein passendes Verb. Die anderen Sätze sind ungrammatisch.",
    "id": 767
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Formulierung ist für einen formellen Bericht eher angemessen?",
    "options": {
      "A": "Die Auswertung der Daten ergab einen deutlichen Rückgang der Fehlerquote.",
      "B": "Wir haben die Daten angeschaut, und danach waren die Fehler weniger geworden.",
      "C": "Ich finde, dass die Fehler im Laufe der Zeit weniger geworden sind.",
      "D": "Die Daten sind gut, die Fehler gehen runter, das sieht man klar."
    },
    "answer": "A",
    "explanation": "Der Nominalstil mit Auswertung und Rückgang passt zum sachlichen Bericht. Die anderen Varianten sind umgangssprachlich oder subjektiv.",
    "id": 768
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Präposition passt zu „im Gegensatz“?",
    "options": {
      "A": "mit",
      "B": "zu",
      "C": "von",
      "D": "für"
    },
    "answer": "B",
    "explanation": "Es heißt im Gegensatz zu etwas. Die anderen Präpositionen sind nicht üblich.",
    "id": 769
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Wie lautet der Verbalstil für „aufgrund der Tatsache, dass die Nachfrage sank“?",
    "options": {
      "A": "obwohl die Nachfrage sank",
      "B": "falls die Nachfrage sank",
      "C": "weil die Nachfrage sank",
      "D": "damit die Nachfrage sank"
    },
    "answer": "C",
    "explanation": "Aufgrund der Tatsache, dass entspricht weil. Die anderen Konjunktionen ändern Gegensatz, Zweck oder Bedingung.",
    "id": 770
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welches Nomen ist die Nominalisierung des Verbs „vergleichen“?",
    "options": {
      "A": "der Vergleich",
      "B": "das Vergleicher",
      "C": "die Vergleichung des",
      "D": "der Vergleichende"
    },
    "answer": "A",
    "explanation": "Der Vergleich ist die gängige Form. Vergleichender ist eine Partizipform und bezeichnet eine Person oder Eigenschaft.",
    "id": 771
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welcher Ausdruck ist ein nominales Äquivalent von „indem man sparsam wirtschaftet“?",
    "options": {
      "A": "um sparsames Wirtschaften",
      "B": "wegen sparsamen Wirtschaftens es",
      "C": "bei sparsam wirtschaften",
      "D": "durch sparsames Wirtschaften"
    },
    "answer": "D",
    "explanation": "Durch plus nominalisiertem Infinitiv gibt das Mittel an. Die anderen Ausdrücke sind ungrammatisch oder passen nicht.",
    "id": 772
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welcher Satz enthält ein Funktionsverbgefüge im Passiv?",
    "options": {
      "A": "Der Antrag ist neu eingegangen.",
      "B": "Der Antrag lag der Behörde vor.",
      "C": "Der Antrag wurde in Betracht gezogen.",
      "D": "Der Antrag wurde von allen schnell gelesen."
    },
    "answer": "C",
    "explanation": "„In Betracht ziehen“ ist ein Funktionsverbgefüge, hier im Passiv. Die anderen Sätze enthalten gewöhnliche Verben oder Kopula.",
    "id": 773
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Wie lautet der Nominalstil für „Wenn man die Regeln nicht beachtet, drohen Strafen“?",
    "options": {
      "A": "Trotz der Nichtbeachtung drohen keine Strafen.",
      "B": "Nach Beachten der Regeln drohen Strafen.",
      "C": "Wegen Beachtung der Regeln drohen Strafen.",
      "D": "Bei Nichtbeachtung der Regeln drohen Strafen."
    },
    "answer": "D",
    "explanation": "Bei plus Negationsnomen bildet den Bedingungssatz nach. Die anderen Varianten ändern Sinn oder Logik.",
    "id": 774
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Was bezeichnet man als „Nominalisierung“?",
    "options": {
      "A": "die Verwendung des Konjunktivs in einem Satz",
      "B": "die Bildung eines Verbs aus einem Nomen oder Adjektiv",
      "C": "die Bildung eines Nomens aus einem Verb oder Adjektiv",
      "D": "die Umwandlung eines Satzes in eine direkte Frage"
    },
    "answer": "C",
    "explanation": "Aus Verben oder Adjektiven werden Nomen (entscheiden, Entscheidung). Die übrigen Beschreibungen betreffen andere Vorgänge.",
    "id": 775
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welcher Ausdruck gehört zum Funktionsverbgefüge „zur Verfügung ___“?",
    "options": {
      "A": "setzen",
      "B": "nehmen",
      "C": "bringen",
      "D": "stellen"
    },
    "answer": "D",
    "explanation": "Man stellt etwas zur Verfügung. Mit den anderen Verben entsteht keine feste Wendung.",
    "id": 776
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Umformung ist korrekt? „Er erhielt eine Absage, weil er zu spät kam.“",
    "options": {
      "A": "Wegen seiner Verspätung erhielt er eine Absage.",
      "B": "Trotz seiner Verspätung erhielt er eine Absage.",
      "C": "Nach seiner Verspätung kam er eine Absage.",
      "D": "Dank seiner Verspätung erhielt er eine Absage."
    },
    "answer": "A",
    "explanation": "Wegen mit Genitiv nennt den Grund. Trotz wäre konzessiv, dank wertet positiv, und „kam er eine Absage“ ist ungrammatisch.",
    "id": 777
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Funktion hat „angesichts“ in „angesichts steigender Kosten“?",
    "options": {
      "A": "Es nennt eine Dauer oder einen Zeitraum davor.",
      "B": "Es nennt einen Anlass oder eine Begründung.",
      "C": "Es nennt einen Ort oder eine Richtung.",
      "D": "Es nennt einen Widerspruch zum Vorigen."
    },
    "answer": "B",
    "explanation": "Angesichts mit Genitiv gibt den Hintergrund oder Grund an. Gegensatz, Ort oder Dauer drücken andere Präpositionen aus.",
    "id": 778
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Welche Nominalisierung gehört zu „Man analysiert die Daten“?",
    "options": {
      "A": "der Analysierer die Daten",
      "B": "die Analysen von Datens",
      "C": "das Analysieren die Daten",
      "D": "die Analyse der Daten"
    },
    "answer": "D",
    "explanation": "Die Analyse mit Genitivattribut ist die übliche Form. Die anderen Varianten sind fehlerhaft.",
    "id": 779
  },
  {
    "domain": "grammatik_nominalstil",
    "question": "Wie wird „Wer sich anmeldet, bekommt einen Rabatt“ im Nominalstil formuliert?",
    "options": {
      "A": "Trotz Anmeldung wird ein Rabatt gewährt.",
      "B": "Wegen Rabatt wird die Anmeldung gewährt.",
      "C": "Bei Anmeldung wird ein Rabatt gewährt.",
      "D": "Nach Rabatt folgt die Anmeldung."
    },
    "answer": "C",
    "explanation": "Bei plus Nomen gibt die Bedingung wieder. Trotz wäre ein Gegensatz, und die beiden Sätze mit „Wegen Rabatt“ und „Nach Rabatt“ verdrehen die Logik.",
    "id": 780
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz steht im Vorgangspassiv? Der Kuchen ...",
    "options": {
      "A": "ist von der Bäckerin schon gebacken.",
      "B": "hat die Bäckerin gerade gebacken.",
      "C": "war von der Bäckerin längst gebacken.",
      "D": "wird von der Bäckerin gebacken."
    },
    "answer": "D",
    "explanation": "Das Vorgangspassiv wird mit „werden“ und Partizip II gebildet. „Ist/war gebacken“ beschreibt einen Zustand (Zustandspassiv), und mit „hat gebacken“ steht der Satz im Aktiv.",
    "id": 781
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Was drückt der Satz „Die Tür ist geschlossen.“ aus?",
    "options": {
      "A": "Eine Möglichkeit, die im Konjunktiv ausgedrückt wird.",
      "B": "Einen Zustand, der das Ergebnis einer Handlung ist.",
      "C": "Einen Befehl an eine bestimmte Person im Raum.",
      "D": "Eine gerade ablaufende Handlung im Passiv Präsens."
    },
    "answer": "B",
    "explanation": "Das Zustandspassiv (sein + Partizip II) beschreibt ein Resultat, nicht den Vorgang selbst. Der Vorgang würde mit „wird geschlossen“ ausgedrückt.",
    "id": 782
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Wie lautet der Satz „Man muss den Vertrag bis Freitag unterschreiben.“ im Passiv?",
    "options": {
      "A": "Der Vertrag wird bis Freitag unterschrieben müssen.",
      "B": "Der Vertrag muss bis Freitag unterschrieben werden.",
      "C": "Der Vertrag muss bis Freitag unterschrieben sein.",
      "D": "Der Vertrag ist bis Freitag zu unterschrieben."
    },
    "answer": "B",
    "explanation": "Das Passiv mit Modalverb bildet sich aus Modalverb, Partizip II und „werden“ im Infinitiv am Satzende. Die anderen Formen sind grammatisch falsch oder verändern die Bedeutung.",
    "id": 783
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz ist ein unpersönliches Passiv?",
    "options": {
      "A": "Die Zigarette wird hier nicht geraucht.",
      "B": "Hier wird nicht geraucht.",
      "C": "Das Rauchen wird hier nicht erlaubt.",
      "D": "Man raucht hier nicht gern."
    },
    "answer": "B",
    "explanation": "Beim unpersönlichen Passiv gibt es kein Subjekt-Nominativ; „es“ oder eine Ortsangabe steht am Satzanfang. „Man raucht“ ist Aktiv.",
    "id": 784
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Passiversatzform passt: „Das Problem kann gelöst werden.“?",
    "options": {
      "A": "Das Problem lässt sich lösen.",
      "B": "Das Problem hat sich gelöst.",
      "C": "Das Problem löst man sich.",
      "D": "Das Problem wird sich lösen müssen."
    },
    "answer": "A",
    "explanation": "„Sich lassen + Infinitiv“ ersetzt das Passiv mit „können“. Die anderen Formen ändern die Bedeutung oder sind falsch gebildet.",
    "id": 785
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Form ist korrekt? „Der Antrag ... gestern von der Behörde abgelehnt.“",
    "options": {
      "A": "worden",
      "B": "wird",
      "C": "wurde",
      "D": "ist"
    },
    "answer": "C",
    "explanation": "Im Präteritum Passiv steht „wurde“ plus Partizip II. „Worden“ gehört nur zum Perfekt („ist abgelehnt worden“), „wird“ wäre Präsens und passt nicht zu „gestern“.",
    "id": 786
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz enthält einen Fehler in der Satzstellung?",
    "options": {
      "A": "Er sagte, dass er morgen kommt.",
      "B": "Er sagte, dass er kommt morgen.",
      "C": "Er sagte, er komme morgen.",
      "D": "Er sagte, morgen komme er."
    },
    "answer": "B",
    "explanation": "Im Nebensatz mit „dass“ steht das konjugierte Verb am Ende. Die Fassung „kommt morgen“ am Ende des Nebensatzes ist falsch gestellt.",
    "id": 787
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz hat die korrekte Position der Satzglieder im Hauptsatz?",
    "options": {
      "A": "Gestern die Kollegin hat dem Chef den Bericht gegeben.",
      "B": "Hat gestern die Kollegin dem Chef den Bericht gegeben.",
      "C": "Gestern hat die Kollegin dem Chef den Bericht gegeben.",
      "D": "Gestern hat gegeben die Kollegin dem Chef den Bericht."
    },
    "answer": "C",
    "explanation": "Im Aussagesatz steht das konjugierte Verb an zweiter Stelle, das Partizip am Ende. Die anderen Varianten verletzen die Verbzweitstellung oder bilden einen Fragesatz.",
    "id": 788
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welches Relativpronomen ist richtig? „Der Mann, ... ich gestern begegnet bin, ist Arzt.“",
    "options": {
      "A": "den",
      "B": "der",
      "C": "dem",
      "D": "dessen"
    },
    "answer": "C",
    "explanation": "„Begegnen“ verlangt den Dativ, also steht das Relativpronomen im Dativ Maskulin: „dem“.",
    "id": 789
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Relativsatzform ist richtig? „Die Firma, ... Chef ich kenne, expandiert.“",
    "options": {
      "A": "deren",
      "B": "die",
      "C": "dessen",
      "D": "welche"
    },
    "answer": "A",
    "explanation": "Der Genitiv-Bezug auf „die Firma“ (feminin) verlangt „deren“. „Dessen“ wäre maskulin oder neutral.",
    "id": 790
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Ergänzung ist richtig? „Das ist alles, ... ich weiß.“",
    "options": {
      "A": "was",
      "B": "wo",
      "C": "das",
      "D": "welches"
    },
    "answer": "A",
    "explanation": "Nach „alles“, „nichts“, „etwas“ und Superlativen steht „was“ als Relativpronomen. „Das“ ist hier nicht möglich.",
    "id": 791
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Wie lautet das Relativpronomen? „Die Stadt, in ... ich geboren wurde, liegt am Rhein.“",
    "options": {
      "A": "die",
      "B": "den",
      "C": "welcher",
      "D": "der"
    },
    "answer": "D",
    "explanation": "Die Präposition „in“ regiert hier den Dativ (Ortsangabe, Wo?). Das feminine Relativpronomen im Dativ lautet „der“.",
    "id": 792
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz ist korrekt gebildet?",
    "options": {
      "A": "Das Buch, über das wir gesprochen haben, ist vergriffen.",
      "B": "Das Buch, über dem wir gesprochen haben, ist vergriffen.",
      "C": "Das Buch, das wir darüber gesprochen haben, ist vergriffen.",
      "D": "Das Buch, über welches wir haben gesprochen, ist vergriffen."
    },
    "answer": "A",
    "explanation": "Mit Bezugswort „Buch“ steht Präposition plus Relativpronomen: „über das“. Der Dativ „dem“ wäre falsch, denn „sprechen über“ verlangt den Akkusativ.",
    "id": 793
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz enthält einen korrekt gebildeten Relativsatz mit „wo“?",
    "options": {
      "A": "Ich fahre nach Hamburg, wo wohnt meine Schwester.",
      "B": "Ich fahre nach Hamburg, wo meine Schwester sie wohnt.",
      "C": "Ich fahre nach Hamburg, wo meine Schwester wohnt.",
      "D": "Ich fahre nach Hamburg, wohin meine Schwester wohnt."
    },
    "answer": "C",
    "explanation": "„Wo“ kann nach Ortsnamen als Relativadverb stehen und leitet einen Nebensatz mit Verb am Ende ein. „Wohin“ passt nicht zu „wohnen“, und die anderen Sätze verletzen die Endstellung.",
    "id": 794
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Aussage über „wer“ als Relativpronomen stimmt?",
    "options": {
      "A": "„Wer“ steht im Genitiv und im Dativ, aber nicht im Nominativ.",
      "B": "„Wer“ bezieht sich auf unbestimmte Personen, nicht auf ein Bezugswort.",
      "C": "„Wer“ bezieht sich auf ein vorausgehendes Nomen im Hauptsatz.",
      "D": "„Wer“ wird in direkten Fragen benutzt, nicht als Relativpronomen im Satz."
    },
    "answer": "B",
    "explanation": "Das verallgemeinernde „wer“ (z. B. „Wer rastet, der rostet“) hat kein Bezugswort und steht am Satzanfang. In Fragen ist es ein Interrogativpronomen.",
    "id": 795
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Wie wird „Der Student, der in Berlin studiert, ...“ mit Partizip I erweitert?",
    "options": {
      "A": "Der in Berlin studierte Student ...",
      "B": "Der Student in Berlin studiert ...",
      "C": "Der in Berlin studierende Student ...",
      "D": "Der in Berlin zu studierende Student ..."
    },
    "answer": "C",
    "explanation": "Ein aktiver, gleichzeitig ablaufender Vorgang wird mit Partizip I (studierend) als Attribut ausgedrückt. Partizip II oder „zu“ verändern den Sinn.",
    "id": 796
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz verwendet die Passivform richtig im Perfekt?",
    "options": {
      "A": "Die Ergebnisse sind veröffentlicht geworden.",
      "B": "Die Ergebnisse haben veröffentlicht worden.",
      "C": "Die Ergebnisse sind veröffentlicht worden.",
      "D": "Die Ergebnisse wurden veröffentlicht worden."
    },
    "answer": "C",
    "explanation": "Das Perfekt Passiv wird mit „sein“ plus Partizip II plus „worden“ gebildet. „Geworden“ steht nur bei vollen Verben, nicht beim Passiv.",
    "id": 797
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Funktion hat das Wort „doch“ in: „Komm doch mal vorbei!“?",
    "options": {
      "A": "Es dient der Frage nach dem Grund des Besuchs.",
      "B": "Es verneint die Aufforderung und lehnt sie ab.",
      "C": "Es bezeichnet einen Gegensatz zum vorherigen Satz.",
      "D": "Es mildert die Aufforderung und wirkt einladend."
    },
    "answer": "D",
    "explanation": "Als Abtönungspartikel macht „doch“ einen Imperativ freundlicher. Es verneint nichts und leitet keine Frage ein.",
    "id": 798
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz ist ein korrekt gebildeter Nebensatz mit Konjunktion „obwohl“?",
    "options": {
      "A": "Obwohl es regnete, gingen wir spazieren.",
      "B": "Obwohl regnete es, gingen wir spazieren.",
      "C": "Obwohl es regnete, spazierten gehen wir.",
      "D": "Obwohl es regnete, wir gingen spazieren."
    },
    "answer": "A",
    "explanation": "Nach einem vorangestellten Nebensatz folgt im Hauptsatz das Verb an erster Stelle (Inversion). „Wir gingen“ erfüllt diese Regel, die anderen nicht.",
    "id": 799
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Satzstellung ist richtig? „Ich glaube, ...“",
    "options": {
      "A": "dass wird sie das Angebot ablehnen.",
      "B": "dass sie ablehnen wird das Angebot.",
      "C": "dass sie wird das Angebot ablehnen.",
      "D": "dass sie das Angebot ablehnen wird."
    },
    "answer": "D",
    "explanation": "Im Nebensatz stehen die Verbformen am Ende, das konjugierte Hilfsverb „wird“ als letztes. Die anderen Reihenfolgen sind ungrammatisch.",
    "id": 800
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz zeigt die korrekte Reihenfolge von Dativ- und Akkusativergänzung bei zwei Nomen?",
    "options": {
      "A": "Sie schickt den Kunden dem Angebot.",
      "B": "Sie schickt das Angebot an dem Kunden.",
      "C": "Sie schickt des Angebots dem Kunden.",
      "D": "Sie schickt dem Kunden das Angebot."
    },
    "answer": "D",
    "explanation": "Bei zwei Nomen steht üblicherweise der Dativ vor dem Akkusativ. Die weiteren Varianten sind falsch oder haben ungültige Kasus.",
    "id": 801
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz ist ein Passiv mit Agens?",
    "options": {
      "A": "Das Gutachten stammt von einem Experten aus Wien.",
      "B": "Das Gutachten wurde von einem Experten geschrieben.",
      "C": "Das Gutachten wurde schnell geschrieben.",
      "D": "Das Gutachten schreibt sich leicht und flüssig."
    },
    "answer": "B",
    "explanation": "Das Agens (handelnde Person) wird im Passiv mit „von + Dativ“ angeschlossen. Die anderen Sätze nennen keinen Urheber oder sind nicht Passiv.",
    "id": 802
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Partizipialform passt? „Das ... Auto steht vor dem Haus.“ (Das Auto wurde gestern verkauft.)",
    "options": {
      "A": "gestern zu verkaufende",
      "B": "gestern verkaufende",
      "C": "gestern zu verkaufte",
      "D": "gestern verkaufte"
    },
    "answer": "D",
    "explanation": "Der abgeschlossene Vorgang im Passivsinn wird mit Partizip II als Attribut ausgedrückt. Das Partizip I wäre aktiv, „zu + Partizip I“ drückt Notwendigkeit aus.",
    "id": 803
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz ist ein korrekter Konditionalsatz mit Inversion?",
    "options": {
      "A": "Hätte ich mehr Zeit, würde ich mitkommen.",
      "B": "Hatte ich mehr Zeit, mitkomme ich.",
      "C": "Hätte ich mehr Zeit, ich würde mitkommen.",
      "D": "Ich hätte mehr Zeit, würde ich mitkommen."
    },
    "answer": "A",
    "explanation": "Bei Inversion ohne „wenn“ steht das Verb an erster Stelle im Nebensatz, und im Hauptsatz folgt das Verb direkt. Konjunktiv II ist hier nötig.",
    "id": 804
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Aussage über Relativsätze ist richtig?",
    "options": {
      "A": "Das Relativpronomen steht im Nominativ und ändert sich nicht.",
      "B": "Das Relativpronomen richtet sich nach dem Verb im Hauptsatz.",
      "C": "Das Relativpronomen richtet sich im Kasus nach dem Bezugswort im Hauptsatz.",
      "D": "Das Relativpronomen richtet sich in Genus und Numerus nach dem Bezugswort."
    },
    "answer": "D",
    "explanation": "Genus und Numerus übernimmt das Relativpronomen vom Bezugswort, den Kasus bestimmt dagegen seine Funktion im Relativsatz.",
    "id": 805
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz ist ein „sein + zu + Infinitiv“-Passiversatz?",
    "options": {
      "A": "Der Fehler ist zu leicht gewesen.",
      "B": "Der Fehler wird leicht behoben.",
      "C": "Der Fehler ist leicht zu beheben.",
      "D": "Der Fehler hat sich leicht behoben."
    },
    "answer": "C",
    "explanation": "„Sein + zu + Infinitiv“ drückt Möglichkeit oder Notwendigkeit im passiven Sinn aus. Hier: Der Fehler kann leicht behoben werden.",
    "id": 806
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz steht im Zustandspassiv?",
    "options": {
      "A": "Die Rechnung bezahlt sich bereits.",
      "B": "Die Rechnung hat bereits bezahlt.",
      "C": "Die Rechnung wird bereits bezahlt.",
      "D": "Die Rechnung ist bereits bezahlt."
    },
    "answer": "D",
    "explanation": "Das Zustandspassiv wird mit „sein“ und Partizip II gebildet und nennt das Ergebnis. „Wird bezahlt“ beschreibt den Vorgang, die anderen Formen sind kein Passiv.",
    "id": 807
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Wie lautet der Satz „Die Polizei hat den Täter gestern festgenommen.“ im Passiv Perfekt?",
    "options": {
      "A": "Der Täter ist gestern festgenommen worden.",
      "B": "Der Täter war gestern festgenommen geworden.",
      "C": "Der Täter wurde gestern festgenommen worden.",
      "D": "Der Täter hat gestern festgenommen worden."
    },
    "answer": "A",
    "explanation": "Das Perfekt Passiv bildet sich mit „sein + Partizip II + worden“. Die anderen Varianten mischen Hilfsverben falsch.",
    "id": 808
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz ist unpersönlich passiv und hat „es“ als Platzhalter?",
    "options": {
      "A": "Es wird heute viel getanzt.",
      "B": "Es tanzt sich heute gut.",
      "C": "Es hat heute viel getanzt.",
      "D": "Es wird heute der Tanz geübt."
    },
    "answer": "A",
    "explanation": "Beim unpersönlichen Passiv steht kein Subjekt-Nominativ, nur ein Platzhalter-„es“. Mit „der Tanz“ gäbe es ein Subjekt, also persönliches Passiv.",
    "id": 809
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Passivumschreibung passt zu „Das Fenster lässt sich nicht öffnen“?",
    "options": {
      "A": "Das Fenster hat nicht geöffnet.",
      "B": "Das Fenster kann nicht geöffnet werden.",
      "C": "Das Fenster ist nicht geöffnet worden.",
      "D": "Das Fenster darf nicht geöffnet haben."
    },
    "answer": "B",
    "explanation": "„Sich lassen + Infinitiv“ entspricht „können + Passiv“. Das Perfekt Passiv würde eine vergangene Handlung bezeichnen.",
    "id": 810
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz ist korrekt? Das Gesetz ... von allen Parteien unterstützt.",
    "options": {
      "A": "wurden",
      "B": "wird",
      "C": "hat",
      "D": "ist"
    },
    "answer": "B",
    "explanation": "Das Vorgangspassiv im Präsens verwendet „wird“ im Singular. „Ist“ ergäbe ein Zustandspassiv, „wurden“ passt nicht zum Singular.",
    "id": 811
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz verwendet eine Passivform mit Modalverb im Präteritum richtig?",
    "options": {
      "A": "Der Plan wurde überarbeiten müssen.",
      "B": "Der Plan musste überarbeitet werden.",
      "C": "Der Plan hat überarbeitet werden müssen.",
      "D": "Der Plan musste überarbeiten worden."
    },
    "answer": "B",
    "explanation": "Modalverb im Präteritum plus Partizip II plus „werden“ ergibt die korrekte Form. Die anderen Reihenfolgen sind falsch, und das Perfekt wäre nur mit Doppelinfinitiv-Konstruktion möglich.",
    "id": 812
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Aussage über das Verb im Nebensatz trifft zu?",
    "options": {
      "A": "Das konjugierte Verb steht am Ende des Nebensatzes.",
      "B": "Das konjugierte Verb steht an erster Stelle des Nebensatzes.",
      "C": "Das konjugierte Verb steht vor der Konjunktion.",
      "D": "Das konjugierte Verb steht an zweiter Stelle des Nebensatzes."
    },
    "answer": "A",
    "explanation": "Im eingeleiteten Nebensatz steht das finite Verb am Ende. An zweiter Stelle steht es im Hauptsatz.",
    "id": 813
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz ist nach den Regeln der Verbstellung korrekt?",
    "options": {
      "A": "Weil sie krank war, blieb sie zu Hause.",
      "B": "Weil war sie krank, blieb sie zu Hause.",
      "C": "Weil sie war krank, blieb sie zu Hause.",
      "D": "Weil sie krank war, sie blieb zu Hause."
    },
    "answer": "A",
    "explanation": "Nach einem vorangestellten Nebensatz beginnt der Hauptsatz mit dem Verb. So entsteht „blieb sie“. Im Nebensatz steht „war“ am Ende.",
    "id": 814
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Konjunktion steht auf Position 0 und verändert die Verbstellung nicht?",
    "options": {
      "A": "obwohl",
      "B": "weil",
      "C": "denn",
      "D": "damit"
    },
    "answer": "C",
    "explanation": "„Denn“ ist eine nebenordnende Konjunktion und lässt die Verbzweitstellung bestehen. „Weil“, „obwohl“ und „damit“ leiten Nebensätze mit Endstellung ein.",
    "id": 815
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz steht richtig im Mittelfeld nach der Regel „temporal, kausal, modal, lokal“?",
    "options": {
      "A": "Er fuhr schnell gestern nach Hause wegen des Streiks.",
      "B": "Er fuhr nach Hause schnell wegen des Streiks gestern.",
      "C": "Er fuhr gestern wegen des Streiks schnell nach Hause.",
      "D": "Er fuhr wegen des Streiks nach Hause schnell gestern."
    },
    "answer": "C",
    "explanation": "Die Grundreihenfolge im Mittelfeld lautet: temporal, kausal, modal, lokal. Die anderen Sätze verschieben die Angaben in ungewöhnliche Reihenfolgen.",
    "id": 816
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welches Satzgefüge enthält eine korrekte Satzklammer?",
    "options": {
      "A": "Sie hat das Projekt gestern endlich abgeschlossen.",
      "B": "Sie hat gestern das Projekt abgeschlossen endlich.",
      "C": "Sie hat gestern endlich abgeschlossen das Projekt.",
      "D": "Sie das Projekt hat gestern endlich abgeschlossen."
    },
    "answer": "A",
    "explanation": "Bei zusammengesetzten Zeiten steht das finite Verb an zweiter, das Partizip am Satzende. Dazwischen liegt das Mittelfeld. Die anderen Varianten brechen die Klammer.",
    "id": 817
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welches Relativpronomen passt? „Die Kollegin, ... ich vertraue, hat das Projekt geleitet.“",
    "options": {
      "A": "den",
      "B": "der",
      "C": "deren",
      "D": "die"
    },
    "answer": "B",
    "explanation": "„Vertrauen“ verlangt den Dativ, also steht das Relativpronomen im Dativ Feminin: „der“.",
    "id": 818
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Form ist richtig? „Der Autor, ... Buch ich gelesen habe, spricht morgen.“",
    "options": {
      "A": "dem",
      "B": "welcher",
      "C": "deren",
      "D": "dessen"
    },
    "answer": "D",
    "explanation": "Das Genitivpronomen für maskuline Bezugswörter lautet „dessen“. „Deren“ wäre feminin oder Plural.",
    "id": 819
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz verwendet „was“ als Relativpronomen richtig?",
    "options": {
      "A": "Das Beste, wem du tun kannst, ist abzuwarten.",
      "B": "Das Beste, was du tun kannst, ist abzuwarten.",
      "C": "Das Beste, das du tun kannst, ist abzuwarten.",
      "D": "Das Beste, wo du tun kannst, ist abzuwarten."
    },
    "answer": "B",
    "explanation": "Nach einem substantivierten Superlativ steht „was“. Die Formen mit „das“ sind umgangssprachlich verbreitet, aber nicht normgerecht, und „wo/wem“ sind falsch.",
    "id": 820
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz enthält einen Relativsatz, der sich auf den ganzen vorigen Satz bezieht?",
    "options": {
      "A": "Er kam zu spät, das alle ärgerte.",
      "B": "Er kam zu spät, was alle ärgerte.",
      "C": "Er kam zu spät, welcher alle ärgerte.",
      "D": "Er kam zu spät, dass alle ärgerte."
    },
    "answer": "B",
    "explanation": "Bezieht sich ein Relativsatz auf einen ganzen Satz, wird „was“ verwendet. „Der“ oder „welcher“ bräuchten ein maskulines Bezugswort.",
    "id": 821
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Form passt? „Das Haus, in ... wir wohnen, wurde 1920 gebaut.“",
    "options": {
      "A": "dessen",
      "B": "das",
      "C": "dem",
      "D": "den"
    },
    "answer": "C",
    "explanation": "„Wohnen in“ fragt nach dem Ort und verlangt den Dativ. Das neutrale Relativpronomen im Dativ ist „dem“.",
    "id": 822
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Umformung ist richtig? „Die Frau, die dort sitzt, ...“ als Partizipialattribut.",
    "options": {
      "A": "Die dort sitzende Frau ...",
      "B": "Die dort gesessene Frau ...",
      "C": "Die Frau dort sitzend ...",
      "D": "Die dort zu sitzende Frau ..."
    },
    "answer": "A",
    "explanation": "Ein aktives, gleichzeitiges Geschehen wird mit Partizip I vor dem Nomen wiedergegeben. „Zu sitzende“ gibt es nicht, und „gesessene“ passt nicht zur Gleichzeitigkeit.",
    "id": 823
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz ist grammatisch richtig?",
    "options": {
      "A": "Die Studie, auf der Ergebnisse die Empfehlung beruht, ist neu.",
      "B": "Die Studie, auf deren Ergebnissen die Empfehlung beruht, ist neu.",
      "C": "Die Studie, auf dessen Ergebnissen die Empfehlung beruht, ist neu.",
      "D": "Die Studie, auf die Ergebnissen die Empfehlung beruht, ist neu."
    },
    "answer": "B",
    "explanation": "„Studie“ ist feminin, daher wird „deren“ als Genitivpronomen mit Präposition verwendet. „Dessen“ oder falsche Kasus sind nicht möglich.",
    "id": 824
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz ist ein korrektes Passiv mit zwei Objekten, wobei das Dativobjekt Subjekt wird (Dativpassiv)?",
    "options": {
      "A": "Sie wird das Buch geschenkt.",
      "B": "Ihr wird das Buch geschenkt bekommen.",
      "C": "Sie bekommt das Buch geschenkt.",
      "D": "Sie hat das Buch geschenkt worden."
    },
    "answer": "C",
    "explanation": "Das Bekommen-Passiv macht das Dativobjekt zum Subjekt. Es wird mit „bekommen + Partizip II“ gebildet. Die anderen Varianten sind falsch gebildet.",
    "id": 825
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz ist inhaltlich ein Passiv ohne „werden“?",
    "options": {
      "A": "Das Problem ist zu lösen.",
      "B": "Das Problem löst sich nicht.",
      "C": "Das Problem hat gelöst.",
      "D": "Das Problem wird gelöst haben."
    },
    "answer": "A",
    "explanation": "„Sein + zu + Infinitiv“ trägt passive Bedeutung (muss gelöst werden). „Sich lösen“ wäre reflexiv, die anderen Formen sind kein Passiv.",
    "id": 826
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Wie wird der Satz „Man darf hier nicht parken.“ im Passiv ohne Subjekt wiedergegeben?",
    "options": {
      "A": "Hier ist nicht geparkt worden dürfen.",
      "B": "Hier wird nicht parken dürfen.",
      "C": "Hier darf nicht parken werden.",
      "D": "Hier darf nicht geparkt werden."
    },
    "answer": "D",
    "explanation": "Unpersönliches Passiv mit Modalverb: Modalverb + Partizip II + „werden“. Die anderen Varianten sind morphologisch falsch.",
    "id": 827
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz enthält eine korrekte Konjunktion zur Einleitung eines Finalsatzes?",
    "options": {
      "A": "Sie lernt Deutsch, damit in Wien sie arbeiten kann.",
      "B": "Sie lernt Deutsch, damit kann sie in Wien arbeiten.",
      "C": "Sie lernt Deutsch, damit sie in Wien arbeiten kann.",
      "D": "Sie lernt Deutsch, damit sie in Wien arbeitet kann."
    },
    "answer": "C",
    "explanation": "„Damit“ leitet einen Nebensatz mit Verbendstellung ein. Beim Modalverb am Ende steht „kann“ nach dem Infinitiv. Die anderen Sätze brechen diese Regel.",
    "id": 828
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz verbindet zwei Hauptsätze korrekt mit „deshalb“?",
    "options": {
      "A": "Es regnete stark, deshalb zu Hause blieben wir.",
      "B": "Es regnete stark, deshalb wir zu Hause blieben.",
      "C": "Es regnete stark, deshalb wir blieben zu Hause.",
      "D": "Es regnete stark, deshalb blieben wir zu Hause."
    },
    "answer": "D",
    "explanation": "„Deshalb“ ist ein Konjunktionaladverb und steht auf Position 1, dann folgt das Verb an Position 2. Die anderen Varianten stellen das Verb falsch.",
    "id": 829
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz hat ein korrektes Nachfeld?",
    "options": {
      "A": "Er über die lange Wartezeit hat sich beschwert.",
      "B": "Er hat über die lange Wartezeit beschwert sich.",
      "C": "Er hat sich beschwert über die lange Wartezeit.",
      "D": "Er hat sich beschwert die über lange Wartezeit."
    },
    "answer": "C",
    "explanation": "Präpositionalgruppen können ins Nachfeld ausgeklammert werden, das Partizip bleibt am Ende der Satzklammer. Die anderen Sätze zerstören die Klammer oder die Wortgruppe.",
    "id": 830
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Relativsatz ist korrekt gebildet? „Die Kinder, ... wir geholfen haben, sind jetzt fort.“",
    "options": {
      "A": "die",
      "B": "den",
      "C": "deren",
      "D": "denen"
    },
    "answer": "D",
    "explanation": "„Helfen“ verlangt den Dativ, und im Plural lautet das Relativpronomen „denen“.",
    "id": 831
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welche Aussage zu „welcher“ als Relativpronomen ist richtig?",
    "options": {
      "A": "Es ist stilistisch gehobener und im Genitiv nicht gebräuchlich.",
      "B": "Es ersetzt „was“ bei Bezug auf einen ganzen vorangehenden Satz.",
      "C": "Es kommt in Relativsätzen nicht vor und wird durch „dass“ ersetzt.",
      "D": "Es steht im Plural und nach Präpositionen im Dativ Plural."
    },
    "answer": "A",
    "explanation": "„Welcher/welche/welches“ ist eine gehobene Variante des Relativpronomens, im Genitiv aber nicht gebräuchlich. „Was“ wird dadurch nicht ersetzt.",
    "id": 832
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz verwendet die Passiv-Konjunktiv-Form richtig? Er sagte, der Bericht ...",
    "options": {
      "A": "hat noch überarbeitet.",
      "B": "werde noch überarbeitet.",
      "C": "würde noch überarbeitet haben.",
      "D": "wird noch überarbeitet haben."
    },
    "answer": "B",
    "explanation": "In der indirekten Rede steht der Konjunktiv I: „werde überarbeitet“. Die anderen Formen sind kein Konjunktiv I oder falsch gebildet.",
    "id": 833
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz verwendet das Passiv im Plusquamperfekt korrekt?",
    "options": {
      "A": "Der Vertrag war schon unterschrieben geworden.",
      "B": "Der Vertrag hatte schon unterschrieben worden.",
      "C": "Der Vertrag wurde schon unterschrieben worden.",
      "D": "Der Vertrag war schon unterschrieben worden."
    },
    "answer": "D",
    "explanation": "Das Plusquamperfekt Passiv bildet sich mit „war + Partizip II + worden“. „Geworden“ und „hatte“ gehören nicht in diese Konstruktion.",
    "id": 834
  },
  {
    "domain": "grammatik_passiv_satz",
    "question": "Welcher Satz enthält ein korrekt gestelltes „nicht“ in einem Satz mit Satzklammer?",
    "options": {
      "A": "Ich habe nicht ihn gestern gesehen.",
      "B": "Ich nicht habe ihn gestern gesehen.",
      "C": "Ich habe ihn gestern nicht gesehen.",
      "D": "Ich habe ihn gestern gesehen nicht."
    },
    "answer": "C",
    "explanation": "Die Satznegation steht in der Regel vor dem Partizip am Ende der Satzklammer. Die anderen Stellungen verändern den Sinn oder sind ungrammatisch.",
    "id": 835
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz ist grammatisch korrekt?",
    "options": {
      "A": "Obwohl es stark regnete, das Konzert fand im Freien statt.",
      "B": "Obwohl es regnete stark, fand das Konzert im Freien statt.",
      "C": "Obwohl regnete es stark, fand das Konzert im Freien statt.",
      "D": "Obwohl es stark regnete, fand das Konzert im Freien statt."
    },
    "answer": "D",
    "explanation": "Obwohl leitet einen Nebensatz ein, in dem das konjugierte Verb am Ende steht. Im Hauptsatz folgt danach ohne Zusatzwort sofort das Verb an erster Stelle.",
    "id": 836
  },
  {
    "domain": "konnektoren",
    "question": "Welches Wort ergänzt den Satz richtig: Der Bericht ist lang, ___ lässt er sich gut lesen.",
    "options": {
      "A": "sofern",
      "B": "dennoch",
      "C": "nachdem",
      "D": "deshalb"
    },
    "answer": "B",
    "explanation": "Dennoch drückt einen Gegensatz aus: Trotz der Länge ist der Text gut lesbar. Deshalb meint eine Folge, nachdem eine zeitliche Abfolge und sofern eine Bedingung.",
    "id": 837
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Konnektor leitet einen Grund ein, der als bekannt oder zusätzlich vorausgesetzt wird?",
    "options": {
      "A": "sobald",
      "B": "zumal",
      "C": "wohingegen",
      "D": "geschweige denn"
    },
    "answer": "B",
    "explanation": "Zumal fügt einen zusätzlichen, verstärkenden Grund an. Sobald ist temporal, wohingegen drückt Gegensatz aus, geschweige denn steigert eine Verneinung.",
    "id": 838
  },
  {
    "domain": "konnektoren",
    "question": "Welche Satzstellung ist nach dem Konnektor denn richtig?",
    "options": {
      "A": "Wir bleiben zu Hause, denn das Wetter schlecht ist.",
      "B": "Wir bleiben zu Hause, denn das Wetter ist schlecht.",
      "C": "Wir bleiben zu Hause, denn ist das Wetter schlecht.",
      "D": "Wir bleiben zu Hause, denn schlecht ist das Wetter nämlich."
    },
    "answer": "B",
    "explanation": "Denn ist eine nebenordnende Konjunktion auf Position null und verändert die Wortstellung nicht. Subjekt und Verb behalten ihre normale Reihenfolge.",
    "id": 839
  },
  {
    "domain": "konnektoren",
    "question": "Wählen Sie den korrekten Satz mit deshalb.",
    "options": {
      "A": "Die Mieten steigen, deshalb ziehen viele Familien aufs Land.",
      "B": "Die Mieten steigen, deshalb viele Familien ziehen aufs Land.",
      "C": "Die Mieten steigen, deshalb ziehen aufs Land viele Familien nicht.",
      "D": "Die Mieten steigen, deshalb aufs Land ziehen viele Familien."
    },
    "answer": "A",
    "explanation": "Deshalb steht auf Position eins, daher folgt unmittelbar das Verb an zweiter Stelle und das Subjekt danach. Die anderen Varianten stellen das Verb falsch.",
    "id": 840
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Konnektor drückt eine Bedingung aus, wobei eine Ausnahme genannt wird?",
    "options": {
      "A": "geschweige denn",
      "B": "indessen",
      "C": "es sei denn",
      "D": "zumal"
    },
    "answer": "C",
    "explanation": "Es sei denn nennt die einzige Ausnahme, unter der eine Aussage nicht gilt. Geschweige denn steigert eine Verneinung, zumal liefert einen zusätzlichen Grund.",
    "id": 841
  },
  {
    "domain": "konnektoren",
    "question": "Welche Konstruktion ist richtig?",
    "options": {
      "A": "Je mehr er übte, desto wurde er besser.",
      "B": "Je mehr er übte, desto besser wurde er.",
      "C": "Je mehr übte er, umso besser er wurde.",
      "D": "Je mehr er übte, desto er besser wurde."
    },
    "answer": "B",
    "explanation": "Bei je ... desto folgt auf je ein Nebensatz mit Verb am Ende, im desto-Satz steht das Verb an zweiter Stelle direkt nach desto plus Komparativ.",
    "id": 842
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz verwendet nicht nur ... sondern auch korrekt?",
    "options": {
      "A": "Das Projekt ist nicht nur teuer, sondern teuer auch zeitaufwendig.",
      "B": "Das Projekt ist nicht nur teuer, aber auch gar nicht zeitaufwendig.",
      "C": "Das Projekt ist nicht nur teuer, sondern auch zeitaufwendig.",
      "D": "Das Projekt nicht nur ist teuer, sondern auch ist zeitaufwendig."
    },
    "answer": "C",
    "explanation": "Das zweiteilige Konnektorenpaar verbindet gleichwertige Satzglieder. Beide Glieder stehen parallel, und sondern auch bleibt unverändert.",
    "id": 843
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz drückt ein Mittel mit indem aus?",
    "options": {
      "A": "Man spart Energie, indem man schaltet Geräte ganz aus.",
      "B": "Man spart Energie, indem Geräte ganz ausgeschaltet werden man.",
      "C": "Man spart Energie, indem man Geräte vollständig ausschaltet.",
      "D": "Man spart Energie, indem aus man ganz Geräte schaltet."
    },
    "answer": "C",
    "explanation": "Indem leitet einen Nebensatz ein, der angibt, auf welche Weise etwas erreicht wird. Das Verb steht am Satzende.",
    "id": 844
  },
  {
    "domain": "konnektoren",
    "question": "Welche Aussage über sodass und so dass trifft zu?",
    "options": {
      "A": "Beide Schreibweisen sind erlaubt und leiten einen Folgesatz ein.",
      "B": "Beide Formen leiten einen Bedingungssatz mit Verb in Zweitstellung ein.",
      "C": "Sodass ist zulässig, die Trennung in so dass gilt als Fehler.",
      "D": "Sodass leitet einen Gegensatz ein, so dass einen Grund."
    },
    "answer": "A",
    "explanation": "Beide Schreibweisen sind laut Regelwerk korrekt und drücken eine Folge aus. Es handelt sich weder um einen Gegensatz noch um eine Bedingung.",
    "id": 845
  },
  {
    "domain": "konnektoren",
    "question": "Welches Wort passt: Er hat nicht einmal angerufen, ___ denn einen Brief geschrieben.",
    "options": {
      "A": "geschweige",
      "B": "stattdessen",
      "C": "andernfalls",
      "D": "wenngleich"
    },
    "answer": "A",
    "explanation": "Geschweige denn verstärkt eine Verneinung: Wenn schon das Geringere nicht geschieht, dann erst recht nicht das Größere. Die anderen Wörter ergeben hier keinen Sinn.",
    "id": 846
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Konnektor leitet einen Konzessivsatz ein?",
    "options": {
      "A": "nachdem",
      "B": "andernfalls",
      "C": "stattdessen",
      "D": "wenngleich"
    },
    "answer": "D",
    "explanation": "Wenngleich entspricht obwohl und räumt einen Gegensatz ein. Nachdem und sobald sind zeitlich, damit nennt einen Zweck.",
    "id": 847
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz drückt einen Zweck korrekt aus?",
    "options": {
      "A": "Sie lernt täglich Vokabeln, damit sie im Gespräch sicherer wird.",
      "B": "Sie lernt täglich Vokabeln, damit sie wird im Gespräch sicherer.",
      "C": "Sie lernt täglich Vokabeln, damit wurde sie im Gespräch sicherer.",
      "D": "Sie lernt täglich Vokabeln, weil damit im Gespräch sicherer sie wird."
    },
    "answer": "A",
    "explanation": "Damit leitet einen Finalsatz ein und verlangt das Verb am Ende. Der Zweck liegt in der Zukunft, nicht in der Vergangenheit.",
    "id": 848
  },
  {
    "domain": "konnektoren",
    "question": "Wann verwendet man um ... zu statt damit?",
    "options": {
      "A": "Wenn die beiden Sätze unterschiedliche Subjekte haben und keinen Zweck nennen.",
      "B": "Wenn ein Gegensatz zwischen zwei Aussagen betont wird.",
      "C": "Wenn beide Sätze dasselbe Subjekt haben und ein Zweck ausgedrückt wird.",
      "D": "Wenn ein Grund in der Vergangenheit ausgedrückt werden soll."
    },
    "answer": "C",
    "explanation": "Die Infinitivkonstruktion um ... zu setzt gleiche Subjekte voraus. Bei verschiedenen Subjekten muss damit stehen.",
    "id": 849
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz ist korrekt?",
    "options": {
      "A": "Er hat die Prüfung bestanden, ohne dass viel gelernt er hat.",
      "B": "Er hat die Prüfung bestanden, ohne dass er viel gelernt hat.",
      "C": "Er hat die Prüfung bestanden, ohne dass er hat viel gelernt.",
      "D": "Er hat die Prüfung bestanden, ohne dass hat er viel gelernt."
    },
    "answer": "B",
    "explanation": "Ohne dass leitet einen Nebensatz ein, das konjugierte Verb steht am Ende. Der Satz drückt aus, dass etwas Erwartetes fehlt.",
    "id": 850
  },
  {
    "domain": "konnektoren",
    "question": "Welche Bedeutung hat wohingegen?",
    "options": {
      "A": "Es nennt eine Ursache für das Geschehen.",
      "B": "Es kündigt einen Zeitpunkt in der Zukunft an.",
      "C": "Es stellt zwei Sachverhalte gegenüber.",
      "D": "Es drückt eine Bedingung aus."
    },
    "answer": "C",
    "explanation": "Wohingegen verbindet Nebensätze, die einen Gegensatz betonen, ähnlich wie während. Es ist keine Konjunktion für Ursache, Bedingung oder Zeit.",
    "id": 851
  },
  {
    "domain": "konnektoren",
    "question": "Ergänzen Sie: ___ ich genügend Zeit habe, helfe ich dir gern beim Umzug.",
    "options": {
      "A": "Nachdem",
      "B": "Obgleich",
      "C": "Sofern",
      "D": "Zumal"
    },
    "answer": "C",
    "explanation": "Sofern leitet eine Bedingung ein und bedeutet wenn. Obgleich ist konzessiv, nachdem zeitlich und zumal begründend.",
    "id": 852
  },
  {
    "domain": "konnektoren",
    "question": "Welches Wort drückt eine Folge aus und steht auf Position eins?",
    "options": {
      "A": "falls",
      "B": "wohingegen",
      "C": "zumal",
      "D": "folglich"
    },
    "answer": "D",
    "explanation": "Folglich ist ein Konjunktionaladverb und leitet eine Konsequenz ein. Wohingegen, zumal und falls leiten Nebensätze ein.",
    "id": 853
  },
  {
    "domain": "konnektoren",
    "question": "Welche Satzstellung nach trotzdem ist richtig?",
    "options": {
      "A": "Es regnete, trotzdem gingen wir spazieren.",
      "B": "Es regnete, trotzdem spazieren gingen wir nicht.",
      "C": "Es regnete, trotzdem wir spazieren gingen.",
      "D": "Es regnete, trotzdem wir gingen spazieren."
    },
    "answer": "A",
    "explanation": "Trotzdem ist ein Adverb auf Position eins, daher folgt das Verb direkt danach. Mit Verb am Ende wäre nur obwohl möglich.",
    "id": 854
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Konnektor passt: Man ersetzt die Heizung, ___ der Verbrauch sinkt.",
    "options": {
      "A": "da",
      "B": "bevor",
      "C": "obwohl",
      "D": "damit"
    },
    "answer": "D",
    "explanation": "Damit nennt das Ziel der Handlung. Obwohl widerspricht der Logik, da nennt einen bekannten Grund, bevor eine zeitliche Reihenfolge.",
    "id": 855
  },
  {
    "domain": "konnektoren",
    "question": "Welche Aussage über da und weil ist richtig?",
    "options": {
      "A": "Da leitet einen Hauptsatz ein und verlangt Zweitstellung, weil einen Nebensatz.",
      "B": "Da und weil sind austauschbar und unterscheiden sich weder im Stil noch in der Betonung.",
      "C": "Da leitet einen Gegensatz ein, weil eine Bedingung, die erfüllt sein muss.",
      "D": "Da steht oft am Satzanfang und nennt einen bekannten Grund, weil betont den neuen Grund."
    },
    "answer": "D",
    "explanation": "Beide Konjunktionen leiten Kausalsätze ein. Da wird bevorzugt vorangestellt, wenn der Grund bekannt ist, weil rückt den Grund stärker in den Fokus.",
    "id": 856
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz verwendet während als Gegensatz?",
    "options": {
      "A": "Während des Konzerts haben wir viel gelacht und danach laut geklatscht.",
      "B": "Während Anna Medizin studiert, arbeitet ihr Bruder als Elektriker.",
      "C": "Während ich einkaufe, kocht die Suppe auf dem Herd weiter.",
      "D": "Während der Fahrt nach Hause hat es zu schneien begonnen."
    },
    "answer": "B",
    "explanation": "Im Satz mit Anna und ihrem Bruder stehen zwei Tätigkeiten im Kontrast. In den anderen Beispielen drückt während nur Gleichzeitigkeit aus.",
    "id": 857
  },
  {
    "domain": "konnektoren",
    "question": "Welche Form passt: Weder das Hotel ___ das Restaurant waren zu empfehlen.",
    "options": {
      "A": "sondern",
      "B": "oder",
      "C": "aber",
      "D": "noch"
    },
    "answer": "D",
    "explanation": "Weder ... noch bildet ein verneintes Paar. Oder, sondern und aber gehören zu anderen Konnektorenpaaren.",
    "id": 858
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz enthält entweder ... oder richtig?",
    "options": {
      "A": "Wir fahren entweder mit dem Zug oder mit dem Bus.",
      "B": "Wir fahren entweder mit dem Zug, weil mit dem Bus.",
      "C": "Wir fahren entweder mit dem Zug und mit dem Bus.",
      "D": "Wir fahren entweder mit dem Zug aber mit dem Bus."
    },
    "answer": "A",
    "explanation": "Entweder ... oder schließt eine der beiden Möglichkeiten aus. Und, aber und weil passen nicht in diese Struktur.",
    "id": 859
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Konnektor verbindet zwei Aussagen mit Einräumung und Gegenposition (zwar ... aber)?",
    "options": {
      "A": "Er ist zwar jung, sodass sehr erfahren.",
      "B": "Er ist zwar jung, damit sehr erfahren.",
      "C": "Er ist zwar jung, weil sehr erfahren.",
      "D": "Er ist zwar jung, aber sehr erfahren."
    },
    "answer": "D",
    "explanation": "Zwar räumt etwas ein, aber leitet den Gegensatz ein. Weil, sodass und damit passen inhaltlich nicht.",
    "id": 860
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz ist temporal korrekt mit nachdem?",
    "options": {
      "A": "Nachdem er gegessen werden hatte, räumte er die Küche auf.",
      "B": "Nachdem er aß, räumte er die Küche auf.",
      "C": "Nachdem er gegessen hatte, räumte er die Küche auf.",
      "D": "Nachdem er essen würde, räumte er die Küche auf."
    },
    "answer": "C",
    "explanation": "Nachdem verlangt im Nebensatz meist das Plusquamperfekt, wenn der Hauptsatz im Präteritum steht. Die anderen Zeitformen stimmen nicht.",
    "id": 861
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Konnektor bedeutet in etwa trotz der Tatsache, dass?",
    "options": {
      "A": "nachdem",
      "B": "solange",
      "C": "seitdem",
      "D": "obgleich"
    },
    "answer": "D",
    "explanation": "Obgleich ist gleichbedeutend mit obwohl und gehört zu den Konzessivsätzen. Nachdem und seitdem sind zeitlich, solange beschreibt die Dauer.",
    "id": 862
  },
  {
    "domain": "konnektoren",
    "question": "Wie lautet der Satz richtig mit seit(dem)?",
    "options": {
      "A": "Seitdem sie in Wien wohnt, besucht sie regelmäßig Konzerte.",
      "B": "Seitdem sie wohnt in Wien, besucht sie regelmäßig Konzerte.",
      "C": "Seitdem sie in Wien wohnt, sie besucht regelmäßig Konzerte.",
      "D": "Seitdem wohnt sie in Wien, besucht sie regelmäßig Konzerte."
    },
    "answer": "A",
    "explanation": "Seitdem leitet einen Nebensatz mit Verb am Ende ein, der Hauptsatz beginnt dann mit dem Verb. Die anderen Reihenfolgen sind falsch.",
    "id": 863
  },
  {
    "domain": "konnektoren",
    "question": "Welche Aussage über anstatt dass trifft zu?",
    "options": {
      "A": "Es drückt aus, dass etwas anderes geschieht als erwartet.",
      "B": "Es kündigt ein Ziel an, das noch erreicht werden soll.",
      "C": "Es verbindet zwei Sätze zeitlich, ohne einen Gegensatz auszudrücken.",
      "D": "Es nennt eine Bedingung, die für den Hauptsatz erfüllt sein muss."
    },
    "answer": "A",
    "explanation": "Anstatt dass nennt die erwartete, aber nicht eingetretene Alternative. Mit Zweck, Bedingung oder reiner Zeit hat es nichts zu tun.",
    "id": 864
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz verwendet insofern als richtig?",
    "options": {
      "A": "Die Studie überzeugt insofern, als berücksichtigt sie auch Langzeitdaten.",
      "B": "Die Studie überzeugt insofern, als sie auch Langzeitdaten berücksichtigt.",
      "C": "Die Studie überzeugt insofern, ob sie auch Langzeitdaten berücksichtigt.",
      "D": "Die Studie überzeugt insofern, weil als sie auch Langzeitdaten berücksichtigt."
    },
    "answer": "B",
    "explanation": "Insofern ... als schränkt die Aussage ein und begründet sie zugleich. Nach als steht ein Nebensatz mit Verb am Ende.",
    "id": 865
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Konnektor drückt eine Voraussetzung besonders streng aus?",
    "options": {
      "A": "ungeachtet dessen",
      "B": "vorausgesetzt, dass",
      "C": "geschweige denn, dass",
      "D": "abgesehen davon, dass"
    },
    "answer": "B",
    "explanation": "Vorausgesetzt, dass nennt eine zwingende Bedingung. Abgesehen davon schließt etwas aus, die anderen Konnektoren haben andere Funktionen.",
    "id": 866
  },
  {
    "domain": "konnektoren",
    "question": "Wählen Sie die korrekte Satzverbindung.",
    "options": {
      "A": "Die Firma wächst, wohingegen die Konkurrenz abbaut Stellen.",
      "B": "Die Firma wächst, wohingegen die Konkurrenz Stellen abbaut.",
      "C": "Die Firma wächst, wohingegen die Konkurrenz Stellen abgebaut hat nicht.",
      "D": "Die Firma wächst, wohingegen baut die Konkurrenz Stellen ab."
    },
    "answer": "B",
    "explanation": "Wohingegen leitet einen Nebensatz ein, in dem das Verb am Ende steht. Die anderen Optionen stellen das Verb falsch.",
    "id": 867
  },
  {
    "domain": "konnektoren",
    "question": "Was bedeutet infolgedessen?",
    "options": {
      "A": "Als Folge davon",
      "B": "Im Anschluss daran",
      "C": "Bevor es geschah",
      "D": "Obwohl das so war"
    },
    "answer": "A",
    "explanation": "Infolgedessen ist ein Adverb und bezeichnet eine Konsequenz. Es drückt weder Gegensatz noch Zeit aus.",
    "id": 868
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz verwendet angesichts passend?",
    "options": {
      "A": "Angesichts der hohen Energiepreise planen viele Betriebe Einsparungen.",
      "B": "Angesichts, dass Energiepreise hoch, planen viele Betriebe.",
      "C": "Angesichts der hohen Energiepreise, dass viele Betriebe planen, Einsparungen.",
      "D": "Angesichts planen viele Betriebe, weil Energiepreise hoch sind."
    },
    "answer": "A",
    "explanation": "Angesichts ist eine Präposition mit Genitiv und leitet keinen Nebensatz ein. Hier verbindet sie das Nomen mit dem Hauptsatz korrekt.",
    "id": 869
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Konnektor leitet eine Konsequenz mit Bezug auf eine Behauptung ein?",
    "options": {
      "A": "sofern",
      "B": "wohingegen",
      "C": "demnach",
      "D": "anstatt"
    },
    "answer": "C",
    "explanation": "Demnach zieht aus einer Aussage einen Schluss und wird ähnlich wie also verwendet. Wohingegen, sofern und anstatt haben andere Funktionen.",
    "id": 870
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz verbindet sowohl ... als auch richtig?",
    "options": {
      "A": "Sowohl die Kosten sondern auch der Zeitplan wurden angepasst.",
      "B": "Sowohl die Kosten wie auch dem Zeitplan wurden angepasst.",
      "C": "Sowohl die Kosten als auch der Zeitplan wurden angepasst.",
      "D": "Sowohl die Kosten oder der Zeitplan wurden angepasst."
    },
    "answer": "C",
    "explanation": "Sowohl ... als auch verbindet gleichrangig zwei Elemente. Wie auch, sondern und oder sind hier fehl am Platz.",
    "id": 871
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz drückt Bedingung mit falls aus?",
    "options": {
      "A": "Falls der Zug Verspätung hat, nehmen wir ein Taxi.",
      "B": "Falls der Zug hat Verspätung, nehmen wir ein Taxi.",
      "C": "Falls der Zug Verspätung hat, wir nehmen ein Taxi.",
      "D": "Falls hat der Zug Verspätung, nehmen wir ein Taxi."
    },
    "answer": "A",
    "explanation": "Falls leitet einen Nebensatz mit Verb am Ende ein. Der Hauptsatz beginnt anschließend mit dem Verb.",
    "id": 872
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz verwendet bevor korrekt?",
    "options": {
      "A": "Bevor verlassen wir das Haus, schließen wir alle Fenster.",
      "B": "Bevor wir das Haus verlassen, schließen wir alle Fenster.",
      "C": "Bevor wir das Haus verlassen, wir schließen alle Fenster.",
      "D": "Bevor wir verlassen das Haus, schließen wir alle Fenster."
    },
    "answer": "B",
    "explanation": "Bevor ist temporal und verlangt das Verb am Ende des Nebensatzes. Danach folgt der Hauptsatz mit Verb in Position eins.",
    "id": 873
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Konnektor kündigt eine Einschränkung an?",
    "options": {
      "A": "folglich",
      "B": "infolgedessen",
      "C": "demnach",
      "D": "allerdings"
    },
    "answer": "D",
    "explanation": "Allerdings schränkt eine vorherige Aussage ein. Demnach, folglich und infolgedessen leiten Schlussfolgerungen ein.",
    "id": 874
  },
  {
    "domain": "konnektoren",
    "question": "Was bedeutet nichtsdestotrotz?",
    "options": {
      "A": "Unter der Bedingung",
      "B": "Trotz allem",
      "C": "Aus diesem Grund",
      "D": "Zu einem späteren Zeitpunkt"
    },
    "answer": "B",
    "explanation": "Nichtsdestotrotz bedeutet dennoch und gehört zu den konzessiven Adverbien. Es drückt weder Grund noch Zeit noch Bedingung aus.",
    "id": 875
  },
  {
    "domain": "konnektoren",
    "question": "Welche Aussage über sobald ist richtig?",
    "options": {
      "A": "Es leitet einen Gegensatz ein und verlangt das Verb in Zweitstellung im Hauptsatz.",
      "B": "Es leitet einen Nebensatz ein und bezeichnet den Zeitpunkt, an dem etwas beginnt.",
      "C": "Es ist ein Adverb und hat keinen Einfluss auf die Satzstellung im Satz.",
      "D": "Es nennt einen Zweck und kann deshalb durch damit ersetzt werden."
    },
    "answer": "B",
    "explanation": "Sobald bedeutet in dem Moment, in dem, und verlangt das Verb am Ende. Es ist keine Konjunktion für Gegensatz oder Zweck.",
    "id": 876
  },
  {
    "domain": "konnektoren",
    "question": "Welche Variante zeigt eine korrekte Textverknüpfung?",
    "options": {
      "A": "Die Nachfrage steigt; infolgedessen die Produktion erhöhen die Hersteller.",
      "B": "Die Nachfrage steigt; infolgedessen die Hersteller erhöhen ihre Produktion.",
      "C": "Die Nachfrage steigt; infolgedessen erhöhen die Hersteller ihre Produktion.",
      "D": "Die Nachfrage steigt; infolgedessen ihre Produktion erhöhen die Hersteller nicht."
    },
    "answer": "C",
    "explanation": "Infolgedessen steht auf Position eins, sodass das Verb direkt folgt. Die anderen Reihenfolgen verstoßen gegen die Verbzweitstellung.",
    "id": 877
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Konnektor kann als Gegensatz am Satzanfang stehen?",
    "options": {
      "A": "Dagegen",
      "B": "Solange",
      "C": "Damit",
      "D": "Falls"
    },
    "answer": "A",
    "explanation": "Dagegen als Adverb kann einen Gegensatz einleiten. Solange, falls und damit leiten Nebensätze ein.",
    "id": 878
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz bildet eine korrekte Folge mit sodass?",
    "options": {
      "A": "Der Motor überhitzte, sodass die Fahrt musste abgebrochen werden.",
      "B": "Der Motor überhitzte, sodass die Fahrt abgebrochen werden musste.",
      "C": "Der Motor überhitzte, sodass musste die Fahrt abgebrochen werden.",
      "D": "Der Motor überhitzte, sodass abgebrochen werden die Fahrt musste."
    },
    "answer": "B",
    "explanation": "Sodass leitet einen Folgesatz mit Verb am Ende ein. Das Modalverb steht dabei an letzter Stelle nach dem Partizip.",
    "id": 879
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz verwendet obwohl richtig?",
    "options": {
      "A": "Obwohl der Preis ist hoch, kaufen viele das Produkt.",
      "B": "Obwohl der Preis hoch ist, viele kaufen das Produkt.",
      "C": "Obwohl der Preis hoch ist, kaufen viele das Produkt.",
      "D": "Obwohl ist der Preis hoch, kaufen viele das Produkt."
    },
    "answer": "C",
    "explanation": "Nach obwohl steht das Verb am Ende, im folgenden Hauptsatz an erster Stelle. Die anderen Sätze halten diese Regel nicht ein.",
    "id": 880
  },
  {
    "domain": "konnektoren",
    "question": "Welche Aussage über ausgenommen, dass ist richtig?",
    "options": {
      "A": "Es nennt die Ausnahme von einer vorher aufgestellten Regel.",
      "B": "Es drückt aus, dass etwas im Anschluss an etwas anderes geschieht.",
      "C": "Es verbindet gleichrangige Aussagen mit dem Sinn und.",
      "D": "Es kündigt eine Folge an, die dann eintreten wird."
    },
    "answer": "A",
    "explanation": "Ausgenommen, dass bezeichnet eine Ausnahme. Es ist weder additiv noch temporal noch konsekutiv.",
    "id": 881
  },
  {
    "domain": "konnektoren",
    "question": "Welche Wendung drückt Gleichzeitigkeit aus?",
    "options": {
      "A": "nachträglich",
      "B": "anschließend",
      "C": "vorausgehend",
      "D": "währenddessen"
    },
    "answer": "D",
    "explanation": "Währenddessen bezeichnet, dass zwei Vorgänge parallel ablaufen. Nachdem und bevor stehen für Vorzeitigkeit oder Nachzeitigkeit.",
    "id": 882
  },
  {
    "domain": "konnektoren",
    "question": "Welche Wendung verbindet zwei Aussagen zu einem Ergebnis?",
    "options": {
      "A": "obgleich",
      "B": "zwar",
      "C": "somit",
      "D": "dagegen"
    },
    "answer": "C",
    "explanation": "Somit zieht aus Vorangegangenem einen Schluss. Dagegen, zwar und obgleich stellen Gegensätze her.",
    "id": 883
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Konnektor passt: ___ sich die Kosten erhöhen, lehnen viele Bürger die Reform ab.",
    "options": {
      "A": "Damit",
      "B": "Sodass",
      "C": "Obwohl",
      "D": "Da"
    },
    "answer": "D",
    "explanation": "Da nennt einen bekannten Grund. Obwohl ergäbe einen Gegensatz, damit einen Zweck, und sodass leitet eine Folge ein und kann einen Satz nicht eröffnen.",
    "id": 884
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz zeigt korrekte Wortstellung mit darum?",
    "options": {
      "A": "Das Medikament wirkt sehr schnell, darum es oft verschrieben wird.",
      "B": "Das Medikament wirkt sehr schnell, darum es wird oft verschrieben.",
      "C": "Das Medikament wirkt sehr schnell, darum wird es oft verschrieben.",
      "D": "Das Medikament wirkt sehr schnell, darum oft verschrieben wird es."
    },
    "answer": "C",
    "explanation": "Darum steht auf Position eins, danach folgt das Verb. Das Subjekt steht nach dem Verb.",
    "id": 885
  },
  {
    "domain": "konnektoren",
    "question": "Welche Aussage über sofern stimmt?",
    "options": {
      "A": "Es ist ein Adverb des Gegensatzes und steht auf Position eins.",
      "B": "Es ist eine Präposition mit Genitiv.",
      "C": "Es ist ein Zeitadverb und bedeutet gestern.",
      "D": "Es ist eine Konjunktion der Bedingung und verlangt das Verb am Ende."
    },
    "answer": "D",
    "explanation": "Sofern ist eine subordinierende Konjunktion mit konditionaler Bedeutung. Daher steht das Verb im Nebensatz am Ende.",
    "id": 886
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Konnektor leitet einen Gegensatz zu einer Erwartung ein?",
    "options": {
      "A": "jedoch",
      "B": "somit",
      "C": "deshalb",
      "D": "folglich"
    },
    "answer": "A",
    "explanation": "Jedoch drückt einen Kontrast aus. Somit, folglich und deshalb leiten Folgen ein.",
    "id": 887
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz verwendet solange richtig?",
    "options": {
      "A": "Solange das Wetter, hält bleiben wir im Garten.",
      "B": "Solange das Wetter hält, bleiben wir im Garten.",
      "C": "Solange das Wetter hält, wir bleiben im Garten.",
      "D": "Solange hält das Wetter, bleiben wir im Garten."
    },
    "answer": "B",
    "explanation": "Solange leitet einen temporalen Nebensatz mit Verb am Ende ein. Danach beginnt der Hauptsatz mit dem Verb.",
    "id": 888
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Konnektor drückt eine zusätzliche Information mit Gewicht aus?",
    "options": {
      "A": "stattdessen",
      "B": "demgegenüber",
      "C": "andernfalls",
      "D": "darüber hinaus"
    },
    "answer": "D",
    "explanation": "Darüber hinaus fügt ein weiteres Argument hinzu. Stattdessen und andernfalls bieten Alternativen, dennoch einen Gegensatz.",
    "id": 889
  },
  {
    "domain": "konnektoren",
    "question": "Welcher Satz verwendet andernfalls korrekt?",
    "options": {
      "A": "Wir müssen die Frist einhalten, andernfalls wir verlieren den Auftrag.",
      "B": "Wir müssen die Frist einhalten, andernfalls den Auftrag verlieren wir nicht.",
      "C": "Wir müssen die Frist einhalten, andernfalls verlieren wir den Auftrag.",
      "D": "Wir müssen die Frist einhalten, andernfalls verloren wir wird den Auftrag."
    },
    "answer": "C",
    "explanation": "Andernfalls bedeutet sonst und leitet die Konsequenz einer nicht erfüllten Bedingung ein. Es steht auf Position eins, das Verb folgt direkt.",
    "id": 890
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Verb passt: Das Unternehmen hat sich entschieden, Kritik an den neuen Arbeitszeiten offen zu ___.",
    "options": {
      "A": "üben",
      "B": "halten",
      "C": "führen",
      "D": "tragen"
    },
    "answer": "A",
    "explanation": "Es heißt „Kritik üben“. Die anderen Verben bilden mit „Kritik“ keine feste Kollokation.",
    "id": 891
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Umformung des Satzes „Die Stadt stellt den Anwohnern Parkplätze zur Verfügung“ ist inhaltlich gleichwertig?",
    "options": {
      "A": "Die Stadt nimmt den Anwohnern Parkplätze weg.",
      "B": "Die Stadt kauft den Anwohnern Parkplätze ab.",
      "C": "Die Stadt gibt den Anwohnern Parkplätze.",
      "D": "Die Stadt verlangt von den Anwohnern Parkplätze."
    },
    "answer": "C",
    "explanation": "„Zur Verfügung stellen“ bedeutet „bereitstellen“ oder „geben“. Die anderen Verben drücken Kauf, Forderung oder Entzug aus.",
    "id": 892
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Präposition ergänzt das Funktionsverbgefüge richtig? Der Verband nimmt ___ der Ergebnisse Stellung.",
    "options": {
      "A": "bei",
      "B": "über",
      "C": "zu",
      "D": "für"
    },
    "answer": "C",
    "explanation": "Man sagt „Stellung nehmen zu etwas“. Die anderen Präpositionen sind mit diesem Gefüge nicht üblich.",
    "id": 893
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Variante ist grammatisch und stilistisch korrekt?",
    "options": {
      "A": "Die Redaktion hat der Leserschaft die Gelegenheit gegeben, ihre Meinung zum Ausdruck zu bringen.",
      "B": "Die Redaktion hat der Leserschaft die Gelegenheit gegeben, ihre Meinung zum Ausdruck zu machen.",
      "C": "Die Redaktion hat der Leserschaft die Gelegenheit gegeben, ihre Meinung zum Ausdruck zu halten.",
      "D": "Die Redaktion hat der Leserschaft die Gelegenheit gegeben, ihre Meinung zu Ausdruck zu bringen."
    },
    "answer": "A",
    "explanation": "Das Gefüge lautet „zum Ausdruck bringen“. Weder „machen“ noch „halten“ passt, und „zu Ausdruck“ ist falsch gebildet.",
    "id": 894
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Nomen passt in die Kollokation? Die Opposition erhebt ___ gegen den Gesetzentwurf.",
    "options": {
      "A": "Zweifel",
      "B": "Auftrag",
      "C": "Anspruch",
      "D": "Einspruch"
    },
    "answer": "D",
    "explanation": "„Einspruch erheben“ ist üblich. „Zweifel hegen“ und „Anspruch erheben auf“ sind andere Kollokationen, und „Auftrag erheben“ gibt es nicht.",
    "id": 895
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Formulierung ist ein Synonym für „Maßnahmen ergreifen“?",
    "options": {
      "A": "Schritte versäumen",
      "B": "Maßnahmen vergessen",
      "C": "Wege verlieren",
      "D": "Schritte unternehmen"
    },
    "answer": "D",
    "explanation": "„Maßnahmen ergreifen“ meint aktives Handeln wie „Schritte unternehmen“. Die anderen Wendungen drücken Unterlassung aus oder sind nicht fest.",
    "id": 896
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Vervollständigen Sie: Der Vorstand hat beschlossen, das Projekt ins ___ zu rufen.",
    "options": {
      "A": "Gericht",
      "B": "Leben",
      "C": "Spiel",
      "D": "Licht"
    },
    "answer": "B",
    "explanation": "„Ins Leben rufen“ bedeutet „gründen“. „Ins Spiel bringen“ oder „ins Licht rücken“ sind andere Gefüge.",
    "id": 897
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welcher Ausdruck passt: Nach dem Skandal geriet der Politiker stark unter ___.",
    "options": {
      "A": "Schutz",
      "B": "Strafe",
      "C": "Druck",
      "D": "Zwang"
    },
    "answer": "C",
    "explanation": "„Unter Druck geraten“ ist eine feste Wendung. Die anderen Nomen bilden mit „geraten“ keine feste Wendung.",
    "id": 898
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Kollokation ist korrekt?",
    "options": {
      "A": "einen Antrag machen",
      "B": "einen Antrag tun",
      "C": "einen Antrag stellen",
      "D": "einen Antrag spielen"
    },
    "answer": "C",
    "explanation": "Im Deutschen stellt man einen Antrag. Die anderen Verben bilden mit „Antrag“ keine übliche Verbindung.",
    "id": 899
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Wählen Sie die richtige Ergänzung: Die Behörde hat dem Kläger recht gegeben und die Gebühren ___.",
    "options": {
      "A": "angefasst",
      "B": "erlassen",
      "C": "verpasst",
      "D": "übersehen"
    },
    "answer": "B",
    "explanation": "„Gebühren erlassen“ heißt „nicht verlangen“. Die anderen Verben ergeben mit „Gebühren“ keinen Sinn.",
    "id": 900
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Gefüge bedeutet dasselbe wie „beeinflussen“?",
    "options": {
      "A": "Einfluss nehmen auf",
      "B": "Einfluss behalten ohne",
      "C": "Einfluss verlieren für",
      "D": "Einfluss streichen aus"
    },
    "answer": "A",
    "explanation": "„Einfluss nehmen auf“ ist die verbale Entsprechung zu „beeinflussen“. Die anderen Gefüge sind nicht gebräuchlich.",
    "id": 901
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welcher Satz drückt aus, dass jemand etwas bewusst ignoriert?",
    "options": {
      "A": "Er hat die Einwände der Kollegen zu Acht gebracht.",
      "B": "Er hat die Einwände der Kollegen an Acht erhoben.",
      "C": "Er hat die Einwände der Kollegen in Acht genommen.",
      "D": "Er hat die Einwände der Kollegen außer Acht gelassen."
    },
    "answer": "D",
    "explanation": "„Außer Acht lassen“ bedeutet „nicht beachten“. Die anderen Verbindungen sind unüblich oder bedeuten etwas anderes.",
    "id": 902
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Ergänzen Sie: Die Firma hat ihre Hilfe in großem Umfang in ___ genommen.",
    "options": {
      "A": "Aufsicht",
      "B": "Rechnung",
      "C": "Anspruch",
      "D": "Pflicht"
    },
    "answer": "C",
    "explanation": "„In Anspruch nehmen“ bedeutet „nutzen“. „In Pflicht nehmen“ hat eine andere Bedeutung, die beiden anderen Optionen passen nicht.",
    "id": 903
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Wendung passt in die Lücke? Der Kunde machte seiner Unzufriedenheit ___ und verließ das Geschäft.",
    "options": {
      "A": "Zeit",
      "B": "Platz",
      "C": "Luft",
      "D": "Raum"
    },
    "answer": "C",
    "explanation": "„Seiner Unzufriedenheit Luft machen“ ist eine feste Wendung. Die anderen Nomen bilden keine feste Verbindung.",
    "id": 904
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Wählen Sie das korrekte Verb: Der Bürgermeister musste Verantwortung ___.",
    "options": {
      "A": "erteilen",
      "B": "ergreifen",
      "C": "übernehmen",
      "D": "erheben"
    },
    "answer": "C",
    "explanation": "Es heißt „Verantwortung übernehmen“ oder „tragen“. Die anderen Verben bilden mit „Verantwortung“ keine übliche Kollokation.",
    "id": 905
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Gefüge bedeutet „prüfen, ob etwas möglich ist“?",
    "options": {
      "A": "in Betracht ziehen",
      "B": "zu Betracht stellen",
      "C": "von Betracht nehmen",
      "D": "außer Betracht lassen"
    },
    "answer": "A",
    "explanation": "„In Betracht ziehen“ heißt „bedenken, berücksichtigen“. „Außer Betracht lassen“ hat die entgegengesetzte Bedeutung.",
    "id": 906
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Variante vermeidet das Funktionsverbgefüge, ohne die Bedeutung zu ändern? „Die Kommission nimmt die Beschwerde zur Kenntnis.“",
    "options": {
      "A": "Die Kommission erfährt von der Beschwerde.",
      "B": "Die Kommission leitet die Beschwerde weiter.",
      "C": "Die Kommission beantwortet die Beschwerde schriftlich.",
      "D": "Die Kommission lehnt die Beschwerde ab."
    },
    "answer": "A",
    "explanation": "„Zur Kenntnis nehmen“ bedeutet „erfahren, wahrnehmen“. Die anderen Verben ändern die Bedeutung.",
    "id": 907
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Präposition passt? Das Unternehmen legt großen Wert ___ Pünktlichkeit.",
    "options": {
      "A": "für",
      "B": "auf",
      "C": "an",
      "D": "bei"
    },
    "answer": "B",
    "explanation": "Man sagt „Wert legen auf etwas“. Die übrigen Präpositionen gehören nicht zu diesem Gefüge.",
    "id": 908
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welcher Satz verwendet eine Kollokation falsch?",
    "options": {
      "A": "Der Betrieb hat eine Entscheidung getroffen.",
      "B": "Der Betrieb hat eine Verpflichtung übernommen.",
      "C": "Der Betrieb hat eine Frist gesetzt.",
      "D": "Der Betrieb hat eine Entscheidung gemacht."
    },
    "answer": "D",
    "explanation": "Im Deutschen trifft man eine Entscheidung. „Eine Entscheidung machen“ klingt falsch.",
    "id": 909
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Nomen gehört zu „unter ___ stellen“ in der Bedeutung „schützen“?",
    "options": {
      "A": "Anklage",
      "B": "Zwang",
      "C": "Strafe",
      "D": "Schutz"
    },
    "answer": "D",
    "explanation": "„Unter Schutz stellen“ bedeutet „schützen“. „Unter Strafe stellen“ meint „verbieten“, und die anderen Gefüge sind anders.",
    "id": 910
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Wendung bedeutet „sich nachdrücklich für etwas einsetzen“?",
    "options": {
      "A": "sich von etwas distanzieren",
      "B": "sich über etwas hinwegsetzen",
      "C": "sich mit etwas abfinden",
      "D": "sich für etwas stark machen"
    },
    "answer": "D",
    "explanation": "„Sich für etwas stark machen“ ist eine feste Wendung für entschlossenes Eintreten. Die anderen Wendungen sind unüblich.",
    "id": 911
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welcher Ausdruck ist ein Funktionsverbgefüge mit der Bedeutung „sich entscheiden“?",
    "options": {
      "A": "eine Wahl abgeben",
      "B": "eine Wahl fällen",
      "C": "eine Wahl treffen",
      "D": "eine Wahl ziehen"
    },
    "answer": "C",
    "explanation": "„Eine Wahl treffen“ steht für „wählen, sich entscheiden“. Die anderen Verbindungen sind nicht möglich.",
    "id": 912
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Kollokation ist üblich im Zusammenhang mit „Kompromiss“?",
    "options": {
      "A": "einen Kompromiss eingehen",
      "B": "einen Kompromiss einreichen",
      "C": "einen Kompromiss erheben",
      "D": "einen Kompromiss ablegen"
    },
    "answer": "A",
    "explanation": "„Einen Kompromiss eingehen oder schließen“ ist üblich. Die anderen Verben passen nicht.",
    "id": 913
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Wie lautet das Funktionsverbgefüge zu „kritisieren“ besonders gebräuchlich im Nominalstil?",
    "options": {
      "A": "Kritik führen an",
      "B": "Kritik halten an",
      "C": "Kritik tragen an",
      "D": "Kritik üben an"
    },
    "answer": "D",
    "explanation": "„Kritik üben an“ ist die übliche nominale Form. Die anderen Verbindungen sind keine festen Gefüge.",
    "id": 914
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welcher Satz ist stilistisch am passendsten für einen formellen Brief?",
    "options": {
      "A": "Mach uns die Freude und zieh die Beschwerde in Betracht.",
      "B": "Zieh doch bitte unsere Beschwerde mal in Erwägung.",
      "C": "Wir hoffen, dass Sie unsere Beschwerde irgendwie beachten.",
      "D": "Wir bitten Sie, unsere Beschwerde in Erwägung zu ziehen."
    },
    "answer": "D",
    "explanation": "Das Funktionsverbgefüge „in Erwägung ziehen“ wirkt formell. Die anderen Varianten sind umgangssprachlich oder ungenau.",
    "id": 915
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Bedeutung hat „Anklang finden“?",
    "options": {
      "A": "Eine Anklage erhalten.",
      "B": "Auf Zustimmung stoßen.",
      "C": "Sich an etwas erinnern.",
      "D": "Einen Ton anschlagen."
    },
    "answer": "B",
    "explanation": "„Anklang finden“ bedeutet, gut anzukommen und Zustimmung zu erhalten. Mit einer Anklage, einer Erinnerung oder Musik hat das nichts zu tun.",
    "id": 916
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Ergänzen Sie das Funktionsverbgefüge: Die neue Software kommt ab Januar zur ___.",
    "options": {
      "A": "Ansicht",
      "B": "Anzeige",
      "C": "Anwesenheit",
      "D": "Anwendung"
    },
    "answer": "D",
    "explanation": "„Zur Anwendung kommen“ bedeutet „angewendet werden“. Die anderen Nomen bilden kein passendes Gefüge.",
    "id": 917
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welcher Ausdruck bedeutet „etwas vorläufig nicht tun“?",
    "options": {
      "A": "etwas zurückstellen",
      "B": "etwas feststellen",
      "C": "etwas hinstellen",
      "D": "etwas darüberstellen"
    },
    "answer": "A",
    "explanation": "„Zurückstellen“ bedeutet verschieben. Die anderen Verben haben andere Bedeutungen.",
    "id": 918
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Redewendung bedeutet „zu etwas verpflichten“?",
    "options": {
      "A": "jemanden aus der Pflicht entlassen",
      "B": "jemanden in die Pflicht nehmen",
      "C": "jemanden von der Pflicht befreien",
      "D": "jemanden an die Pflicht erinnern"
    },
    "answer": "B",
    "explanation": "„In die Pflicht nehmen“ meint verpflichten. Die anderen Verbindungen drücken das Gegenteil oder etwas anderes aus.",
    "id": 919
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Verb passt zu „Hoffnung“ im Sinne von „etwas für möglich halten“?",
    "options": {
      "A": "Hoffnung wecken",
      "B": "Hoffnung hegen",
      "C": "Hoffnung tragen",
      "D": "Hoffnung verlieren"
    },
    "answer": "B",
    "explanation": "„Hoffnung hegen“ ist eine feste Kollokation. Die anderen Verben sind unpassend.",
    "id": 920
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Gefüge passt in die Lücke: Der Verein hat seine Ziele klar zum ___ gebracht.",
    "options": {
      "A": "Ausdruck",
      "B": "Anfang",
      "C": "Absatz",
      "D": "Anlass"
    },
    "answer": "A",
    "explanation": "„Zum Ausdruck bringen“ bedeutet „deutlich äußern“. Andere Substantive passen nicht.",
    "id": 921
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Variante ist die gebräuchlichere Kollokation?",
    "options": {
      "A": "Erfahrungen tragen",
      "B": "Erfahrungen sammeln",
      "C": "Erfahrungen halten",
      "D": "Erfahrungen führen"
    },
    "answer": "B",
    "explanation": "Man sammelt Erfahrungen. Die anderen Verben ergeben hier keine übliche Kollokation.",
    "id": 922
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Wendung passt zu: „Der Streit wurde endlich ___ gelegt.“?",
    "options": {
      "A": "umgelegt",
      "B": "vorgelegt",
      "C": "beigelegt",
      "D": "zugelegt"
    },
    "answer": "C",
    "explanation": "„Einen Streit beilegen“ bedeutet beenden. Die anderen Verben haben andere Bedeutungen.",
    "id": 923
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Form ersetzt „bezweifeln“ im Nominalstil?",
    "options": {
      "A": "Zweifel ziehen an",
      "B": "Zweifel haben an",
      "C": "Zweifel nehmen an",
      "D": "Zweifel lassen an"
    },
    "answer": "B",
    "explanation": "„Zweifel haben an“ oder „hegen an“ ist die verbale Entsprechung. Die anderen Verben passen nicht.",
    "id": 924
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Vervollständigen Sie: Die Gemeinde stellt der Öffentlichkeit die Pläne zur Einsicht ___.",
    "options": {
      "A": "bereit",
      "B": "dagegen",
      "C": "zurück",
      "D": "heraus"
    },
    "answer": "A",
    "explanation": "„Bereitstellen“ ist hier das passende Verb. Die anderen Wörter passen nicht in die Konstruktion.",
    "id": 925
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welcher Satz enthält eine korrekte Kollokation mit „Rolle“?",
    "options": {
      "A": "Der Zufall macht dabei eine untergeordnete Rolle.",
      "B": "Der Zufall übt dabei eine untergeordnete Rolle aus.",
      "C": "Der Zufall hat dabei eine untergeordnete Rolle gegeben.",
      "D": "Der Zufall spielt dabei eine untergeordnete Rolle."
    },
    "answer": "D",
    "explanation": "„Eine Rolle spielen“ ist die feste Kollokation. Die anderen Verben passen nicht oder sind falsch konstruiert.",
    "id": 926
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Fügung ist ein Funktionsverbgefüge im Passiv?",
    "options": {
      "A": "Die Maßnahme wird morgens angekündigt.",
      "B": "Die Maßnahme wird schnell umgesetzt.",
      "C": "Die Maßnahme wird gründlich geprüft.",
      "D": "Die Maßnahme wird in Kraft gesetzt."
    },
    "answer": "D",
    "explanation": "„In Kraft setzen“ ist ein Funktionsverbgefüge. In den anderen Sätzen sind die Verben normal verwendet.",
    "id": 927
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Nomen ergänzt am besten? Der Leiter ließ ___ walten, als er die Beschwerde prüfte.",
    "options": {
      "A": "Ordnung",
      "B": "Vorsicht",
      "C": "Verdacht",
      "D": "Mut"
    },
    "answer": "B",
    "explanation": "„Vorsicht walten lassen“ ist eine Kollokation. Die übrigen Nomen kombinieren sich nicht mit „walten lassen“.",
    "id": 928
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Verbindung ist inhaltlich falsch?",
    "options": {
      "A": "Der Zeuge legte Einspruch ein und lehnte das Urteil ab.",
      "B": "Der Zeuge legte ein Geständnis ab, indem er jede Schuld bestritt.",
      "C": "Der Zeuge legte Zeugnis ab und beschrieb den Vorfall.",
      "D": "Der Zeuge legte ein Geständnis ab und räumte seine Schuld ein."
    },
    "answer": "B",
    "explanation": "„Ein Geständnis ablegen“ bedeutet, Schuld zuzugeben. Wer Schuld bestreitet, gesteht nicht.",
    "id": 929
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Aussage über „Abstand nehmen von“ ist richtig?",
    "options": {
      "A": "Man steht dicht neben jemandem.",
      "B": "Man gibt eine Absicht auf oder verzichtet darauf.",
      "C": "Man zahlt einen Preis ab.",
      "D": "Man misst die Entfernung zwischen zwei Orten."
    },
    "answer": "B",
    "explanation": "„Von etwas Abstand nehmen“ heißt „auf etwas verzichten“. Die anderen Lesarten sind wörtlich.",
    "id": 930
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Funktionsverbgefüge passt, um „ablehnen“ auszudrücken?",
    "options": {
      "A": "eine Absage erhalten",
      "B": "eine Absage erleiden",
      "C": "eine Absage erteilen",
      "D": "eine Absage hinnehmen"
    },
    "answer": "C",
    "explanation": "„Eine Absage erteilen“ ist die übliche Formulierung für ablehnen. Die anderen sind nicht gebräuchlich.",
    "id": 931
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Wendung ist ein Funktionsverbgefüge, das auf „starten“ hinausläuft?",
    "options": {
      "A": "in Gang setzen",
      "B": "in Gang halten",
      "C": "außer Kraft setzen",
      "D": "zur Ruhe setzen"
    },
    "answer": "A",
    "explanation": "„In Gang setzen“ bedeutet etwas starten oder beginnen. Die anderen Kombinationen sind unmöglich.",
    "id": 932
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Variante entspricht einem formellen Register?",
    "options": {
      "A": "Wir nehmen Bezug auf Ihr Schreiben vom 12. März.",
      "B": "Wir kommen auf dein Dings vom 12. März zurück.",
      "C": "Wir melden uns bei dir wegen des Briefes vom 12. März.",
      "D": "Wir schauen mal bei Ihrem Brief vorbei."
    },
    "answer": "A",
    "explanation": "„Bezug nehmen auf“ ist die formelle Standardwendung im Geschäftsbrief. Die anderen Beispiele sind umgangssprachlich.",
    "id": 933
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Verb steht korrekt zu „Bedenken“?",
    "options": {
      "A": "Bedenken führen",
      "B": "Bedenken legen",
      "C": "Bedenken äußern",
      "D": "Bedenken stellen"
    },
    "answer": "C",
    "explanation": "„Bedenken äußern“ ist die übliche Kollokation. Die anderen Verben passen nicht.",
    "id": 934
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Ergänzen Sie: Der Chef zog die Mitarbeiterin ___ Rechenschaft.",
    "options": {
      "A": "auf",
      "B": "zur",
      "C": "ohne",
      "D": "von der"
    },
    "answer": "B",
    "explanation": "„Zur Rechenschaft ziehen“ heißt, jemanden für sein Handeln verantwortlich machen. Die anderen Präpositionen sind falsch.",
    "id": 935
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Funktionsverbgefüge bedeutet „sich zu etwas äußern“?",
    "options": {
      "A": "Stellung beziehen",
      "B": "Stellung halten",
      "C": "Stellung wechseln",
      "D": "Stellung ziehen"
    },
    "answer": "A",
    "explanation": "„Stellung beziehen“ meint, eine Position einzunehmen. Die anderen Kombinationen sind ungültig.",
    "id": 936
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Formulierung klingt im Nominalstil am natürlichsten?",
    "options": {
      "A": "Die Regierung hat eine Reform in Aussicht gesetzt.",
      "B": "Die Regierung hat eine Reform in Aussicht gestellt.",
      "C": "Die Regierung hat eine Reform in Sicht gebracht.",
      "D": "Die Regierung hat eine Reform in Erwartung gestellt."
    },
    "answer": "B",
    "explanation": "„In Aussicht stellen“ ist ein gängiges Funktionsverbgefüge. Die anderen Varianten sind sprachlich fehlerhaft.",
    "id": 937
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Wendung beschreibt „sich Zeit nehmen“ in einem anderen Gefüge?",
    "options": {
      "A": "sich Zeit sparen",
      "B": "sich Zeit vertreiben",
      "C": "sich Zeit lassen",
      "D": "sich Zeit stehlen"
    },
    "answer": "C",
    "explanation": "„Sich Zeit lassen“ heißt, nicht zu hasten. Die anderen Wendungen gibt es nicht.",
    "id": 938
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welcher Satz enthält eine feste Wendung mit „Wirkung“?",
    "options": {
      "A": "Die Maßnahme machte schnell Wirkung.",
      "B": "Die Maßnahme gab schnell Wirkung.",
      "C": "Die Maßnahme zeigte schnell Wirkung.",
      "D": "Die Maßnahme trug schnell Wirkung."
    },
    "answer": "C",
    "explanation": "„Wirkung zeigen“ ist eine feste Verbindung. Die anderen Verben sind unpassend.",
    "id": 939
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Gefüge ersetzt das Verb „bewerten“ am besten in einem formellen Text?",
    "options": {
      "A": "einer Bewertung zustimmen",
      "B": "einer Bewertung unterziehen",
      "C": "einer Bewertung entgehen",
      "D": "einer Bewertung vorausgehen"
    },
    "answer": "B",
    "explanation": "„Einer Bewertung unterziehen“ ist ein Funktionsverbgefüge. Die anderen Verben ergeben keinen Sinn.",
    "id": 940
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Variante ist die korrekte Passivform des Gefüges? „Man stellt die Frage in den Mittelpunkt.“",
    "options": {
      "A": "Die Frage hat in den Mittelpunkt gestellt.",
      "B": "Die Frage wird in den Mittelpunkt stellen.",
      "C": "Die Frage ist in den Mittelpunkt stellen.",
      "D": "Die Frage wird in den Mittelpunkt gestellt."
    },
    "answer": "D",
    "explanation": "Das Passiv wird mit „werden“ plus Partizip II gebildet. Die anderen Formen sind falsch.",
    "id": 941
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Verb passt zu „Barrieren“ im Sinn von „beseitigen“?",
    "options": {
      "A": "abbauen",
      "B": "aufbauen",
      "C": "verbauen",
      "D": "einbauen"
    },
    "answer": "A",
    "explanation": "„Barrieren abbauen“ bedeutet beseitigen. „Aufbauen“ ist das Gegenteil, und die anderen Verben passen nicht.",
    "id": 942
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welches Nomen passt: Die Studie hat ___ geliefert, dass Bewegung die Stimmung hebt.",
    "options": {
      "A": "Beschlüsse",
      "B": "Gesetze",
      "C": "Verbote",
      "D": "Hinweise"
    },
    "answer": "D",
    "explanation": "„Hinweise liefern“ ist eine Kollokation. Die anderen Nomen passen nicht.",
    "id": 943
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Welche Kollokation beschreibt, dass jemand sein Wissen unter Beweis stellt?",
    "options": {
      "A": "seine Kompetenz über Beweis tragen",
      "B": "seine Kompetenz an Beweis legen",
      "C": "seine Kompetenz unter Beweis stellen",
      "D": "seine Kompetenz auf Beweis stellen"
    },
    "answer": "C",
    "explanation": "„Unter Beweis stellen“ ist ein feststehendes Funktionsverbgefüge. Die anderen Präpositionen sind unüblich.",
    "id": 944
  },
  {
    "domain": "wortschatz_kollokation",
    "question": "Wählen Sie die korrekte Kollokation zu „Missstände“:",
    "options": {
      "A": "Missstände aufdecken",
      "B": "Missstände aufholen",
      "C": "Missstände aufbauen",
      "D": "Missstände aufwerten"
    },
    "answer": "A",
    "explanation": "Man deckt Missstände auf oder beseitigt sie. Die anderen Verben ergeben keinen Sinn.",
    "id": 945
  },
  {
    "question": "Was bedeutet „Fachkräftemangel“ in dem Satz: „Der Fachkräftemangel trifft vor allem das Handwerk“?",
    "options": {
      "A": "Es fehlen qualifizierte Beschäftigte für offene Stellen.",
      "B": "Es gibt zu viele Auszubildende ohne Betriebsplätze.",
      "C": "Die Löhne sind für Handwerker deutlich zu niedrig.",
      "D": "Handwerksbetriebe haben im Winter zu wenig Aufträge."
    },
    "answer": "A",
    "explanation": "„Fachkräftemangel“ bezeichnet ein Missverhältnis: Es gibt mehr offene Stellen für Qualifizierte als geeignete Bewerber. Die anderen Optionen nennen andere wirtschaftliche Probleme.",
    "domain": "wortschatz_themen",
    "id": 946
  },
  {
    "question": "Welches Wort passt? „Die Regierung will die ... der Gesellschaft fördern, damit Zugewanderte sich schneller zurechtfinden.“",
    "options": {
      "A": "Subvention",
      "B": "Rezession",
      "C": "Integration",
      "D": "Spekulation"
    },
    "answer": "C",
    "explanation": "„Integration“ bezeichnet die Eingliederung in die Gesellschaft. „Subvention“ ist eine Finanzhilfe, „Rezession“ ein Wirtschaftsabschwung, „Spekulation“ eine riskante Geldanlage.",
    "domain": "wortschatz_themen",
    "id": 947
  },
  {
    "question": "Was ist mit „demografischer Wandel“ gemeint?",
    "options": {
      "A": "Veränderung der Bevölkerungsstruktur, vor allem Alterung und Rückgang der Geburtenzahl",
      "B": "Wechsel der politischen Mehrheiten bei Wahlen in einem Bundesland",
      "C": "Anstieg der Preise für Wohnraum und Mieten in den Großstädten",
      "D": "Verlagerung von Produktionsstandorten in Länder mit niedrigen Löhnen"
    },
    "answer": "A",
    "explanation": "„Demografisch“ bezieht sich auf die Bevölkerung. Der Wandel betrifft Altersaufbau und Geburtenrate; die anderen Aussagen beschreiben Politik, Mieten und Globalisierung.",
    "domain": "wortschatz_themen",
    "id": 948
  },
  {
    "question": "Welches Verb passt? „Die Wissenschaftlerin will die These durch weitere Messreihen ... .“",
    "options": {
      "A": "untermauern",
      "B": "unterschlagen",
      "C": "untersagen",
      "D": "unterlassen"
    },
    "answer": "A",
    "explanation": "„Eine These untermauern“ bedeutet, sie mit Belegen zu stützen. „Unterschlagen“, „untersagen“ und „unterlassen“ haben andere Bedeutungen.",
    "domain": "wortschatz_themen",
    "id": 949
  },
  {
    "question": "Was meint „Peer-Review“ im wissenschaftlichen Betrieb?",
    "options": {
      "A": "Veröffentlichung von Forschungsdaten ohne vorherige Prüfung im Internet",
      "B": "Finanzierung eines Projekts durch private Stifter und Unternehmen aus der Wirtschaft",
      "C": "Übersetzung eines Fachtextes in mehrere Sprachen für ein breites Publikum",
      "D": "Begutachtung eines Beitrags durch unabhängige Fachkollegen vor der Veröffentlichung"
    },
    "answer": "D",
    "explanation": "Beim Peer-Review prüfen Fachkollegen anonym die Qualität einer Arbeit. Die anderen Optionen beschreiben andere Vorgänge.",
    "domain": "wortschatz_themen",
    "id": 950
  },
  {
    "question": "Welcher Ausdruck bezeichnet die Vereinbarung zwischen Gewerkschaften und Arbeitgebern über Löhne und Arbeitsbedingungen?",
    "options": {
      "A": "Tarifvertrag",
      "B": "Mietvertrag",
      "C": "Kaufvertrag",
      "D": "Gesellschaftsvertrag"
    },
    "answer": "A",
    "explanation": "Ein Tarifvertrag regelt kollektiv Entgelt und Arbeitszeit. Die anderen Vertragsarten haben andere Gegenstände.",
    "domain": "wortschatz_themen",
    "id": 951
  },
  {
    "question": "Welches Nomen passt? „Die ... von Treibhausgasen soll bis 2045 auf null sinken.“",
    "options": {
      "A": "Evolution",
      "B": "Exkursion",
      "C": "Emission",
      "D": "Expansion"
    },
    "answer": "C",
    "explanation": "„Emission“ bezeichnet den Ausstoß von Stoffen. Die anderen Wörter bezeichnen Entwicklung, Ausflug oder Ausdehnung.",
    "domain": "wortschatz_themen",
    "id": 952
  },
  {
    "question": "Was bedeutet „nachhaltig“ im Satz „nachhaltig wirtschaften“?",
    "options": {
      "A": "Möglichst schnell hohe Gewinne erzielen und diese in neue Anlagen und Maschinen stecken.",
      "B": "Güter produzieren, die möglichst lange lagerbar sind und kaum verderben.",
      "C": "So handeln, dass Ressourcen auch für künftige Generationen erhalten bleiben.",
      "D": "Alle Aufgaben des Betriebs ohne Hilfskräfte selbst erledigen."
    },
    "answer": "C",
    "explanation": "Nachhaltigkeit meint, Ressourcen so zu nutzen, dass sie sich erneuern oder bewahrt werden. Die anderen Aussagen treffen den Begriff nicht.",
    "domain": "wortschatz_themen",
    "id": 953
  },
  {
    "question": "Welches Wort ist ein Synonym für „Ehrenamt“?",
    "options": {
      "A": "staatlich bezahlte Verwaltungsstelle",
      "B": "freiwilliges, unbezahltes Engagement",
      "C": "berufliche Spitzenposition in einem Konzern",
      "D": "Bezahlte Nebentätigkeit neben dem Beruf"
    },
    "answer": "B",
    "explanation": "Ein Ehrenamt wird freiwillig und in der Regel ohne Entlohnung ausgeübt. Die anderen Beschreibungen treffen nicht zu.",
    "domain": "wortschatz_themen",
    "id": 954
  },
  {
    "question": "Welches Wort passt zu: „Das Unternehmen befindet sich in einer schweren Krise und musste ... anmelden.“?",
    "options": {
      "A": "Insolvenz",
      "B": "Inflation",
      "C": "Integration",
      "D": "Investition"
    },
    "answer": "A",
    "explanation": "Wenn ein Unternehmen zahlungsunfähig ist, meldet es Insolvenz an. Die anderen Wörter bedeuten Geldentwertung, Eingliederung und Kapitalanlage.",
    "domain": "wortschatz_themen",
    "id": 955
  },
  {
    "question": "Was versteht man unter „Biodiversität“?",
    "options": {
      "A": "Verfahren zur Gewinnung von Energie aus Pflanzenabfällen",
      "B": "Vielfalt der Arten, Lebensräume und genetischen Ausprägungen",
      "C": "Methode, Böden mit chemischen Mitteln zu düngen",
      "D": "Wissenschaft von den ältesten Lebewesen der Erde"
    },
    "answer": "B",
    "explanation": "„Bio“ (Leben) und „Diversität“ (Vielfalt) meinen die Mannigfaltigkeit des Lebens. Die anderen Aussagen beschreiben andere Bereiche.",
    "domain": "wortschatz_themen",
    "id": 956
  },
  {
    "question": "Welche Bedeutung hat „Work-Life-Balance“?",
    "options": {
      "A": "Möglichkeit, im Ausland zu arbeiten und zu leben",
      "B": "Ausgewogenes Verhältnis von Beruf und Privatleben",
      "C": "Anspruch auf bezahlten Urlaub von mehreren Wochen",
      "D": "Gleichzeitiges Arbeiten an mehreren Projekten im Büro"
    },
    "answer": "B",
    "explanation": "Der Begriff beschreibt das Gleichgewicht zwischen Arbeits- und Privatzeit. Die anderen Beschreibungen sind andere Konzepte.",
    "domain": "wortschatz_themen",
    "id": 957
  },
  {
    "question": "Welcher Ausdruck beschreibt am besten eine These, die noch nicht bewiesen ist?",
    "options": {
      "A": "Evidenz",
      "B": "Hypothese",
      "C": "Fazit",
      "D": "Statistik"
    },
    "answer": "B",
    "explanation": "Eine Hypothese ist eine überprüfbare Annahme. Evidenz ist Beleg, Fazit ein Ergebnis, Statistik die Auswertung von Zahlen.",
    "domain": "wortschatz_themen",
    "id": 958
  },
  {
    "question": "Was bedeutet „Kreislaufwirtschaft“?",
    "options": {
      "A": "Wirtschaftsform, in der Waren ohne Geld von Hand zu Hand getauscht werden",
      "B": "Wirtschaftsweise, die Rohstoffe möglichst lange nutzt, wiederverwendet und recycelt",
      "C": "Verteilung von Unternehmensgewinnen an alle Mitarbeiter und Anteilseigner am Jahresende",
      "D": "Förderung von Betrieben in strukturschwachen Regionen durch den Staat"
    },
    "answer": "B",
    "explanation": "Kreislaufwirtschaft schließt Stoffkreisläufe, indem sie Wiederverwendung und Recycling fördert. Die anderen Beschreibungen sind andere Ideen.",
    "domain": "wortschatz_themen",
    "id": 959
  },
  {
    "question": "Welches Verb passt? „Die Studie ... zu dem Ergebnis, dass Schlafmangel die Leistung senkt.“",
    "options": {
      "A": "gerät",
      "B": "gehört",
      "C": "gewöhnt",
      "D": "gelangt"
    },
    "answer": "D",
    "explanation": "„Zu einem Ergebnis gelangen“ ist eine feste Verbindung. Die anderen Verben ergeben keinen sinnvollen Satz.",
    "domain": "wortschatz_themen",
    "id": 960
  },
  {
    "question": "Welche Aussage erklärt „Generationenvertrag“ am besten?",
    "options": {
      "A": "Eltern und Kinder schließen einen schriftlichen Vertrag über das Erbe.",
      "B": "Jede Generation entscheidet selbst über die Höhe ihrer Steuern.",
      "C": "Die Erwerbstätigen finanzieren mit ihren Beiträgen die Renten der Älteren.",
      "D": "Großeltern verpflichten sich zur Betreuung ihrer Enkel in den Ferien."
    },
    "answer": "C",
    "explanation": "Der Begriff beschreibt das Umlageverfahren der gesetzlichen Rentenversicherung. Die anderen Aussagen sind falsch.",
    "domain": "wortschatz_themen",
    "id": 961
  },
  {
    "question": "Welches Wort ist gemeint: Eine Schätzung der Auswirkungen eines Vorhabens auf Umwelt und Gesellschaft",
    "options": {
      "A": "Rückstellungsplan",
      "B": "Folgenabschätzung",
      "C": "Verjährungsfrist",
      "D": "Abmahnungsschreiben"
    },
    "answer": "B",
    "explanation": "Eine Folgenabschätzung bewertet im Voraus die möglichen Auswirkungen. Die anderen Wörter haben andere Bedeutungen.",
    "domain": "wortschatz_themen",
    "id": 962
  },
  {
    "question": "Welcher Satz verwendet „Kündigungsfrist“ korrekt?",
    "options": {
      "A": "Die Kündigungsfrist endet am Tag, an dem der Vertrag unterschrieben wird.",
      "B": "Die Kündigungsfrist ist die Zeit, in der ein Kaufvertrag widerrufen werden kann.",
      "C": "Die Kündigungsfrist beträgt laut Vertrag drei Monate zum Quartalsende.",
      "D": "Die Kündigungsfrist gibt an, wie lange eine Probezeit höchstens dauern darf."
    },
    "answer": "C",
    "explanation": "Die Kündigungsfrist ist die Zeitspanne zwischen Kündigung und Vertragsende. Die anderen Sätze verwechseln sie mit anderen Fristen.",
    "domain": "wortschatz_themen",
    "id": 963
  },
  {
    "question": "Was ist ein „Praktikum“?",
    "options": {
      "A": "Unbefristete Anstellung mit Festgehalt in einem Betrieb",
      "B": "Befristete praktische Tätigkeit zur Einarbeitung in einen Beruf",
      "C": "Theoretische Prüfung vor dem Berufsstart an einer Kammer",
      "D": "Förderprogramm für Selbstständige mit staatlichem Startkapital und Beratung"
    },
    "answer": "B",
    "explanation": "Ein Praktikum bietet praktische Erfahrung auf Zeit. Die anderen Beschreibungen treffen nicht zu.",
    "domain": "wortschatz_themen",
    "id": 964
  },
  {
    "question": "Welches Adjektiv passt? „Die Regierung setzt auf ... Energien wie Wind und Sonne.“",
    "options": {
      "A": "erschöpfliche",
      "B": "erfundene",
      "C": "erneuerbare",
      "D": "erwiesene"
    },
    "answer": "C",
    "explanation": "Wind und Sonne zählen zu den erneuerbaren Energien. Die anderen Adjektive passen nicht zum Begriff.",
    "domain": "wortschatz_themen",
    "id": 965
  },
  {
    "question": "Welche Bedeutung hat „Replikation“ in der Forschung?",
    "options": {
      "A": "Veröffentlichung einer Studie in einer zweiten Sprache",
      "B": "Zusammenfassung vieler Studien in einem Überblickswerk",
      "C": "Verkauf von Forschungsdaten an interessierte Unternehmen",
      "D": "Wiederholung einer Studie, um ihre Ergebnisse zu überprüfen"
    },
    "answer": "D",
    "explanation": "Replikation prüft, ob andere Forschende dieselben Ergebnisse erhalten. Die anderen Optionen nennen andere Vorgänge.",
    "domain": "wortschatz_themen",
    "id": 966
  },
  {
    "question": "Welcher Ausdruck bezeichnet den Ersatz von Menschen durch Maschinen bei Arbeitsabläufen?",
    "options": {
      "A": "Alphabetisierung",
      "B": "Spezialisierung",
      "C": "Sanierung",
      "D": "Automatisierung"
    },
    "answer": "D",
    "explanation": "Automatisierung bedeutet, dass Maschinen Aufgaben übernehmen. Die anderen Wörter bezeichnen Lesenlernen, Fachwerdung und Instandsetzung.",
    "domain": "wortschatz_themen",
    "id": 967
  },
  {
    "question": "Welches Verb passt? „Die Kommune muss den Ausstoß von Schadstoffen deutlich ... .“",
    "options": {
      "A": "vergessen",
      "B": "verklagen",
      "C": "verringern",
      "D": "verfassen"
    },
    "answer": "C",
    "explanation": "Man kann einen Ausstoß „verringern“. Die anderen Verben ergeben keinen Sinn.",
    "domain": "wortschatz_themen",
    "id": 968
  },
  {
    "question": "Was bedeutet „Arbeitgeberattraktivität“ („Employer Branding“)?",
    "options": {
      "A": "Die Höhe der Steuern, die ein Unternehmen zahlt",
      "B": "Das Ansehen eines Unternehmens bei Bewerbern und Beschäftigten",
      "C": "Der Preis, den Kunden für ein Produkt im Laden bezahlen",
      "D": "Die Zahl der Filialen eines Betriebs im Ausland"
    },
    "answer": "B",
    "explanation": "Der Begriff beschreibt, wie gut ein Betrieb als Arbeitgeber wahrgenommen wird. Die anderen Beschreibungen sind falsch.",
    "domain": "wortschatz_themen",
    "id": 969
  },
  {
    "question": "Welches Wort passt? „Wegen der ... zogen viele junge Menschen in die Großstädte.“",
    "options": {
      "A": "Urbanisierung",
      "B": "Verstaatlichung",
      "C": "Pensionierung",
      "D": "Privatisierung"
    },
    "answer": "A",
    "explanation": "Urbanisierung bezeichnet die Zunahme städtischer Lebensweise und Siedlungen. Die anderen Wörter bezeichnen Verstaatlichung, Ruhestandseintritt und Eigentumsübertragung und erklären den Zug in die Städte nicht.",
    "domain": "wortschatz_themen",
    "id": 970
  },
  {
    "question": "Welche Aussage passt zu „soziale Ungleichheit“?",
    "options": {
      "A": "Alle Bürger zahlen denselben Steuersatz auf ihr Einkommen.",
      "B": "Gesellschaftsmitglieder haben ungleiche Chancen und Ressourcen.",
      "C": "Menschen leben in unterschiedlichen Zeitzonen und Klimazonen auf der Erde.",
      "D": "Menschen sprechen verschiedene Sprachen und Dialekte im Land."
    },
    "answer": "B",
    "explanation": "„Soziale Ungleichheit“ meint ungleiche Verteilung von Einkommen, Bildung und Teilhabe. Die anderen Aussagen sind keine Erklärung.",
    "domain": "wortschatz_themen",
    "id": 971
  },
  {
    "question": "Welches Wort bezeichnet eine Untersuchung an Menschen, bei der man Meinungen anhand eines Fragebogens erfasst?",
    "options": {
      "A": "Experiment",
      "B": "Umfrage",
      "C": "Beobachtung",
      "D": "Auswertung"
    },
    "answer": "B",
    "explanation": "Eine Umfrage sammelt Meinungen. Die anderen Wörter bezeichnen andere Untersuchungsmethoden.",
    "domain": "wortschatz_themen",
    "id": 972
  },
  {
    "question": "Was ist ein „Treibhausgas“?",
    "options": {
      "A": "Ein Gas, das in Gewächshäusern eingesetzt wird, um Pflanzen zum schnelleren Wachsen zu bringen",
      "B": "Ein Brennstoff, der in Gewächshäusern zum Heizen der Anlagen verwendet wird",
      "C": "Ein Gas, das im Winter beim Autofahren mit kaltem Motor in der Stadt entsteht",
      "D": "Ein Gas, das Wärmestrahlung in der Atmosphäre zurückhält und so zur Erwärmung beiträgt"
    },
    "answer": "D",
    "explanation": "Treibhausgase wie Kohlendioxid und Methan verstärken den Treibhauseffekt. Die anderen Aussagen verwechseln den Begriff.",
    "domain": "wortschatz_themen",
    "id": 973
  },
  {
    "question": "Welches Wort passt zu: „Die Gewerkschaft ruft zum ... auf, um höhere Löhne durchzusetzen.“",
    "options": {
      "A": "Verzicht",
      "B": "Wettbewerb",
      "C": "Vergleich",
      "D": "Streik"
    },
    "answer": "D",
    "explanation": "Ein Streik ist die kollektive Arbeitsniederlegung. Die anderen Wörter ergeben keinen Sinn.",
    "domain": "wortschatz_themen",
    "id": 974
  },
  {
    "question": "Welche Bedeutung hat „evidenzbasiert“?",
    "options": {
      "A": "Auf überprüfbaren wissenschaftlichen Belegen beruhend",
      "B": "Auf persönlichen Erfahrungen des Chefs beruhend",
      "C": "Auf Gerüchten und verbreiteten Meinungen beruhend",
      "D": "Auf alten Traditionen des Hauses beruhend"
    },
    "answer": "A",
    "explanation": "Evidenzbasiert bedeutet, dass Entscheidungen auf geprüften Studien beruhen. Die anderen Optionen entsprechen dem Gegenteil.",
    "domain": "wortschatz_themen",
    "id": 975
  },
  {
    "question": "Welches Wort ist gemeint: Ein Zeitraum von mehreren Jahren, in dem man sich beruflich in einem anderen Bereich weiterbildet?",
    "options": {
      "A": "Beurlaubung",
      "B": "Abfindung",
      "C": "Verbeamtung",
      "D": "Umschulung"
    },
    "answer": "D",
    "explanation": "Eine Umschulung vermittelt eine neue berufliche Qualifikation. Die anderen Wörter bezeichnen Urlaub, Entschädigung oder Beamtenstatus.",
    "domain": "wortschatz_themen",
    "id": 976
  },
  {
    "question": "Was bedeutet „Ressourcenschonung“?",
    "options": {
      "A": "Lagerung von Rohstoffen in großen Hallen und Depots",
      "B": "Verkauf knapper Güter zu hohen Marktpreisen",
      "C": "Bau neuer Fabriken in ländlichen Gebieten",
      "D": "Sparsamer, bewusster Umgang mit Rohstoffen und Energie"
    },
    "answer": "D",
    "explanation": "Ressourcenschonung meint, natürliche Vorräte zu erhalten. Die anderen Optionen beschreiben andere Maßnahmen.",
    "domain": "wortschatz_themen",
    "id": 977
  },
  {
    "question": "Welches Wort passt? „Die Redaktion hat die Quellen sorgfältig ... .“",
    "options": {
      "A": "überfahren",
      "B": "überrascht",
      "C": "überholt",
      "D": "überprüft"
    },
    "answer": "D",
    "explanation": "„Quellen überprüfen“ ist eine feste Verbindung. Die anderen Verben passen nicht zum Objekt.",
    "domain": "wortschatz_themen",
    "id": 978
  },
  {
    "question": "Welcher Begriff bezeichnet das Zusammenleben vieler Kulturen in einer Gesellschaft?",
    "options": {
      "A": "Monokulturalität",
      "B": "Subkulturbildung",
      "C": "Gegenkulturbewegung",
      "D": "Multikulturalität"
    },
    "answer": "D",
    "explanation": "„Multikulturalität“ beschreibt kulturelle Vielfalt. „Monokultur“ meint einseitige Kultur, „Subkultur“ und „Gegenkultur“ sind Teilbereiche.",
    "domain": "wortschatz_themen",
    "id": 979
  },
  {
    "question": "Welches Nomen passt? „Die Firma will bis 2030 eine ausgeglichene CO2-... erreichen.“",
    "options": {
      "A": "Bewertung",
      "B": "Beschreibung",
      "C": "Bilanz",
      "D": "Begründung"
    },
    "answer": "C",
    "explanation": "„CO2-Bilanz“ ist der feste Ausdruck. Die anderen Nomen bilden mit „CO2“ keinen festen Ausdruck.",
    "domain": "wortschatz_themen",
    "id": 980
  },
  {
    "question": "Wie lautet die Bedeutung von „Probezeit“?",
    "options": {
      "A": "Zeit, in der ein Produkt vom Kunden kostenlos getestet und zurückgegeben wird",
      "B": "Zeitraum vor einer Prüfung an der Universität zum Lernen",
      "C": "Phase, in der ein Gesetz in einer Region erprobt wird",
      "D": "Anfangszeit eines Arbeitsverhältnisses mit erleichterter Kündigung"
    },
    "answer": "D",
    "explanation": "In der Probezeit können beide Seiten kürzere Fristen nutzen. Die anderen Optionen sind andere Verwendungen von „Probe“.",
    "domain": "wortschatz_themen",
    "id": 981
  },
  {
    "question": "Welches Wort passt am besten? „Die Behörde hat den Bau wegen ökologischer Bedenken ... .“",
    "options": {
      "A": "untersagt",
      "B": "unterwandert",
      "C": "unterschätzt",
      "D": "unterstellt"
    },
    "answer": "A",
    "explanation": "„Untersagen“ bedeutet verbieten. „Unterwandern“ meint heimliches Aushöhlen, „unterschätzen“ und „unterstellen“ passen nicht zu einer behördlichen Entscheidung über einen Bau.",
    "domain": "wortschatz_themen",
    "id": 982
  },
  {
    "question": "Welche Aussage definiert „Pendler“ richtig?",
    "options": {
      "A": "Person, die im Ausland lebt und in ihre Heimat nicht zurückkehrt",
      "B": "Person, die für mehrere Monate Urlaub nimmt und verreist",
      "C": "Person, die regelmäßig zwischen Wohnort und Arbeitsort fährt",
      "D": "Person, die Waren zwischen Städten per Lastwagen transportiert"
    },
    "answer": "C",
    "explanation": "Pendler legen regelmäßig die Strecke zwischen Wohn- und Arbeitsort zurück. Die anderen Beschreibungen treffen nicht zu.",
    "domain": "wortschatz_themen",
    "id": 983
  },
  {
    "question": "Was bedeutet „Altersarmut“?",
    "options": {
      "A": "Mangelnde finanzielle Absicherung im Ruhestand",
      "B": "Fehlen von Freunden im höheren Lebensalter",
      "C": "Gesundheitliche Probleme bei Jugendlichen",
      "D": "Fehlende Weiterbildung bei erwachsenen Arbeitnehmern"
    },
    "answer": "A",
    "explanation": "Altersarmut entsteht, wenn die Rente zum Leben nicht ausreicht. Die anderen Optionen beschreiben andere Phänomene.",
    "domain": "wortschatz_themen",
    "id": 984
  },
  {
    "question": "Welcher Ausdruck beschreibt die Verteilung von Aufgaben unter Beschäftigten nach Fähigkeiten?",
    "options": {
      "A": "Schichtwechsel",
      "B": "Arbeitsteilung",
      "C": "Kurzarbeit",
      "D": "Mehrarbeit"
    },
    "answer": "B",
    "explanation": "Arbeitsteilung bezeichnet die Aufteilung von Tätigkeiten. Die anderen Begriffe beziehen sich auf Arbeitszeit.",
    "domain": "wortschatz_themen",
    "id": 985
  },
  {
    "question": "Welches Verb passt? „Das Forschungsteam will den Zusammenhang zwischen Ernährung und Gesundheit ... .“",
    "options": {
      "A": "erfragen",
      "B": "erfordern",
      "C": "erforschen",
      "D": "erfinden"
    },
    "answer": "C",
    "explanation": "„Zusammenhänge erforschen“ ist üblich. Die anderen Verben passen nicht zum Objekt.",
    "domain": "wortschatz_themen",
    "id": 986
  },
  {
    "question": "Welche Bedeutung hat „Energiewende“?",
    "options": {
      "A": "Umstellung der Energieversorgung von fossilen auf erneuerbare Quellen",
      "B": "Wechsel der Regierung bei einer Energiekrise oder Preiserhöhung im Land",
      "C": "Rückkehr zu alten Energieträgern wie Kohle und Öl aus Kostengründen",
      "D": "Verlagerung der Stromproduktion in das Ausland aus Kostengründen"
    },
    "answer": "A",
    "explanation": "Die Energiewende bezeichnet den Übergang zu erneuerbaren Energien. Die anderen Aussagen treffen nicht zu.",
    "domain": "wortschatz_themen",
    "id": 987
  },
  {
    "question": "Welches Wort ist ein Gegenteil von „befristet“?",
    "options": {
      "A": "unbefristet",
      "B": "vorübergehend",
      "C": "zeitweilig",
      "D": "vorläufig"
    },
    "answer": "A",
    "explanation": "Ein befristeter Vertrag endet zu einem festen Termin, ein unbefristeter nicht. Die anderen Wörter sind Synonyme.",
    "domain": "wortschatz_themen",
    "id": 988
  },
  {
    "question": "Welche Aussage erklärt „Gentrifizierung“ am besten?",
    "options": {
      "A": "Bau von Wohnheimen für Studierende am Stadtrand der Großstädte",
      "B": "Verbot von Verkehr in der Innenstadt zu bestimmten Zeiten",
      "C": "Umzug von Firmen aus der Stadt aufs Land wegen niedriger Kosten",
      "D": "Aufwertung eines Stadtviertels, die ärmere Bewohner verdrängt"
    },
    "answer": "D",
    "explanation": "Bei der Gentrifizierung steigen Mieten und Preise, und ärmere Bewohner ziehen weg. Die anderen Beschreibungen sind andere Prozesse.",
    "domain": "wortschatz_themen",
    "id": 989
  },
  {
    "question": "Welches Nomen passt? „Die ... der Studie liegt bei etwa 1.200 Befragten.“",
    "options": {
      "A": "Stichprobe",
      "B": "Stichflamme",
      "C": "Stichwahl",
      "D": "Stichtag"
    },
    "answer": "A",
    "explanation": "Die Stichprobe ist die Auswahl der untersuchten Personen. Die anderen Wörter haben andere Bedeutungen.",
    "domain": "wortschatz_themen",
    "id": 990
  },
  {
    "question": "Was meint „Wissenstransfer“?",
    "options": {
      "A": "Unterricht in kleinen Gruppen an Schulen und Hochschulen",
      "B": "Gewinnung von Daten durch Messungen und Befragungen vor Ort",
      "C": "Archivierung alter Dokumente in Bibliotheken und Museen der Region",
      "D": "Weitergabe von Erkenntnissen aus der Forschung an Praxis und Gesellschaft"
    },
    "answer": "D",
    "explanation": "Wissenstransfer bedeutet, Forschungsergebnisse praktisch nutzbar zu machen. Die anderen Optionen beschreiben andere Aktivitäten.",
    "domain": "wortschatz_themen",
    "id": 991
  },
  {
    "question": "Welches Wort passt? „Der Betrieb bietet flexible Arbeitszeiten und Möglichkeiten zum ... .“",
    "options": {
      "A": "Betriebsausflug",
      "B": "Homeoffice",
      "C": "Berufsausbildung",
      "D": "Probealarm"
    },
    "answer": "B",
    "explanation": "Homeoffice ist Arbeit von zu Hause. Die anderen Optionen passen nicht in den Zusammenhang.",
    "domain": "wortschatz_themen",
    "id": 992
  },
  {
    "question": "Was ist ein „Ballungsraum“?",
    "options": {
      "A": "Gebiet mit besonders vielen Wäldern und Naturschutzflächen",
      "B": "Gebiet, das landwirtschaftlich genutzt wird und kaum Industrie hat",
      "C": "Gebiet mit hoher Bevölkerungsdichte und starker Wirtschaftskraft",
      "D": "Gebiet ohne Straßenanbindung und ohne öffentliche Verkehrsmittel"
    },
    "answer": "C",
    "explanation": "Ein Ballungsraum ist eine dicht besiedelte Region. Die anderen Beschreibungen sind das Gegenteil.",
    "domain": "wortschatz_themen",
    "id": 993
  },
  {
    "question": "Welcher Begriff passt zu „Arbeitsverhältnis beenden, weil die Stelle wegfällt“?",
    "options": {
      "A": "verhaltensbedingte Kündigung",
      "B": "betriebsbedingte Kündigung",
      "C": "fristlose Eigenkündigung",
      "D": "Aufhebungsvertrag mit Abfindung"
    },
    "answer": "B",
    "explanation": "Eine betriebsbedingte Kündigung erfolgt wegen Wegfalls der Stelle. Die anderen Formen haben andere Gründe.",
    "domain": "wortschatz_themen",
    "id": 994
  },
  {
    "question": "Welches Wort bezeichnet eine Pflanzenart, die nicht ursprünglich in einer Region heimisch ist?",
    "options": {
      "A": "Leitart",
      "B": "Zierpflanze",
      "C": "invasive Art",
      "D": "Nutzart"
    },
    "answer": "C",
    "explanation": "Invasive Arten werden eingeschleppt und verdrängen oft heimische Arten. Die anderen Begriffe sind nicht genau.",
    "domain": "wortschatz_themen",
    "id": 995
  },
  {
    "question": "Welche Bedeutung hat „Ehrenamtliche“?",
    "options": {
      "A": "Menschen, die für besondere Leistungen Orden erhalten",
      "B": "Menschen, die unentgeltlich gemeinnützige Aufgaben übernehmen",
      "C": "Beamte mit besonders hohem Dienstgrad im Staatsdienst",
      "D": "Politiker, die ein Amt an Parteimitglieder vergeben"
    },
    "answer": "B",
    "explanation": "Ehrenamtliche arbeiten freiwillig und meist unbezahlt für das Gemeinwohl. Die anderen Beschreibungen sind falsch.",
    "domain": "wortschatz_themen",
    "id": 996
  },
  {
    "question": "Welcher Ausdruck beschreibt die Abnahme der Artenvielfalt?",
    "options": {
      "A": "Artenschutz",
      "B": "Artenreichtum",
      "C": "Artensterben",
      "D": "Artenvergleich"
    },
    "answer": "C",
    "explanation": "Artensterben ist das Aussterben von Arten. „Artenschutz“ ist die Gegenmaßnahme, „Artenreichtum“ der gute Zustand.",
    "domain": "wortschatz_themen",
    "id": 997
  },
  {
    "question": "Welches Adjektiv passt? „Das Ergebnis ist wissenschaftlich ... , weil es mehrfach bestätigt wurde.“",
    "options": {
      "A": "belastbar",
      "B": "bedenklich",
      "C": "beiläufig",
      "D": "bescheiden"
    },
    "answer": "A",
    "explanation": "„Belastbar“ meint, dass etwas zuverlässig ist. Die anderen Adjektive passen nicht.",
    "domain": "wortschatz_themen",
    "id": 998
  },
  {
    "question": "Was bedeutet „Wertschöpfung“ im Wirtschaftsbereich?",
    "options": {
      "A": "Preisnachlass für Großkunden bei hohen Abnahmemengen",
      "B": "Kosten für die Lagerung von Waren im Großhandel",
      "C": "Zuwachs an Wert durch Produktion und Dienstleistung",
      "D": "Gewinn, der an die Aktionäre ausgeschüttet wird"
    },
    "answer": "C",
    "explanation": "Wertschöpfung ist der in einem Betrieb erzeugte Mehrwert. Die anderen Aussagen beschreiben andere Posten.",
    "domain": "wortschatz_themen",
    "id": 999
  },
  {
    "question": "Welcher Ausdruck beschreibt das Zusammenwirken mehrerer Fachrichtungen?",
    "options": {
      "A": "interdisziplinäre Zusammenarbeit",
      "B": "monothematische Ausrichtung",
      "C": "isolierte Einzelforschung im Labor",
      "D": "punktuelle Einzelbefragung vor Ort"
    },
    "answer": "A",
    "explanation": "„Interdisziplinär“ bezieht sich auf die Zusammenarbeit verschiedener Fächer. Die anderen Optionen drücken das Gegenteil oder anderes aus.",
    "domain": "wortschatz_themen",
    "id": 1000
  }
];
