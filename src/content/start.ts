/**
 * Texts of the page "Getting started" (/start). Facts from the game's code (version 0.1.6): ModeIntroSteps.cs,
 * TrainingRun.cs, LobbyPanel.*.cs, SettingsBoard.cs, RoomValidationConfig.cs. The game's own button labels stay English in
 * both languages, because the game is in English.
 */

export interface StartText {
  title: string;
  titleDe: string;
  text: string;
  textDe: string;
}

export const startNeeds: StartText[] = [
  {
    title: 'Your headset',
    titleDe: 'Dein Headset',
    text: 'A Meta Quest 3 or 3S and both controllers. The game is in the Meta Horizon Store, free to start.',
    textDe: 'Eine Meta Quest 3 oder 3S und beide Controller. Das Spiel findest du im Meta Horizon Store, der Einstieg kostet nichts.',
  },
  {
    title: 'A bit of space',
    titleDe: 'Etwas Platz',
    text: 'About 2 × 2 m of clear floor is enough. You will turn, dodge and swing a bat, so keep well away from lamps, TVs and flatmates. And leave the lights on, so the headset can see your room.',
    textDe: 'Etwa 2 × 2 m freier Boden reichen. Du wirst dich drehen, ausweichen und einen Schläger schwingen, also halte Abstand zu Lampen, Fernseher und Mitbewohnern. Und lass das Licht an, damit das Headset deinen Raum sieht.',
  },
  {
    title: 'Try it for free',
    titleDe: 'Kostenlos testen',
    text: 'You can play REALITY BREACH and RIFT for 90 minutes each for free. Plenty of time to find out which one is yours.',
    textDe: 'REALITY BREACH und RIFT kannst du je 90 Minuten kostenlos spielen. Genug Zeit, um herauszufinden, was dir mehr liegt.',
  },
];

export const realityBreachSteps: StartText[] = [
  {
    title: 'Scan your room',
    titleDe: 'Scanne deinen Raum',
    text: 'In the menu, go to REALITY BREACH and press PLAY. If the game asks for your room data, allow it. Never scanned this room before? Press SCAN ROOM, look around slowly, and add your door at the end. That is where they come in.',
    textDe: 'Geh im Menü zu REALITY BREACH und drück PLAY. Fragt das Spiel nach deinen Raumdaten, erlaube den Zugriff. Du hast diesen Raum noch nie gescannt? Dann drück SCAN ROOM, sieh dich langsam um und trag am Ende deine Tür ein. Denn genau da kommen sie rein.',
  },
  {
    title: 'Start the training',
    titleDe: 'Starte das Training',
    text: 'Press PLAY SOLO. For your first game, TRAINING is already selected in the overview. Press START and a voice takes it from there.',
    textDe: 'Drück PLAY SOLO. Bei deinem ersten Spiel ist in der Übersicht schon TRAINING ausgewählt. Drück START, ab da führt dich eine englische Stimme.',
  },
  {
    title: 'Check the doors',
    titleDe: 'Prüf die Türen',
    text: 'Every green frame is a door the dead come through. If one is off, point at a handle, hold the trigger and drag it into place. If a door is missing, look at its wall and press ADD DOOR. All good? Press A.',
    textDe: 'Jeder grüne Rahmen ist eine Tür, durch die Zombies kommen. Sitzt einer schief, zeig auf einen Griff, halt den Trigger gedrückt und zieh ihn zurecht. Fehlt eine Tür, sieh die Wand an und drück ADD DOOR. Alles richtig? Dann drück A.',
  },
  {
    title: 'Learn the moves',
    titleDe: 'Üb die Handgriffe',
    text: 'Draw, shoot, reload, swing the bat, shop. Nobody attacks you yet, so take your time.',
    textDe: 'Ziehen, schießen, nachladen, zuschlagen, einkaufen. Noch greift dich niemand an, also lass dir Zeit.',
  },
  {
    title: 'Two zombies and a boss',
    titleDe: 'Zwei Zombies und ein Boss',
    text: 'Press START when you are ready. If they get you, the fight simply starts over. You cannot lose the training.',
    textDe: 'Drück START, wenn du bereit bist. Erwischen sie dich, beginnt der Kampf einfach von vorn. Verlieren kannst du im Training nicht.',
  },
  {
    title: 'Now for real',
    titleDe: 'Jetzt wird es ernst',
    text: 'The shop opens, then wave 1 begins. From your next game on, you choose in the overview: RESCUE (ten waves until help arrives) or ENDLESS (until they get you).',
    textDe: 'Der Shop öffnet, dann beginnt Welle 1. Ab dem nächsten Spiel wählst du in der Übersicht selbst: RESCUE (zehn Wellen, dann kommt Hilfe) oder ENDLESS (bis sie dich kriegen).',
  },
];

