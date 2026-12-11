/**
 * Texts of the page "Getting started" (/start). Facts from the game's code (version 0.1.7, menu after concept A): ModeIntroSteps.cs,
 * TrainingRun.cs, LobbyPanel.*.cs, SettingsBoard.cs, SessionLaunchSettings.cs, RoomValidationConfig.cs. The game's own button labels stay English in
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
    text: 'In the main menu, press PLAY on the REALITY BREACH card. If your room is not ready yet, ROOM SETUP opens by itself. If the game asks for your room data, press ALLOW ACCESS. Never scanned this room before? Press SCAN ROOM, look around slowly, and add your door at the end. That is where they come in. Then press DONE.',
    textDe: 'Drück im Hauptmenü auf der Karte REALITY BREACH auf PLAY. Ist dein Raum noch nicht bereit, öffnet sich ROOM SETUP von selbst. Fragt das Spiel nach deinen Raumdaten, drück ALLOW ACCESS. Du hast diesen Raum noch nie gescannt? Dann drück SCAN ROOM, sieh dich langsam um und trag am Ende deine Tür ein. Denn genau da kommen sie rein. Danach drückst du DONE.',
  },
  {
    title: 'Start the training',
    titleDe: 'Starte das Training',
    text: 'Under SOLO, press PLAY. The lobby opens, and for your first game OBJECTIVE is already set to TRAINING. Press START TRAINING and a voice takes it from there.',
    textDe: 'Drück unter SOLO auf PLAY. Die Lobby öffnet sich, und bei deinem ersten Spiel steht OBJECTIVE schon auf TRAINING. Drück START TRAINING, ab da führt dich eine englische Stimme.',
  },
  {
    title: 'Check the doors',
    titleDe: 'Prüf die Türen',
    text: 'The training begins with your doors. Every frame is a door the dead come through. If one is off, point at a handle, hold the trigger and drag it into place. If a door is missing, look at its wall and press ADD DOOR. All good? Press A or DONE - START GAME.',
    textDe: 'Das Training beginnt mit deinen Türen. Jeder Rahmen ist eine Tür, durch die Zombies kommen. Sitzt einer schief, zeig auf einen Griff, halt den Trigger gedrückt und zieh ihn zurecht. Fehlt eine Tür, sieh die Wand an und drück ADD DOOR. Alles richtig? Dann drück A oder DONE - START GAME.',
  },
  {
    title: 'Learn the moves',
    titleDe: 'Üb die Handgriffe',
    text: 'Draw, shoot, reload, swing the bat, check your health, heal, shop. Nobody attacks you yet, so take your time.',
    textDe: 'Ziehen, schießen, nachladen, zuschlagen, Leben prüfen, heilen, einkaufen. Noch greift dich niemand an, also lass dir Zeit.',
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
    text: 'The shop opens, then wave 1 begins. From your next game on, you choose under OBJECTIVE in the lobby: RESCUE (ten waves until help arrives) or ENDLESS (until they get you).',
    textDe: 'Der Shop öffnet, dann beginnt Welle 1. Ab dem nächsten Spiel wählst du in der Lobby unter OBJECTIVE selbst: RESCUE (zehn Wellen, dann kommt Hilfe) oder ENDLESS (bis sie dich kriegen).',
  },
];

export const riftSteps: StartText[] = [
  {
    title: 'Pick a wall',
    titleDe: 'Such dir eine Wand aus',
    text: 'In the main menu, press PLAY on the RIFT card, then PLAY under SOLO. In the lobby, press START RIFT. Point at a free wall and pull the trigger: the portal tears it open. With the stick you move it nearer or further away.',
    textDe: 'Drück im Hauptmenü auf der Karte RIFT auf PLAY und dann unter SOLO auf PLAY. In der Lobby drückst du START RIFT. Zeig auf eine freie Wand und drück den Trigger: Dort reißt das Portal auf. Mit dem Stick schiebst du es näher heran oder weiter weg.',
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
    text: 'Hold Y on your left controller: the red bar is your health. Grab the pain pills from your chest and hold them to your mouth. One pill brings back half your health.',
    textDe: 'Halt Y am linken Controller gedrückt: Der rote Balken ist dein Leben. Greif dir die Schmerztabletten von der Brust und halt sie an den Mund. Eine Tablette bringt dir die Hälfte deines Lebens zurück.',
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
    text: 'What you buy in the shop lasts for this run. What you unlock in the ARMORY is yours for good. You find the ARMORY in the main menu, in the lobby and in the shop.',
    textDe: 'Was du im Shop kaufst, hast du nur für diesen Lauf. Was du im ARMORY freischaltest, gehört dir für immer. Das ARMORY findest du im Hauptmenü, in der Lobby und im Shop.',
  },
];

/** `path`: where to find it in the game's SETTINGS (tab → setting, labels as in the game). */
export const startSettings: { wish: string; wishDe: string; path: string }[] = [
  { wish: 'I am left-handed', wishDe: 'Ich bin Linkshänder', path: 'CONTROLS → HANDEDNESS' },
  { wish: 'I miss the pistol when I reach for it', wishDe: 'Ich greife an der Pistole vorbei', path: 'CONTROLS → RIGHT HIP HEIGHT / FORWARD' },
  { wish: 'I miss the magazines or pills on my chest', wishDe: 'Ich greife an Magazinen oder Tabletten vorbei', path: 'GAME → CHEST HEIGHT / DISTANCE' },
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
    text: 'It says that you are not in the room that was scanned. Go to the scanned room, or open ROOM SETUP and scan the room you are in with SCAN ROOM.',
    textDe: 'Dann steht dort, dass du nicht in dem Raum bist, der gescannt wurde. Geh in den gescannten Raum, oder öffne ROOM SETUP und scanne mit SCAN ROOM den Raum, in dem du stehst.',
  },
  {
    title: 'The game cannot see my room.',
    titleDe: 'Das Spiel sieht meinen Raum nicht.',
    text: 'It needs your permission. On the REALITY BREACH page, open ROOM SETUP and press ALLOW ACCESS. If that does not help, allow spatial data for the game in your headset’s privacy settings, then press CHECK AGAIN.',
    textDe: 'Dafür braucht es deine Erlaubnis. Öffne auf der Seite REALITY BREACH den Dialog ROOM SETUP und drück ALLOW ACCESS. Hilft das nicht, erlaub dem Spiel in den Datenschutz-Einstellungen deines Headsets den Zugriff auf räumliche Daten (Spatial data) und drück dann CHECK AGAIN.',
  },
  {
    title: 'A door frame is in the wrong place.',
    titleDe: 'Ein Türrahmen sitzt an der falschen Stelle.',
    text: 'Open ROOM SETUP and switch on DOOR SETUP. Before your next game you can then drag the frames into place. FORGET DOORS throws away the doors you placed and starts again from your room scan.',
    textDe: 'Öffne ROOM SETUP und schalte DOOR SETUP ein. Vor deinem nächsten Spiel kannst du die Rahmen dann zurechtziehen. FORGET DOORS verwirft die Türen, die du gesetzt hast, und fängt wieder beim Raumscan an.',
  },
  {
    title: 'I skipped the training. Can I get it back?',
    titleDe: 'Ich habe das Training übersprungen. Wie komme ich wieder hin?',
    text: 'Go to REALITY BREACH and press PLAY under SOLO. In the lobby, set OBJECTIVE to TRAINING and press START TRAINING.',
    textDe: 'Geh zu REALITY BREACH und drück unter SOLO auf PLAY. Stell in der Lobby OBJECTIVE auf TRAINING und drück START TRAINING.',
  },
];
