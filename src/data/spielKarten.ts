// Einzelne Karten für die Kartenfolge auf der Spiel-Seite (Fragekarten, Blitzkarten, Situationskarten).
// Der Text steht auf den Karten selbst und ist Deutsch; er dient hier als Bildbeschreibung (lang="de").
// Schlüssel = Nummer der Station in der Bildstrecke (0 = Schritt 1). Bilder: public/img/spielablauf/karten/

export interface Karte { file: string; w: number; h: number; alt: string }

export const KARTEN: Record<number, Karte[]> = {
  // Fragekarten
  5: [
    { file: 'frage-1.webp', w: 492, h: 459, alt: 'Gefühls-Frage: Was tut dir gut, wenn du dieses Gefühl hast?' },
    { file: 'frage-2.webp', w: 494, h: 458, alt: 'Beziehungs-Frage: Was würdest du zu deinem Freund sagen, wenn er oder sie sich so fühlt?' },
    { file: 'frage-3.webp', w: 492, h: 462, alt: 'Beziehungs-Frage: Was würdest du machen, wenn dein Freund so fühlt?' },
    { file: 'frage-4.webp', w: 494, h: 462, alt: 'Beziehungs-Frage: Möchtest du dann alleine sein oder bei jemandem?' },
    { file: 'frage-5.webp', w: 492, h: 462, alt: 'Beziehungs-Frage: Hast du das jemandem erzählt?' },
    { file: 'frage-6.webp', w: 494, h: 462, alt: 'Beziehungs-Frage: Möchtest du dich bewegen oder sitzen, wenn du dich so fühlst?' },
  ],
  // Blitzkarten
  6: [
    { file: 'blitz-1.webp', w: 544, h: 700, alt: 'Blitzkarte 11: Wenn ich ein Bild fertig gemalt habe und es jemandem zeige …' },
    { file: 'blitz-2.webp', w: 554, h: 700, alt: 'Blitzkarte 13: Wenn ich etwas immer wieder versuche, aber es einfach nicht klappt …' },
    { file: 'blitz-3.webp', w: 554, h: 700, alt: 'Blitzkarte: Wenn ich beim Gruppenspiel auf meinen Zug warte …' },
    { file: 'blitz-4.webp', w: 554, h: 700, alt: 'Blitzkarte: Wenn ich ein Spiel verliere und die andere Seite jubelt …' },
  ],
  // Situationskarten
  7: [
    { file: 'situation-1.webp', w: 900, h: 635, alt: 'Situationskarte: Du schaffst etwas zum ersten Mal alleine' },
    { file: 'situation-2.webp', w: 900, h: 633, alt: 'Situationskarte: Yubuu gewinnt!' },
    { file: 'situation-3.webp', w: 900, h: 631, alt: 'Situationskarte: Dein erster Tag in der Kita' },
    { file: 'situation-4.webp', w: 900, h: 632, alt: 'Situationskarte: Geburtstag eines Freundes' },
  ],
};
