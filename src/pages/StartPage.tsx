import { Link } from 'react-router-dom';
import { ArrowRight, DoorOpen, Flame, Headset, Maximize, Settings, Skull, Users, Wallet, Wifi } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { CONTACT_EMAIL, DISCORD_URL, META_URL, keyArtThemes } from '@/lib/site';
import SteelCard from '@/components/SteelCard';
import HazardDivider from '@/components/HazardDivider';
import KeyArt from '@/components/KeyArt';
import PageHero from '@/components/PageHero';
import Backdrop from '@/components/Backdrop';
import WeaponImage from '@/components/WeaponImage';
import {
  realityBreachSteps,
  riftSteps,
  startHelp,
  startMoves,
  startNeeds,
  startSettings,
  startTips,
  type StartText,
} from '@/content/start';

const needIcons = [Headset, Maximize, Wallet];

/** The numbered steps of one mode, with a line from number to number. */
function Steps({ steps, de }: { steps: StartText[]; de: boolean }) {
  return (
    <ol className="max-w-3xl">
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex gap-4 sm:gap-6 pb-8 last:pb-0">
          {i < steps.length - 1 && <span className="absolute left-5 top-10 bottom-0 w-px bg-blood/40" aria-hidden="true" />}
          <span className="relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center bg-blood font-heading text-lg text-bone" aria-hidden="true">{i + 1}</span>
          <div className="min-w-0 pt-1">
            <h3 className="font-heading text-lg uppercase text-bone mb-1">{de ? s.titleDe : s.title}</h3>
            <p className="text-sm lg:text-base text-bone-muted font-body font-light leading-relaxed">{de ? s.textDe : s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** "Getting started": what you need, which mode first, the first minutes step by step, and help (texts in content/start.ts). */
export default function StartPage() {
  const { t, lang } = useI18n();
  const de = lang === 'de';

  const choices = [
    {
      href: '#reality-breach',
      theme: keyArtThemes.realityBreach,
      icon: DoorOpen,
      tag: de ? 'Unser Tipp für den Anfang' : 'Our pick for a first game',
      name: 'Reality Breach',
      text: de
        ? 'Zombies brechen durch deine echte Tür. Ein Training zeigt dir in deinem eigenen Raum, wie alles geht. Du brauchst einen Raumscan.'
        : 'Zombies break in through your real door. A training in your own room shows you how everything works. You need a room scan.',
    },
    {
      href: '#rift',
      theme: keyArtThemes.rift,
      icon: Flame,
      tag: de ? 'Am schnellsten drin' : 'Quickest way in',
      name: 'Rift',
      text: de
        ? 'Zeig auf eine Wand, und ein Portal reißt sie auf. Kein Raumscan, kein Einrichten, einfach losschießen.'
        : 'Point at a wall and a portal tears it open. No room scan, no setup, just start shooting.',
    },
  ];

  const together = [
    {
      icon: Users,
      title: de ? 'Im selben Raum' : 'In the same room',
      text: de
        ? 'REALITY BREACH oder RIFT mit bis zu vier Leuten, jeder mit eigenem Headset im selben WLAN. Einer drückt unter SAME ROOM auf HOST, die anderen auf SEARCH. Wie viele mitspielen, stellt der Host in der Lobby unter SLOTS ein.'
        : 'REALITY BREACH or RIFT with up to four people, each with their own headset on the same Wi-Fi. One of you presses HOST under SAME ROOM, the others SEARCH. The host sets how many can join under SLOTS in the lobby.',
    },
    {
      icon: Wifi,
      title: de ? 'Jeder bei sich zu Hause' : 'Everyone at home',
      text: de
        ? 'RIFT geht auch online. Einer drückt unter ONLINE auf HOST und verrät den Code aus der Lobby, die anderen geben ihn unter JOIN A GAME mit ENTER A CODE ein. Noch leichter geht es über FRIENDS im Hauptmenü. Und wenn gerade niemand Zeit hat: PUBLIC GAMES.'
        : 'RIFT also works online. One of you presses HOST under ONLINE and shares the code from the lobby, the others enter it under JOIN A GAME with ENTER A CODE. FRIENDS in the main menu makes it even easier. And if nobody has time right now: PUBLIC GAMES.',
    },
  ];

  return (
    <div className="pt-16">
      <PageHero
        theme={keyArtThemes.game}
        kicker={`// ${t('nav.start')}`}
        title={t('nav.start')}
        intro={de
          ? 'Neu hier? Dann bist du richtig. Hier erfährst du, was du brauchst, mit welchem Modus du am besten anfängst und wie du deine erste Welle überlebst.'
          : 'New here? You are in the right place. Find out what you need, which mode to try first, and how to survive your first wave.'}
      >
        <nav aria-label={de ? 'Auf dieser Seite' : 'On this page'} className="flex flex-wrap gap-2 mt-6">
          {[
            { href: '#reality-breach', label: 'Reality Breach' },
            { href: '#rift', label: 'Rift' },
            { href: '#together', label: de ? 'Mit Freunden' : 'With friends' },
            { href: '#help', label: de ? 'Es klappt nicht?' : 'Need help?' },
          ].map((l) => (
            <a key={l.href} href={l.href} className="px-3 py-2 bg-bg/60 border border-bone/30 text-bone text-xs font-heading uppercase tracking-wider hover:border-ember hover:text-ember transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* WHAT YOU NEED */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 lg:px-8">
        <h2 className="section-title font-heading text-2xl lg:text-3xl uppercase text-bone mb-8">{de ? 'Das brauchst du' : 'What you need'}</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {startNeeds.map((n, i) => {
            const Icon = needIcons[i];
            return (
              <SteelCard key={n.title} className="p-6 hover:border-blood/40 transition-colors">
                <div className="relative z-10">
                  <Icon className="w-6 h-6 text-blood mb-3" />
                  <h3 className="font-heading text-lg uppercase text-bone mb-2">{de ? n.titleDe : n.title}</h3>
                  <p className="text-sm text-bone-muted font-body font-light leading-relaxed">{de ? n.textDe : n.text}</p>
                </div>
              </SteelCard>
            );
          })}
        </div>
        {de && (
          <p className="text-sm text-bone-muted font-body font-light leading-relaxed mt-6">
            Das Spiel ist auf Englisch. Wörter in GROSSBUCHSTABEN stehen auf dieser Seite deshalb so da, wie du sie im Menü findest.
          </p>
        )}
      </section>

      <HazardDivider />

      {/* WHICH MODE FIRST */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 lg:px-8">
        <h2 className="section-title font-heading text-2xl lg:text-3xl uppercase text-bone mb-8">{de ? 'Womit fängst du an?' : 'Where to start?'}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {choices.map((c) => (
            <a key={c.href} href={c.href}>
              <SteelCard className="group overflow-hidden hover:border-blood/40 transition-colors h-full">
                <div className="relative h-48 overflow-hidden">
                  <KeyArt theme={c.theme} widths={[1280, 800]} sizes="(min-width: 768px) 50vw, 100vw" alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-surface via-bg-surface/30 to-transparent" />
                </div>
                <div className="relative z-10 p-6">
                  <p className="text-[10px] font-heading text-ember uppercase tracking-wider mb-1">{c.tag}</p>
                  <h3 className="font-heading text-xl uppercase text-bone mb-2 flex items-center gap-2">
                    <c.icon className="w-5 h-5 text-blood" /> {c.name}
                  </h3>
                  <p className="text-sm text-bone-muted font-body font-light leading-relaxed">{c.text}</p>
                  <span className="inline-flex items-center gap-1 mt-4 text-xs font-heading text-blood uppercase tracking-wider group-hover:gap-2 transition-all">
                    {de ? 'So geht es' : 'Show me how'} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </SteelCard>
            </a>
          ))}
        </div>
      </section>

      <HazardDivider />

      {/* REALITY BREACH */}
      <div id="reality-breach" className="scroll-mt-16">
        <Backdrop theme={keyArtThemes.realityBreach}>
          <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 lg:px-8">
            <span className="kicker text-xs font-heading uppercase tracking-widest text-blood">Reality Breach</span>
            <h2 className="section-title font-heading text-2xl lg:text-3xl uppercase text-bone mt-2 mb-10">{de ? 'Dein erstes Spiel' : 'Your first game'}</h2>
            <Steps steps={realityBreachSteps} de={de} />
          </section>
        </Backdrop>
      </div>

      {/* MOVES */}
      <section className="pb-16 lg:pb-24 max-w-7xl mx-auto px-4 lg:px-8">
        <h2 className="section-title font-heading text-2xl uppercase text-bone mb-8">{de ? 'Sechs Handgriffe, die dir das Leben retten' : 'Six moves that keep you alive'}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {startMoves.map((m) => (
            <SteelCard key={m.title} className="p-5 hover:border-blood/40 transition-colors">
              <div className="relative z-10">
                <WeaponImage id={m.image} alt="" className="w-full h-28 object-contain mb-4" />
                <h3 className="font-heading text-base uppercase text-bone mb-2">{de ? m.titleDe : m.title}</h3>
                <p className="text-sm text-bone-muted font-body font-light leading-relaxed">{de ? m.textDe : m.text}</p>
              </div>
            </SteelCard>
          ))}
        </div>

        <h2 className="section-title font-heading text-2xl uppercase text-bone mt-16 mb-8">{de ? 'Vier Tipps für die ersten Wellen' : 'Four tips for your first waves'}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {startTips.map((s) => (
            <SteelCard key={s.title} className="p-5 border-gold/30">
              <div className="relative z-10">
                <h3 className="font-heading text-base uppercase text-gold mb-2">{de ? s.titleDe : s.title}</h3>
                <p className="text-sm text-bone-muted font-body font-light leading-relaxed">{de ? s.textDe : s.text}</p>
              </div>
            </SteelCard>
          ))}
        </div>
      </section>

      <HazardDivider />

      {/* RIFT */}
      <div id="rift" className="scroll-mt-16">
        <Backdrop theme={keyArtThemes.rift} opacity={0.16}>
          <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 lg:px-8">
            <span className="kicker text-xs font-heading uppercase tracking-widest text-blood">Rift</span>
            <h2 className="section-title font-heading text-2xl lg:text-3xl uppercase text-bone mt-2 mb-10">{de ? 'Dein erster Lauf' : 'Your first run'}</h2>
            <Steps steps={riftSteps} de={de} />
          </section>
        </Backdrop>
      </div>

      <HazardDivider />

      {/* TOGETHER */}
      <section id="together" className="scroll-mt-16 py-16 lg:py-24 max-w-7xl mx-auto px-4 lg:px-8">
        <h2 className="section-title font-heading text-2xl lg:text-3xl uppercase text-bone mb-8">{de ? 'Mit Freunden spielen' : 'Play with friends'}</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {together.map((c) => (
            <SteelCard key={c.title} className="p-6 hover:border-blood/40 transition-colors">
              <div className="relative z-10">
                <c.icon className="w-6 h-6 text-blood mb-3" />
                <h3 className="font-heading text-lg uppercase text-bone mb-2">{c.title}</h3>
                <p className="text-sm text-bone-muted font-body font-light leading-relaxed">{c.text}</p>
              </div>
            </SteelCard>
          ))}
        </div>
        <p className="text-sm text-bone-muted font-body font-light leading-relaxed mt-6">
          {de
            ? 'Das Training spielt jeder für sich. Macht es am besten alle einmal, bevor ihr zusammen loslegt.'
            : 'The training is for one player at a time. It is best if each of you plays it once before you team up.'}
          {de ? ' Noch keine Mitspieler? Such dir welche in unserem ' : ' Nobody to play with yet? Find people in our '}
          <a href={DISCORD_URL} data-track="discord_start" target="_blank" rel="noopener noreferrer" className="underline hover:text-bone">Discord</a>.
        </p>
      </section>

      <HazardDivider />

      {/* SETTINGS */}
      <Backdrop theme={keyArtThemes.daylight}>
        <section className="py-16 lg:py-24 max-w-4xl mx-auto px-4 lg:px-8">
          <h2 className="section-title font-heading text-2xl lg:text-3xl uppercase text-bone mb-4">{de ? 'Mach es dir passend' : 'Make it yours'}</h2>
          <p className="text-sm text-bone-muted font-body font-light leading-relaxed mb-6">
            {de
              ? 'Das alles findest du im Hauptmenü unter SETTINGS. Im Spiel kommst du mit der MENU-Taste am linken Controller dorthin.'
              : 'You will find all of this in the main menu under SETTINGS. During a game, press the MENU button on your left controller.'}
          </p>
          <div className="steel-card overflow-hidden">
            {startSettings.map((s) => (
              <div key={s.path} className="relative z-10 grid sm:grid-cols-2 gap-x-4 gap-y-1 px-4 py-3 border-b border-bg-steel/40 last:border-0">
                <span className="text-sm text-bone-muted font-body font-light">{de ? s.wishDe : s.wish}</span>
                <span className="text-sm font-heading text-ember flex items-start gap-2"><Settings className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />{s.path}</span>
              </div>
            ))}
          </div>
        </section>
      </Backdrop>

      <HazardDivider />

      {/* HELP */}
      <section id="help" className="scroll-mt-16 py-16 lg:py-24 max-w-4xl mx-auto px-4 lg:px-8">
        <h2 className="section-title font-heading text-2xl lg:text-3xl uppercase text-bone mb-8">{de ? 'Es klappt nicht?' : 'Need help?'}</h2>
        <dl className="space-y-3">
          {startHelp.map((h) => (
            <div key={h.title} className="steel-card px-5 py-4">
              <dt className="relative z-10 text-base text-bone font-body font-medium mb-1">{de ? h.titleDe : h.title}</dt>
              <dd className="relative z-10 text-sm text-bone-muted font-body font-light leading-relaxed">{de ? h.textDe : h.text}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-bone-muted font-body font-light leading-relaxed mt-6">
          {de ? 'Nicht dabei? Schau in die ' : 'Not on the list? Have a look at the '}
          <Link to="/faq" className="underline hover:text-bone">{de ? 'häufigen Fragen' : 'FAQ'}</Link>
          {de ? ' oder schreib uns: ' : ' or write to us: '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:text-bone break-all">{CONTACT_EMAIL}</a>
          {de ? '. Oder frag in unserem ' : '. Or ask in our '}
          <a href={DISCORD_URL} data-track="discord_help" target="_blank" rel="noopener noreferrer" className="underline hover:text-bone">Discord</a>.
        </p>
      </section>

      <HazardDivider />

      {/* CTA */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0">
          <KeyArt theme={keyArtThemes.realityBreach} widths={[1920, 1280, 800]} alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/50" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center px-4">
          <h2 className="section-title text-center font-heading text-2xl lg:text-4xl uppercase text-bone mb-6">{de ? 'Alles klar? Dann ran an die Tür.' : 'All set? Then get to the door.'}</h2>
          <a
            href={META_URL}
            data-track="start_store"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-blood hover:bg-blood-hover text-bone font-heading uppercase tracking-wider text-sm transition-all hover:scale-105 glow-blood"
          >
            <Skull className="w-5 h-5" />
            {t('hero.cta')}
          </a>
        </div>
      </section>
    </div>
  );
}