export const riftSteps: StartText[] = [
  {
    title: 'Pick a wall',
    titleDe: 'Such dir eine Wand aus',
    text: 'In the menu, go to RIFT, press PLAY, then PLAY SOLO. Point at a free wall and pull the trigger: the portal tears it open. With the stick you move it nearer or further away.',
    textDe: 'Geh im Menü zu RIFT, drück PLAY und dann PLAY SOLO. Zeig auf eine freie Wand und drück den Trigger: Dort reißt das Portal auf. Mit dem Stick schiebst du es näher heran oder weiter weg.',
  },
  {
    title: 'Start shooting',
    titleDe: 'Schieß los',
    text: 'Press A and the first wave comes. Your pistol is already in your hand.',
    textDe: 'Drück A, und die erste Welle kommt. Deine Pistole hast du schon in der Hand.',
  },
  {
    title: 'Reload with one button',
    titleDe: 'Nachladen per Knopf',
    text: 'A for the right pistol, X for the left one. The ring above the pistol shows when it is ready again.',
    textDe: 'A für die rechte Pistole, X für die linke. Der Ring über der Pistole zeigt dir, wann sie wieder bereit ist.',
  },
  {
    title: 'Get stronger',
    titleDe: 'Werde stärker',
    text: 'After every wave you pick an upgrade: one is free, the stronger one costs coins. You start with 500.',
    textDe: 'Nach jeder Welle suchst du dir ein Upgrade aus: Eins ist gratis, das stärkere kostet Coins. 500 hast du zum Start.',
  },
  {
    title: 'Three hits',
    titleDe: 'Drei Treffer',
    text: 'After three hits you are down. You can buy your way back in with coins, up to three times per run.',
    textDe: 'Nach drei Treffern liegst du am Boden. Mit Coins kannst du weitermachen, bis zu dreimal pro Lauf.',
  },
];

/** `image`: file in public/assets/weapons. */
export const startMoves: (StartText & { image: string })[] = [
  {
    image: 'a3500x',
    title: 'Draw',
    titleDe: 'Ziehen',
    text: 'Reach for your right hip and hold the grip button. Let go at your hip and the pistol goes back into its holster.',
    textDe: 'Greif an deine rechte Hüfte und halt den Grip gedrückt. Lässt du an der Hüfte los, steckt die Pistole wieder im Holster.',
  },
  {
    image: 'ammo',
    title: 'Reload',
    titleDe: 'Nachladen',
    text: 'Press B and the old magazine drops out (X if you hold the pistol in your left hand). Grab a new one from your chest and push it up into the pistol until it clicks.',
    textDe: 'Drück B, dann fällt das alte Magazin heraus (X, wenn du die Pistole links hältst). Greif dir ein neues von der Brust und schieb es von unten in die Pistole, bis es klickt.',
  },
  {
    image: 'bat',
    title: 'Hit them',
    titleDe: 'Zuschlagen',
    text: 'The bat hangs on your belt, right behind the pistol. Swing hard: a good hit knocks them back.',
    textDe: 'Der Baseballschläger hängt am Gürtel, gleich hinter der Pistole. Hol kräftig aus: Ein guter Treffer wirft sie zurück.',
  },
  {
    image: 'katana',
    title: 'Dropped something?',
    titleDe: 'Etwas fallen gelassen?',
    text: 'No need to bend down. Point your empty hand at the weapon until a ring lights up, then press the grip button. It flies into your hand.',
    textDe: 'Bücken musst du dich nicht. Zeig mit der leeren Hand auf die Waffe, bis ein Ring aufleuchtet, und drück den Grip. Sie fliegt dir in die Hand.',
  },
  {
    image: 'boards',
    title: 'Board up a door',
    titleDe: 'Tür vernageln',
    text: 'You get boards in the shop under SUPPLIES. Hold one against a doorway until the outline glows, then let go.',
    textDe: 'Bretter bekommst du im Shop unter SUPPLIES. Halt eins vor den Türrahmen, bis der Umriss leuchtet, und lass los.',
  },
  {
    image: 'pain-pills',
    title: 'Heal',
    titleDe: 'Heilen',
    text: 'Grab the pain pills from the right side of your chest and hold them to your mouth. That brings back half your health.',
    textDe: 'Greif dir die Schmerztabletten rechts von der Brust und halt sie an den Mund. Das bringt dir die Hälfte deiner Gesundheit zurück.',
  },
];

