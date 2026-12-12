import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';

type Lang = 'en' | 'de';

interface I18nCtx {
  lang: Lang;
  t: (key: string) => string;
  toggle: () => void;
}

const translations: Record<string, Record<Lang, string>> = {
  'nav.home': { en: 'Home', de: 'Startseite' },
  'nav.game': { en: 'The Game', de: 'Das Spiel' },
  'nav.start': { en: 'Getting started', de: 'Erste Schritte' },
  'nav.modes': { en: 'Game Modes', de: 'Spielmodi' },
  'nav.arsenal': { en: 'Arsenal', de: 'Arsenal' },
  'nav.leaderboard': { en: 'Leaderboard', de: 'Bestenliste' },
  'nav.news': { en: 'News', de: 'News' },
  'nav.press': { en: 'Press', de: 'Presse' },
  'nav.faq': { en: 'FAQ', de: 'FAQ' },
  'nav.join': { en: 'Meta Quest', de: 'Meta Quest' },
  'hero.tagline': { en: 'The zombie apocalypse begins… in your home!', de: 'Die Zombie-Apokalypse beginnt … in deinem Wohnzimmer!' },
  'hero.sub': { en: 'Mixed Reality · Meta Quest 3 / 3S · Solo & Co-op', de: 'Mixed Reality · Meta Quest 3 / 3S · Solo & Co-op' },
  'hero.coming': { en: 'Out now on Meta Quest 3 and 3S', de: 'Jetzt für Meta Quest 3 und 3S' },
  'hero.ea': { en: 'Early Access', de: 'Early Access' },
  'hero.cta': { en: 'Get it free on Meta Quest', de: 'Kostenlos auf Meta Quest holen' },
  'hero.trailer': { en: 'Watch trailer', de: 'Trailer ansehen' },
  'trailer.title': { en: 'Trailer', de: 'Trailer' },
  'live.title': { en: 'Live numbers', de: 'Live-Zahlen' },
  'live.online': { en: 'Playing now', de: 'Spielen gerade' },
  'live.players': { en: 'Players in total', de: 'Spieler insgesamt' },
  'live.rounds': { en: 'Rounds played', de: 'Runden gespielt' },
  'live.zombies': { en: 'Zombies killed', de: 'Zombies erledigt' },
  'trailer.label': { en: 'Zombie Reality Breach trailer', de: 'Trailer zu Zombie Reality Breach' },
  'trailer.play': { en: 'Play trailer', de: 'Trailer abspielen' },
  'hero.ar': { en: 'Start your AR Zombie Journey', de: 'Start your AR Zombie Journey' },
  'pitch.1.title': { en: 'Your room is the level.', de: 'Dein Raum ist das Level.' },
  'pitch.1.text': { en: 'In Reality Breach the game reads your room scan. Zombies smash through your real doors, or through a door you mark on any wall.', de: 'In Reality Breach liest das Spiel deinen Raumscan. Zombies brechen durch deine echten Türen, oder durch eine Tür, die du an einer Wand markierst.' },
  'pitch.2.title': { en: 'Real weapons, real hands.', de: 'Echte Waffen, echte Hände.' },
  'pitch.2.text': { en: 'Draw from your belt, rack the slide, swap magazines by hand, swing a bat. No button reloads.', de: 'Zieh vom Gürtel, lade durch, wechsle Magazine per Hand, schwing den Schläger. Kein Nachladen per Knopfdruck.' },
  'pitch.3.title': { en: 'Survive together.', de: 'Gemeinsam überleben.' },
  'pitch.3.text': { en: 'Co-op for up to four players: Reality Breach in the same room, Rift in the same room or online. Revive a downed friend with your hand.', de: 'Co-op für bis zu vier Spieler: Reality Breach im selben Raum, Rift im selben Raum oder online. Hilf einem Freund mit der Hand wieder auf.' },
  'home.start': { en: 'New here? Start with this', de: 'Neu hier? So fängst du an' },
  'home.modes': { en: 'Two ways to survive, a third on its way', de: 'Zwei Arten zu überleben, die dritte kommt noch' },
  'home.top5': { en: 'Global Leaderboards', de: 'Globale Bestenlisten' },
  'home.viewAll': { en: 'All boards', de: 'Alle Bestenlisten' },
  'home.latestNews': { en: 'Latest Transmissions', de: 'Letzte Übertragungen' },
  'home.allNews': { en: 'All News', de: 'Alle News' },
  'home.free.title': { en: 'Free to start', de: 'Kostenlos anfangen' },
  'home.free.text': { en: 'Play REALITY BREACH and RIFT for 90 minutes each for free, and you can always finish a run you started. Then buy only the modes you want, or all of them in the Complete Pack. OUTBREAK (VR) arrives in a later update, free for Complete Pack owners. No loot boxes, no pay-to-win.', de: 'Spiele REALITY BREACH und RIFT je 90 Minuten kostenlos; einen angefangenen Lauf spielst du immer zu Ende. Danach kaufst du nur die Modi, die du willst, oder alle im Komplettpaket. OUTBREAK (VR) kommt mit einem späteren Update, mit dem Komplettpaket ohne Aufpreis. Keine Lootboxen, kein Pay-to-win.' },
  'home.cta.title': { en: 'Out now on Meta Quest 3 and 3S.', de: 'Jetzt für Meta Quest 3 und 3S.' },
  'loop.scan': { en: 'Scan room', de: 'Raum scannen' },
  'loop.confirm': { en: 'Confirm breach points', de: 'Durchbrüche bestätigen' },
  'loop.wave': { en: 'Wave', de: 'Welle' },
  'loop.break': { en: 'Break & Shop', de: 'Pause & Shop' },
  'loop.next': { en: 'Next wave', de: 'Nächste Welle' },
  'loop.death': { en: 'Death', de: 'Tod' },
  'loop.score': { en: 'Score', de: 'Punkte' },
  'leaderboard.title': { en: 'Leaderboard', de: 'Bestenliste' },
  'leaderboard.easy': { en: 'Easy', de: 'Leicht' },
  'leaderboard.hard': { en: 'Hard', de: 'Schwer' },
  'leaderboard.solo': { en: 'Solo', de: 'Solo' },
  'leaderboard.coop': { en: 'Co-op', de: 'Co-op' },
  'leaderboard.realityBreach': { en: 'Reality Breach', de: 'Reality Breach' },
  'leaderboard.rift': { en: 'Rift', de: 'Rift' },
  'leaderboard.rooftop': { en: 'Rooftop', de: 'Rooftop' },
  'leaderboard.safeZone': { en: 'Safe Zone', de: 'Safe Zone' },
  'leaderboard.gasStation': { en: 'Gas Station', de: 'Gas Station' },
  'leaderboard.closed.title': { en: 'Global leaderboards open at launch', de: 'Globale Bestenlisten starten zum Release' },
  'leaderboard.closed.text': { en: 'There are no public scores yet. When the game launches, these boards open here, each split by difficulty and by solo or co-op.', de: 'Es gibt noch keine öffentlichen Punktestände. Zum Release des Spiels öffnen hier diese Bestenlisten, jeweils getrennt nach Schwierigkeit und nach Solo oder Co-op.' },
  'leaderboard.boards': { en: 'Boards at launch', de: 'Bestenlisten zum Release' },
  'leaderboard.live.title': { en: 'Global leaderboards', de: 'Globale Bestenlisten' },
  'leaderboard.live.text': { en: 'Top 10 per board, straight from the game. Updated every 10 minutes.', de: 'Top 10 je Bestenliste, direkt aus dem Spiel. Aktualisiert alle 10 Minuten.' },
  'leaderboard.empty': { en: 'No scores yet. Be the first.', de: 'Noch keine Punkte. Sei der Erste.' },
  'leaderboard.loading': { en: 'Loading scores…', de: 'Lade Punktestände…' },
  'leaderboard.rank': { en: '#', de: '#' },
  'leaderboard.player': { en: 'Player', de: 'Spieler' },
  'leaderboard.score': { en: 'Score', de: 'Punkte' },
  'leaderboard.wave': { en: 'Wave', de: 'Welle' },
  'leaderboard.kills': { en: 'Kills', de: 'Kills' },
  'leaderboard.best': { en: 'Best', de: 'Bester' },
  'leaderboard.privacy': { en: 'Which data the game uses for leaderboards is described in the game’s privacy policy.', de: 'Welche Daten das Spiel für Bestenlisten verwendet, steht in der Datenschutzerklärung des Spiels.' },
  'leaderboard.privacyLink': { en: 'Game privacy policy', de: 'Datenschutzerklärung des Spiels' },
  'news.title': { en: 'News & Updates', de: 'Neuigkeiten' },
  'news.roadmap': { en: 'Roadmap', de: 'Roadmap' },
  'press.title': { en: 'Press / Media Kit', de: 'Presse / Media Kit' },
  'press.factsheet': { en: 'Fact Sheet', de: 'Faktenblatt' },
  'press.downloads': { en: 'Downloads', de: 'Downloads' },
  'press.descriptions': { en: 'Descriptions', de: 'Beschreibungen' },
  'press.studio': { en: 'About the Studio', de: 'Über das Studio' },
  'press.terms': { en: 'Terms of Use', de: 'Nutzungsbedingungen' },
  'press.contact': { en: 'Press Contact', de: 'Pressekontakt' },
  'press.copied': { en: 'Copied!', de: 'Kopiert!' },
  'press.copy': { en: 'Copy', de: 'Kopieren' },
  'press.soon': { en: 'Coming soon', de: 'Folgt' },
  'press.keyart': { en: 'Key Art', de: 'Key Art' },
  'press.keyartNote': { en: 'The five key-art themes with logo. Click for the full-size JPG; the full set in every format is in the press kit.', de: 'Die f\u00fcnf Key-Art-Themen mit Logo. Klick f\u00fcr das JPG in voller Gr\u00f6\u00dfe; das komplette Set in allen Formaten steckt im Pressepaket.' },
  'faq.title': { en: 'Frequently Asked Questions', de: 'Häufige Fragen' },
  'faq.statusTitle': { en: 'Release status', de: 'Release-Status' },
  'game.title': { en: 'The Game', de: 'Das Spiel' },
  'game.about': { en: 'About', de: 'Über das Spiel' },
  'game.features': { en: 'Features', de: 'Features' },
  'game.controls': { en: 'Controls', de: 'Steuerung' },
  'game.gear': { en: 'Gear on your body', de: 'Ausrüstung am Körper' },
  'game.req': { en: 'Requirements', de: 'Voraussetzungen' },
  'game.modes': { en: 'Mode families', de: 'Modusfamilien' },
  'arsenal.title': { en: 'Arsenal', de: 'Arsenal' },
  'arsenal.mods': { en: 'Mods & items', de: 'Aufsätze & Gegenstände' },
  'arsenal.economy': { en: 'Shop & Armory', de: 'Shop & Arsenal' },
  'footer.trademark': { en: 'Meta Quest is a trademark of Meta Platforms, Inc.', de: 'Meta Quest ist eine Marke der Meta Platforms, Inc.' },
  'footer.impressum': { en: 'Legal Notice', de: 'Impressum' },
  'footer.privacy': { en: 'Privacy Policy', de: 'Datenschutz' },
  'footer.gamePrivacy': { en: 'Game Privacy', de: 'Datenschutz Spiel' },
  'footer.terms': { en: 'Terms of Use', de: 'Nutzungsbedingungen' },
  'footer.press': { en: 'Press', de: 'Presse' },
  'footer.contact': { en: 'Contact', de: 'Kontakt' },
  'footer.follow': { en: 'Follow us', de: 'Folge uns' },
  'home.discord.kicker': { en: 'Community', de: 'Community' },
  'home.discord.title': { en: 'Join us on Discord', de: 'Komm in unseren Discord' },
  'home.discord.text': {
    en: 'Meet other players, find people to play co-op with, and tell us what you want next. Our studio is there too, so you talk straight to the people who make the game.',
    de: 'Lern andere Spieler kennen, such dir Leute fürs Koop und sag uns, was du dir als Nächstes wünschst. Wir als Studio sind auch da, du redest also direkt mit denen, die das Spiel machen.',
  },
  'home.discord.cta': { en: 'Join the Discord', de: 'Zum Discord' },
  'footer.about': { en: 'Zombie Reality Breach by KaMa Studios. Zombie survival in mixed reality for Meta Quest 3 and 3S. Out now in Early Access.', de: 'Zombie Reality Breach von KaMa Studios. Zombie-Survival in Mixed Reality für Meta Quest 3 und 3S. Jetzt im Early Access.' },
  'modes.title': { en: 'Game Modes', de: 'Spielmodi' },
  'modes.diff': { en: 'Difficulty in Reality Breach', de: 'Schwierigkeit in Reality Breach' },
  'modes.playable': { en: 'Playable (in development)', de: 'Spielbar (in Entwicklung)' },
  'modes.inDev': { en: 'In development', de: 'In Entwicklung' },
  'modes.learnMore': { en: 'Learn more', de: 'Mehr erfahren' },
};

