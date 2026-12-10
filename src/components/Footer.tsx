import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { brand } from '@/lib/site';
import { useI18n } from '@/lib/i18n';
import { CONTACT_EMAIL } from '@/lib/site';
import SocialLinks from '@/components/SocialLinks';

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="relative bg-bg/40 border-t border-bg-steel/40">
      <div className="hazard-stripe w-full" />
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <img src={brand.wordmarkOnDark} alt="Zombie Reality Breach" className="w-40 h-auto mb-4" loading="lazy" />
            <p className="text-sm text-bone-muted font-body leading-relaxed max-w-xs">{t('footer.about')}</p>
          </div>

          <div>
            <h4 className="text-xs font-heading uppercase tracking-widest text-bone-muted mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/', label: t('nav.home') },
                { to: '/game', label: t('nav.game') },
                { to: '/start', label: t('nav.start') },
                { to: '/modes', label: t('nav.modes') },
                { to: '/arsenal', label: t('nav.arsenal') },
                { to: '/leaderboard', label: t('nav.leaderboard') },
                { to: '/news', label: t('nav.news') },
                { to: '/press', label: t('nav.press') },
                { to: '/faq', label: t('nav.faq') },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-bone-muted hover:text-blood transition-colors font-body">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-heading uppercase tracking-widest text-bone-muted mb-4">{t('footer.contact')}</h4>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 text-sm text-bone-muted hover:text-blood transition-colors font-body"
            >
              <Mail className="w-4 h-4" />
              {CONTACT_EMAIL}
            </a>
            <h4 className="text-xs font-heading uppercase tracking-widest text-bone-muted mt-8 mb-4">{t('footer.follow')}</h4>
            <SocialLinks />
          </div>
        </div>

        <div className="pt-6 border-t border-bg-steel/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-bone-muted/50 font-body">&copy; {new Date().getFullYear()} KaMa Studios. All rights reserved.</p>
          <div className="flex gap-5 text-xs">
            <Link to="/impressum" className="text-bone-muted/50 hover:text-bone-muted transition-colors font-body">{t('footer.impressum')}</Link>
            <Link to="/datenschutz" className="text-bone-muted/50 hover:text-bone-muted transition-colors font-body">{t('footer.privacy')}</Link>
            {/* The game's own policy is a static page (public/privacy.html), not a React route. */}
            <a href="/privacy" className="text-bone-muted/50 hover:text-bone-muted transition-colors font-body">{t('footer.gamePrivacy')}</a>
            <a href="/terms" className="text-bone-muted/50 hover:text-bone-muted transition-colors font-body">{t('footer.terms')}</a>
            <Link to="/press" className="text-bone-muted/50 hover:text-bone-muted transition-colors font-body">{t('footer.press')}</Link>
          </div>
        </div>

        <p className="text-[10px] text-bone-muted/30 text-center mt-4 font-body">{t('footer.trademark')}</p>
      </div>
    </footer>
  );
}