export const startTips: StartText[] = [
  {
    title: 'Start on Easy',
    titleDe: 'Fang auf Easy an',
    text: 'Unlimited pistol ammo, one pack of pills, and you heal between waves. Hard has none of that.',
    textDe: 'Unbegrenzte Pistolenmunition, eine Packung Tabletten und Heilung zwischen den Wellen. Auf Hard gibt es nichts davon.',
  },
  {
    title: 'Aim for the head',
    titleDe: 'Ziel auf den Kopf',
    text: 'It puts them down fastest. And if you take their legs, they keep crawling.',
    textDe: 'So gehen sie am schnellsten zu Boden. Ohne Beine kriechen sie nämlich einfach weiter.',
  },
  {
    title: 'Reload early',
    titleDe: 'Lade früh nach',
    text: 'A new magazine takes both hands. Better now than with a zombie in your face.',
    textDe: 'Für ein neues Magazin brauchst du beide Hände. Also lieber jetzt als mit einem Zombie vor der Nase.',
  },
  {
    title: 'Save up for the Armory',
    titleDe: 'Spar fürs Arsenal',
    text: 'What you buy in the shop lasts for this run. What you unlock in the ARMORY is yours for good.',
    textDe: 'Was du im Shop kaufst, hast du nur für diesen Lauf. Was du im ARMORY freischaltest, gehört dir für immer.',
  },
];

/** `path`: where to find it in the game's SETTINGS (labels as in the game). */
export const startSettings: { wish: string; wishDe: string; path: string }[] = [
  { wish: 'I am left-handed', wishDe: 'Ich bin Linkshänder', path: 'CONTROLS → HANDEDNESS' },
  { wish: 'I miss the pistol when I reach for it', wishDe: 'Ich greife an der Pistole vorbei', path: 'CONTROLS → RIGHT HIP HEIGHT / FORWARD' },
  { wish: 'I do not want to keep holding the grip button', wishDe: 'Ich will den Grip nicht dauernd halten', path: 'CONTROLS → GRIP' },
  { wish: 'I want to see ammo and health all the time', wishDe: 'Ich will Munition und Leben immer sehen', path: 'DISPLAY → HUD' },
  { wish: 'I want less blood', wishDe: 'Ich will weniger Blut', path: 'GAME → GORE' },
  { wish: 'Flashing lights bother me', wishDe: 'Lichtblitze stören mich', path: 'ACCESS → REDUCE FLASHES' },
];

/** Questions when something does not work (title = question, text = answer). */
export const startHelp: StartText[] = [
  {
    title: 'The game finds no door.',
    titleDe: 'Das Spiel findet keine Tür.',
    text: 'Start anyway. The door setup opens before the game: look at the wall with your door and press ADD DOOR.',
    textDe: 'Starte trotzdem. Vor dem Spiel öffnet sich die Türeinrichtung: Sieh die Wand mit deiner Tür an und drück ADD DOOR.',
  },
  {
    title: 'My play area is too small.',
    titleDe: 'Meine Spielfläche ist zu klein.',
    text: 'REALITY BREACH needs at least 2 m² of clear floor. Move some furniture and scan the room again. Or play RIFT, which needs no scan.',
    textDe: 'REALITY BREACH braucht mindestens 2 m² freien Boden. Rück ein paar Möbel zur Seite und scanne den Raum neu. Oder spiel RIFT, das kommt ohne Scan aus.',
  },
  {
    title: 'The game shows the wrong room.',
    titleDe: 'Das Spiel zeigt den falschen Raum.',
    text: 'Press NEXT ROOM until you see the one you are standing in. If it is not there, scan it with SCAN ROOM.',
    textDe: 'Drück NEXT ROOM, bis der Raum erscheint, in dem du stehst. Ist er nicht dabei, scanne ihn mit SCAN ROOM.',
  },
  {
    title: 'The game cannot see my room.',
    titleDe: 'Das Spiel sieht meinen Raum nicht.',
    text: 'It needs your permission. Press ALLOW ACCESS. If that does not help, allow spatial data for the game in your headset’s privacy settings, then press CHECK AGAIN.',
    textDe: 'Dafür braucht es deine Erlaubnis. Drück ALLOW ACCESS. Hilft das nicht, erlaub dem Spiel in den Datenschutz-Einstellungen deines Headsets den Zugriff auf räumliche Daten (Spatial data) und drück dann CHECK AGAIN.',
  },
  {
    title: 'I skipped the training. Can I get it back?',
    titleDe: 'Ich habe das Training übersprungen. Wie komme ich wieder hin?',
    text: 'Go to REALITY BREACH and press PLAY SOLO. In the overview, press the button with the run type until it says TRAINING.',
    textDe: 'Geh zu REALITY BREACH und drück PLAY SOLO. In der Übersicht drückst du so oft auf die Schaltfläche mit der Spielart, bis dort TRAINING steht.',
  },
];