const I18nContext = createContext<I18nCtx>({
  lang: 'en',
  t: (k) => k,
  toggle: () => {},
});

const LANG_KEY = 'zrb.lang';

/** The language chosen with the DE/EN button, else the first language of the browser that the site has, else English. */
function startLanguage(): Lang {
  try {
    const chosen = localStorage.getItem(LANG_KEY);
    if (chosen === 'de' || chosen === 'en') return chosen;
  } catch { /* Blocked storage: the browser language decides. */ }
  const wanted = navigator.languages?.length ? navigator.languages : [navigator.language ?? ''];
  for (const entry of wanted) {
    const code = entry.toLowerCase().split('-')[0];
    if (code === 'de' || code === 'en') return code;
  }
  return 'en';
}

// Set before the first render: analytics reads the language from the document, and effects of child components run first.
const initialLanguage = startLanguage();
document.documentElement.lang = initialLanguage;

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLanguage);
  const toggle = useCallback(() => {
    const next: Lang = lang === 'en' ? 'de' : 'en';
    try { localStorage.setItem(LANG_KEY, next); } catch { /* Blocked storage: the choice lasts for this visit. */ }
    setLang(next);
  }, [lang]);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const t = useCallback((key: string) => translations[key]?.[lang] ?? key, [lang]);
  return <I18nContext.Provider value={{ lang, t, toggle }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
