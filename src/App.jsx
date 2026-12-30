import { useCallback, useEffect, useRef, useState } from 'react';
import { BrandLoader } from './components/BrandLoader';
import { CllLogoMark } from './components/BrandMarks';
import { QuickReturnHeader } from './components/QuickReturnHeader';
import { Reveal } from './components/Reveal';
import { SwissButton } from './components/SwissButton';

const HERO_VIDEO = 'https://framerusercontent.com/assets/TUYdJNb4F5FkPOy0XD1vWVIZY.mp4';
const HERO_POSTER = 'https://framerusercontent.com/images/YTKizlePGdhI9QXZQ2TWE7cXgtg.png';
const APPROACH_IMAGE = '/studio-native-android.jpg';
const PROCESS_IMAGE = '/studio-ship-what-matters.jpg';
const CONTACT_IMAGE = 'https://framerusercontent.com/images/Ztsh1waF6cXu6Nljn0tIedrS4YY.png';
const STREAMPLAYER_LOGO = 'https://streamplayerapp.netlify.app/Streamlogo.svg';
const WEB3FORMS_ACCESS_KEY = 'c0a8221e-2af8-4aa2-b548-20f87a75fe7e';

const THEMES = ['cyber', 'dark', 'swiss'];

const STACK_ITEMS = [
  'Kotlin',
  'C++ NDK',
  'AndroidX Media3',
  'FFmpeg (libffmpeg.so)',
  'HLS / M3U',
  'ASS / SSA',
];

const APPROACH_PILLARS = [
  {
    index: '01',
    title: 'Native Performance',
    body: 'We bypass bloated cross-platform wrappers in favor of Kotlin, Jetpack components, and C/C++ NDK libraries. Direct hardware acceleration ensures cold starts in milliseconds and smooth 60fps UI responsiveness even on mid-range hardware.',
    meta: 'Kotlin · C++ NDK · AndroidX Media3',
    theme: 'light',
  },
  {
    index: '02',
    title: 'Privacy-First by Default',
    body: 'Our software operates strictly on a local-first data model. No mandatory account sign-ups, no third-party ad networks, and zero behavioral analytics SDKs. User media libraries, playback preferences, and playlists never leave the device.',
    meta: 'Zero Telemetry · Local Storage Only',
    theme: 'primary',
  },
  {
    index: '03',
    title: 'Clean Product Design',
    body: 'Inspired by industrial precision and tactile interfaces, every screen is designed for ergonomic clarity. OLED-friendly dark themes, intuitive gesture controls, and structured visual hierarchy keep the focus on your content.',
    meta: 'OLED Dark UI · Tactile Ergonomics',
    theme: 'secondary',
  },
];

const STREAMPLAYER_TABS = {
  ffmpeg: {
    label: 'Media3 + FFmpeg',
    badge: 'NATIVE C++ NDK + MEDIA3',
    title: 'Hybrid Hardware & Software Decoding',
    description:
      'Combines AndroidX Media3 (ExoPlayer) hardware acceleration with custom-compiled native FFmpeg libraries (libffmpeg.so) to decode proprietary surround audio formats out of the box.',
    specs: [
      { label: 'Audio Decoders', value: 'EAC3 5.1, AC3, DTS, DTS-HD, TrueHD, FLAC, Opus' },
      { label: 'Video Codecs', value: '4K HDR10 HEVC (H.265), AV1, AVC (H.264), VP9' },
      { label: 'Subtitles', value: 'Styled Anime ASS/SSA, SRT, WebVTT, Embedded MKV' },
    ],
  },
  iptv: {
    label: 'Live TV (IPTV)',
    badge: 'LIVE TV & M3U PARSER',
    title: 'Zero-Lag Live IPTV Streaming Engine',
    description:
      'Built-in M3U playlist parser with instant category filtering and adaptive HLS (.m3u8) playback for live news, global sports, and free-to-air channels.',
    specs: [
      { label: 'Playlist Engine', value: 'Fast native M3U / M3U8 parser with group categorization' },
      { label: 'Stream Protocols', value: 'HTTP/HTTPS Live Streaming (HLS), MPEG-TS, DASH' },
      { label: 'Channel Switching', value: 'Instant buffer pre-warm & Picture-in-Picture (PiP)' },
    ],
  },
  gestures: {
    label: 'MX Gestures',
    badge: 'TACTILE PLAYBACK CONTROLS',
    title: 'MX-Style Touch Gestures & Intents',
    description:
      'Engineered for effortless one-handed mobile playback with responsive touch zones and system-wide Android intent integration.',
    specs: [
      { label: 'Vertical Swipes', value: 'Left-side screen brightness & Right-side 200% volume boost' },
      { label: 'Seek & Zoom', value: 'Double-tap ±10s seek & pinch-to-zoom aspect scaling' },
      { label: 'External Intents', value: 'Direct playback from File Managers & Telegram shares' },
    ],
  },
};

const ARCHITECTURE_STEPS = [
  {
    index: '01',
    timing: 'LAYER 01',
    title: 'Hybrid Decode Core',
    description:
      'AndroidX Media3 hardware paths paired seamlessly with native libffmpeg.so software fallbacks for EAC3, AC3, DTS, DTS-HD, and TrueHD.',
    outputs: 'HEVC · AV1 · FLAC · OPUS',
  },
  {
    index: '02',
    timing: 'LAYER 02',
    title: 'Adaptive Stream Parser',
    description:
      'Fast M3U / M3U8 categorization engine built for adaptive HLS, MPEG-TS, and DASH playback with buffer pre-warm and PiP support.',
    outputs: 'HLS · MPEG-TS · DASH · M3U',
  },
  {
    index: '03',
    timing: 'LAYER 03',
    title: 'Gesture & Intent Surface',
    description:
      'MX-style vertical swipe controls, double-tap ±10s seek, pinch-to-zoom scaling, and direct launch from File Managers or Telegram shares.',
    outputs: '200% VOLUME · ASS/SSA · PIP',
  },
  {
    index: '04',
    timing: 'LAYER 04',
    title: 'Local-First Sandbox',
    description:
      'All playback history, subtitle styling, and playlist pointers remain strictly inside device storage with zero telemetry or ad SDKs.',
    outputs: 'NO ACCOUNTS · ZERO TRACKING',
  },
];

const PRIVACY_SECTIONS = [
  {
    id: 'overview',
    title: '1. Overview',
    content: (
      <p>
        craftladlabs (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) develops and publishes{' '}
        <strong className="font-semibold text-ink">StreamPlayer</strong> (
        <code className="font-mono text-[13px] bg-surfaceAlt border border-line px-1.5 py-0.5 text-ink">
          com.craftladlabs.streamplayer
        </code>
        ) as a free, lightweight media player application. We respect user privacy and engineer our applications to
        operate without collecting personal user data.
      </p>
    ),
  },
  {
    id: 'no-pii',
    title: '2. No Personal Data Collection',
    content: (
      <p>
        <strong className="font-semibold text-ink">
          craftladlabs does not collect, store, sell, or transmit any personally identifiable information (PII).
        </strong>{' '}
        StreamPlayer requires no user account, registration, email address, or phone number, and contains zero
        third-party advertising networks or behavioral tracking SDKs.
      </p>
    ),
  },
  {
    id: 'permissions',
    title: '3. Android Permissions & On-Device Usage',
    content: (
      <ul className="space-y-3 list-disc pl-5">
        <li>
          <strong className="font-semibold text-ink">
            Media &amp; Storage Access (
            <code className="font-mono text-[12px] bg-surfaceAlt px-1 py-0.5">READ_MEDIA_VIDEO</code>,{' '}
            <code className="font-mono text-[12px] bg-surfaceAlt px-1 py-0.5">READ_EXTERNAL_STORAGE</code>):
          </strong>{' '}
          Used strictly on-device to scan, index, and play video and audio files stored locally on your Android device.
          Your local media files are never uploaded externally.
        </li>
        <li>
          <strong className="font-semibold text-ink">
            Internet &amp; Network State (
            <code className="font-mono text-[12px] bg-surfaceAlt px-1 py-0.5">INTERNET</code>,{' '}
            <code className="font-mono text-[12px] bg-surfaceAlt px-1 py-0.5">ACCESS_NETWORK_STATE</code>):
          </strong>{' '}
          Used exclusively to play user-provided network stream URLs, IPTV playlists (M3U), and fetch public media
          artwork/metadata from open HTTPS metadata catalogs.
        </li>
        <li>
          <strong className="font-semibold text-ink">Wake Lock &amp; Picture-in-Picture / Audio Focus:</strong> Used to
          keep the screen awake during active playback and support floating-window or background audio playback.
        </li>
      </ul>
    ),
  },
  {
    id: 'storage',
    title: '4. External Streams & Local Data Storage',
    content: (
      <div className="space-y-3">
        <p>
          StreamPlayer acts as a standalone client player. Any IPTV playlists, direct video URLs, or third-party add-on
          endpoints you open connect directly from your device to those external servers. craftladlabs does not host,
          control, or log the streams you access.
        </p>
        <p>
          All playback settings, subtitle preferences, and saved stream URLs are stored locally on your Android device
          and are permanently removed if you clear app data or uninstall the application. StreamPlayer does not
          knowingly collect data from children under 13.
        </p>
      </div>
    ),
  },
];

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const temp = document.createElement('textarea');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
  }
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem('cll-theme');
      return THEMES.includes(saved) ? saved : 'cyber';
    } catch {
      return 'cyber';
    }
  });

  const [activeStreamTab, setActiveStreamTab] = useState('ffmpeg');
  const [openPrivacy, setOpenPrivacy] = useState(() => new Set(['overview', 'no-pii', 'permissions', 'storage']));
  const [copiedPolicy, setCopiedPolicy] = useState(false);
  const [heroProgress, setHeroProgress] = useState(0);

  // Fullscreen Cyber Lime (#B8FF2C) + Electric Cobalt (#1E40FF) CLL Loader state
  const [loaderPhase, setLoaderPhase] = useState('enter');
  const [loaderRunId, setLoaderRunId] = useState(0);
  const timersRef = useRef([]);

  // Web3Forms contact submission state
  const [brief, setBrief] = useState({
    name: '',
    email: '',
    topic: 'StreamPlayer Support',
    message: '',
    botcheck: false,
  });
  const [formStatus, setFormStatus] = useState('idle'); // idle | submitting | success | error
  const [formFeedback, setFormFeedback] = useState('');

  const currentTab = STREAMPLAYER_TABS[activeStreamTab];

  // Apply theme to root element and body
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('cll-theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  const clearLoaderTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  const triggerLoader = useCallback(
    (onMidpoint) => {
      clearLoaderTimers();
      setLoaderRunId((id) => id + 1);
      setLoaderPhase('enter');

      const mid = window.setTimeout(() => {
        if (onMidpoint) onMidpoint();
      }, 280);

      const exit = window.setTimeout(() => {
        setLoaderPhase('exit');
      }, 540);

      const done = window.setTimeout(() => {
        setLoaderPhase('idle');
      }, 1100);

      timersRef.current = [mid, exit, done];
    },
    [clearLoaderTimers]
  );

  const handleCycleTheme = useCallback(() => {
    const next = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
    triggerLoader(() => setTheme(next));
  }, [theme, triggerLoader]);

  // Initial startup splash: Cyber Lime background + blue CLL logo
  useEffect(() => {
    const exit = window.setTimeout(() => {
      setLoaderPhase('exit');
    }, 950);

    const done = window.setTimeout(() => {
      setLoaderPhase('idle');
    }, 1520);

    timersRef.current = [exit, done];
    return clearLoaderTimers;
  }, [clearLoaderTimers]);

  useEffect(() => {
    const handleScroll = () => {
      const vh = window.innerHeight || 800;
      const p = Math.min(1, Math.max(0, window.scrollY / vh));
      setHeroProgress(p);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const togglePrivacyItem = (id) => {
    setOpenPrivacy((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleCopyPolicyUrl = async () => {
    const url = `${window.location.origin}${window.location.pathname}#privacy`;
    await copyText(url);
    setCopiedPolicy(true);
    setTimeout(() => setCopiedPolicy(false), 2200);
  };

  const handleSubmitBrief = async (e) => {
    e.preventDefault();
    if (brief.botcheck) return;

    triggerLoader();
    setFormStatus('submitting');
    setFormFeedback('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `craftladlabs — ${brief.topic}`,
          from_name: 'craftladlabs website',
          name: brief.name,
          email: brief.email,
          topic: brief.topic,
          message: brief.message,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setFormStatus('success');
        setFormFeedback('Message sent successfully. We will get back to you soon.');
        setBrief({
          name: '',
          email: '',
          topic: 'StreamPlayer Support',
          message: '',
          botcheck: false,
        });
      } else {
        setFormStatus('error');
        setFormFeedback(data.message || 'Could not send message. Please try again.');
      }
    } catch {
      setFormStatus('error');
      setFormFeedback('Network error while sending. Please try again.');
    }
  };

  return (
    <div id="top" className="min-h-screen bg-paper text-ink overflow-x-clip">
      <BrandLoader phase={loaderPhase} runId={loaderRunId} />
      <QuickReturnHeader
        onTransition={triggerLoader}
        theme={theme}
        onCycleTheme={handleCycleTheme}
      />

      {/* ==================== 1. FULL-BLEED HERO (No logo, no title badge, no watermark) ==================== */}
      <section className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-inkPure">
        <video
          src={HERO_VIDEO}
          poster={HERO_POSTER}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-150 ease-out"
          style={{ transform: `scale(${1 + heroProgress * 0.08})` }}
        />

        {/* Editorial dark scrim so copy & CTAs stay crisp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 13, 17, 0.58) 0%, rgba(11, 13, 17, 0.36) 45%, rgba(11, 13, 17, 0.84) 100%)',
          }}
        />

        {/* Foreground Hero Copy & Dual Sharp Buttons */}
        <div className="relative z-10 h-full w-full px-6 md:px-10 lg:px-14 pt-24 pb-16 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-label uppercase text-white/90">
              <span className="w-2.5 h-2.5 bg-cyberLime inline-block" />
              <span>Independent Software Studio · Thiruvananthapuram, India</span>
            </div>
            <div className="hidden sm:block font-mono text-[11px] tracking-[0.06em] uppercase text-[#B8FF2C]">
              Est. Kerala, IN · Status: Active
            </div>
          </div>

          <div
            className="max-w-[1160px]"
            style={{
              transform: `translateY(${heroProgress * -28}px)`,
              opacity: Math.max(0.25, 1 - heroProgress * 0.65),
            }}
          >
            <h1 className="font-heading text-[clamp(2.5rem,6.5vw,5.8rem)] font-bold leading-[0.98] tracking-display text-white max-w-[16ch]">
              Engineering mobile &amp; media software built to last.
            </h1>

            <p className="mt-6 text-[16px] md:text-[20px] font-normal leading-[1.48] text-white/85 max-w-[56ch]">
              An independent product and systems engineering studio founded by{' '}
              <a
                href="https://sidharthmn.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#B8FF2C] underline-offset-4 hover:text-[#B8FF2C] text-white transition-colors"
              >
                Sidharth M N
              </a>
              . Native C++ multimedia engines, modern Android architecture, and zero-bloat design.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <SwissButton
                href="#flagship"
                variant="primary"
                hoverLabel="StreamPlayer v3.0.1"
                onTransition={triggerLoader}
              >
                Explore StreamPlayer
              </SwissButton>
              <SwissButton
                href="https://github.com/craftladlabs"
                external
                variant="secondary"
                hoverLabel="Open GitHub"
                onTransition={triggerLoader}
              >
                GitHub Organization
              </SwissButton>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. SOLID FULL-BLEED WRAPPER (Covers hero completely) ==================== */}
      <main className="relative z-10 w-full bg-paper">
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 flex flex-col gap-8">
          {/* ---- TRUST / TOOL STACK BAR ---- */}
          <section className="bg-surface border border-line px-6 md:px-8 py-7">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <p className="font-mono text-[11px] font-medium leading-[1.2] tracking-label uppercase text-inkMeta shrink-0">
                Built with native Android &amp; systems tooling
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                {STACK_ITEMS.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[13px] font-medium tracking-[-0.01em] text-ink flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-electricCobalt inline-block" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* ---- APPROACH — BALANCED 3-CARD GRID (01, 02, 03 all always visible) ---- */}
          <section
            id="approach"
            className="bg-surface border border-line px-6 md:px-8 py-20 md:py-28 scroll-mt-16"
          >
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-14 md:mb-16">
                <div className="lg:col-span-3">
                  <p className="font-mono text-[11px] font-medium leading-[1.2] tracking-label uppercase text-electricCobalt">
                    Why CLL
                  </p>
                </div>
                <div className="lg:col-span-9">
                  <h2 className="font-heading text-[clamp(2.1rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-heading text-ink max-w-[19ch]">
                    Software should feel instantaneous before the first frame plays.
                  </h2>
                </div>
              </div>
            </Reveal>

            {/* Balanced 3-Column Grid: 01, 02, 03 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {APPROACH_PILLARS.map((pillar, idx) => (
                <article
                  key={pillar.index}
                  className={`pillar-card-${idx + 1} p-6 md:p-7 min-h-[300px] flex flex-col justify-between transition-transform duration-300 ease-swiss hover:-translate-y-1`}
                >
                  <div className="flex items-start justify-between gap-4 mb-10">
                    <span className="font-heading text-[56px] md:text-[72px] font-bold leading-none tracking-index uppercase">
                      {pillar.index}
                    </span>
                    <span className="text-[18px] leading-none pt-2 opacity-80" aria-hidden="true">
                      ↗
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading text-[24px] md:text-[26px] font-bold leading-[1.12] tracking-[-0.025em] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="pillar-body text-[15px] leading-[1.55] mb-5">
                      {pillar.body}
                    </p>
                    <div className="pillar-meta pt-4 font-mono text-[11px] uppercase tracking-[0.06em]">
                      {pillar.meta}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Uploaded Image 1 + Transparent CLL Brand Tile */}
            <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <Reveal variant="curtain" className="lg:col-span-7 overflow-hidden bg-surfaceAlt border border-line">
                <img
                  src={APPROACH_IMAGE}
                  alt="Native Android. Zero Bloat. — craftladlabs engineering setup"
                  loading="lazy"
                  className="w-full h-full aspect-[16/9] object-cover block"
                />
              </Reveal>
              <Reveal delay={100} className="lg:col-span-5 bg-surfaceAlt border border-line p-6 md:p-8 flex flex-col justify-between gap-8">
                <div className="flex flex-col items-start gap-4">
                  <CllLogoMark className="w-[210px] sm:w-[240px] h-auto" />
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-brand text-[20px] text-ink">craftladlabs</span>
                    <span className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-inkMeta">
                      · est. kerala, in
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-5 border-t border-line">
                  <div>
                    <div className="font-heading text-[15px] font-bold text-ink">Native</div>
                    <div className="font-mono text-[11px] text-inkMeta mt-1">C++ &amp; Kotlin</div>
                  </div>
                  <div>
                    <div className="font-heading text-[15px] font-bold text-ink">Private</div>
                    <div className="font-mono text-[11px] text-inkMeta mt-1">On-Device</div>
                  </div>
                  <div>
                    <div className="font-heading text-[15px] font-bold text-ink">Open</div>
                    <div className="font-mono text-[11px] text-inkMeta mt-1">Direct APK</div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ---- FLAGSHIP EXHIBITION — STREAMPLAYER ---- */}
          <section
            id="flagship"
            className="bg-inkPure text-white px-6 md:px-8 py-20 md:py-28 scroll-mt-16"
          >
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div>
                  <p className="font-mono text-[11px] font-medium leading-[1.2] tracking-label uppercase text-[#B8FF2C] mb-4">
                    01 // Flagship Release
                  </p>
                  <h2 className="font-heading text-[clamp(2.2rem,4.8vw,4.2rem)] font-bold leading-[1.02] tracking-heading max-w-[16ch]">
                    Designed for playback. Built without bloat.
                  </h2>
                  <p className="mt-5 text-[16px] md:text-[18px] leading-[1.52] text-white/75 max-w-[58ch]">
                    StreamPlayer unifies local 4K HDR playback, Live TV (IPTV M3U) streaming, and on-demand HLS streams
                    into one fast, ad-free Android client.
                  </p>
                </div>

                <div className="border border-white/25 px-4 py-3 font-mono text-[12px] text-white/85 shrink-0">
                  <span className="text-white/50 uppercase mr-2">Package</span>
                  <span className="text-[#FF2A85]">com.craftladlabs.streamplayer</span>
                </div>
              </div>
            </Reveal>

            <div className="border-t border-white/30 mb-12" />

            {/* 2-Column Exhibition Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Exhibition Plate: Official StreamPlayer SVG Logo */}
              <Reveal className="lg:col-span-6 flex">
                <article className="bg-surface text-ink flex flex-col w-full border border-line">
                  <div
                    className="relative overflow-hidden px-8 py-12 min-h-[240px] flex flex-col items-center justify-center gap-5 border-b border-line"
                    style={{ backgroundColor: 'var(--color-plate-bg)' }}
                  >
                    <img
                      src={STREAMPLAYER_LOGO}
                      alt="StreamPlayer"
                      className="w-36 h-36 sm:w-40 sm:h-40 object-contain select-none"
                    />
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B8FF2C]">
                      v3.0.1 · API 26+
                    </span>
                  </div>

                  <div className="p-7 md:p-8 flex-1 flex flex-col justify-between gap-8">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <h3 className="font-heading text-[28px] font-bold leading-[1.1] tracking-[-0.025em] text-ink">
                          StreamPlayer
                        </h3>
                        <span className="font-mono text-[11px] font-medium tracking-label uppercase text-hotMagenta">
                          Ultra HD Media Engine
                        </span>
                      </div>
                      <p className="text-[15px] leading-[1.58] text-inkBody mb-6">
                        Our flagship Android media engine built from the ground up with{' '}
                        <strong className="font-semibold text-ink">AndroidX Media3 (ExoPlayer)</strong> and custom-compiled{' '}
                        <strong className="font-semibold text-ink">C++ NDK FFmpeg decoders</strong>. Engineered for
                        instantaneous decoding with zero ads and zero tracking.
                      </p>

                      <div className="pt-4 border-t border-line font-mono text-[11px] uppercase tracking-[0.08em] text-inkMeta">
                        libffmpeg.so · HLS (.m3u8) · MKV · MX Gestures · ASS/SSA
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <SwissButton
                        href="https://streamplayerapp.netlify.app/"
                        external
                        variant="primary"
                        hoverLabel="Visit Site ↗"
                        onTransition={triggerLoader}
                      >
                        Official Site
                      </SwissButton>
                      <SwissButton
                        href="#privacy"
                        variant="secondary"
                        hoverLabel="Read Policy"
                        onTransition={triggerLoader}
                      >
                        App Privacy Policy
                      </SwissButton>
                    </div>
                  </div>
                </article>
              </Reveal>

              {/* Right Exhibition Plate: Interactive Engine Inspector */}
              <Reveal delay={90} className="lg:col-span-6 flex">
                <article className="bg-surface text-ink p-7 md:p-8 w-full flex flex-col justify-between border border-line">
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-5 border-b border-line">
                      <span className="font-mono text-[11px] font-medium tracking-label uppercase text-inkMeta">
                        Interactive Engine Inspector
                      </span>
                      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-electricCobalt flex items-center gap-2">
                        <span className="w-2 h-2 bg-cyberLime border border-electricCobalt inline-block" />
                        v3.0.1 Live
                      </span>
                    </div>

                    {/* Sharp Tab Bar */}
                    <div className="grid grid-cols-3 border-b border-line">
                      {Object.entries(STREAMPLAYER_TABS).map(([key, tab]) => {
                        const active = activeStreamTab === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => {
                              if (activeStreamTab !== key) {
                                setActiveStreamTab(key);
                              }
                            }}
                            className={`py-4 px-2 font-mono text-[11px] font-medium uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                              active
                                ? 'bg-electricCobalt text-white'
                                : 'bg-surface text-inkBody hover:bg-cyberLime hover:text-onPrimary'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Active Spec View */}
                    <div key={activeStreamTab} className="stream-tab-content pt-7">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-hotMagenta mb-2.5">
                        {currentTab.badge}
                      </p>
                      <h3 className="font-heading text-[26px] md:text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-ink mb-3">
                        {currentTab.title}
                      </h3>
                      <p className="text-[15px] leading-[1.58] text-inkBody mb-7">
                        {currentTab.description}
                      </p>
                    </div>
                  </div>

                  {/* Spec Rows */}
                  <div key={activeStreamTab} className="stream-tab-content border-t border-line divide-y divide-line">
                    {currentTab.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5"
                      >
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-inkMeta shrink-0">
                          {spec.label}
                        </span>
                        <span className="text-[14px] font-medium text-ink sm:text-right">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            </div>
          </section>

          {/* ---- ARCHITECTURE SEQUENCE ---- */}
          <section
            id="architecture"
            className="bg-surface border border-line px-6 md:px-8 py-20 md:py-28 scroll-mt-16"
          >
            <Reveal>
              <div className="max-w-[780px] mb-12 md:mb-16">
                <p className="font-mono text-[11px] font-medium leading-[1.2] tracking-label uppercase text-electricCobalt mb-4">
                  Studio Architecture
                </p>
                <h2 className="font-heading text-[clamp(2.1rem,4.4vw,3.9rem)] font-bold leading-[1.03] tracking-heading text-ink">
                  Fast enough to feel native. Minimal enough to stay private.
                </h2>
                <p className="mt-5 text-[16px] md:text-[18px] leading-[1.52] text-inkBody">
                  A four-layer engineering model designed around predictable performance, zero external trackers, and
                  dependable Android playback.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Uploaded Image 2 */}
              <Reveal variant="curtain" className="overflow-hidden bg-surfaceAlt border border-line">
                <img
                  src={PROCESS_IMAGE}
                  alt="Ship What Matters — Kotlin, C++ NDK, Media3 bench"
                  loading="lazy"
                  className="w-full h-full min-h-[260px] object-cover block"
                />
              </Reveal>

              {ARCHITECTURE_STEPS.map((step, idx) => (
                <Reveal key={step.index} delay={idx * 70}>
                  <article className="h-full border border-line bg-surfaceAlt p-6 md:p-7 flex flex-col justify-between gap-8 transition-colors duration-300 hover:border-electricCobalt">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-6">
                        <span className="font-heading text-[52px] md:text-[64px] font-bold leading-none tracking-index text-electricCobalt">
                          {step.index}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-inkMeta pt-2">
                          {step.timing}
                        </span>
                      </div>
                      <h3 className="font-heading text-[22px] font-bold leading-[1.18] tracking-[-0.02em] text-ink mb-2.5">
                        {step.title}
                      </h3>
                      <p className="text-[14px] md:text-[15px] leading-[1.55] text-inkBody">
                        {step.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-line font-mono text-[11px] uppercase tracking-[0.06em] text-inkMeta">
                      {step.outputs}
                    </div>
                  </article>
                </Reveal>
              ))}

              <Reveal delay={280}>
                <article className="accent-tile h-full p-6 md:p-7 flex flex-col justify-between gap-8">
                  <div>
                    <span className="accent-tile-label font-mono text-[11px] font-medium tracking-label uppercase">
                      Distribution
                    </span>
                    <h3 className="font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.025em] mt-4">
                      Android 8.0+ (API 26+)
                    </h3>
                    <p className="text-[14px] md:text-[15px] leading-[1.55] opacity-85 mt-3">
                      Direct release builds and open organization updates maintained from Thiruvananthapuram, Kerala.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <SwissButton
                      href="#contact"
                      variant="dark"
                      hoverLabel="Get in Touch"
                      onTransition={triggerLoader}
                    >
                      Contact
                    </SwissButton>
                  </div>
                </article>
              </Reveal>
            </div>
          </section>

          {/* ---- PRIVACY POLICY ACCORDION ---- */}
          <section
            id="privacy"
            className="text-white px-6 md:px-8 py-20 md:py-28 scroll-mt-16 border border-line"
            style={{ backgroundColor: 'var(--color-privacy-bg)' }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <Reveal className="lg:col-span-4 flex flex-col justify-between gap-10">
                <div>
                  <p className="font-mono text-[11px] font-medium leading-[1.2] tracking-label uppercase text-[#B8FF2C] mb-4">
                    Store Compliance &amp; Governance
                  </p>
                  <h2 className="font-heading text-[clamp(2.2rem,4vw,3.6rem)] font-bold leading-[1.02] tracking-heading text-white">
                    Privacy Policy
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.55] text-white/75">
                    craftladlabs · StreamPlayer (
                    <code className="font-mono text-[12px] text-[#B8FF2C]">com.craftladlabs.streamplayer</code>)
                  </p>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-white/55">
                    Effective: November 18, 2026
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <SwissButton
                      onClick={handleCopyPolicyUrl}
                      variant="primary"
                      hoverLabel={copiedPolicy ? 'Copied!' : 'Copy #privacy'}
                      onTransition={triggerLoader}
                    >
                      {copiedPolicy ? 'Copied #privacy URL' : 'Copy Store Privacy URL'}
                    </SwissButton>
                  </div>
                </div>

                <div
                  className="hidden lg:block select-none font-heading text-[180px] xl:text-[230px] font-bold leading-[0.8] tracking-[-0.06em] text-electricCobalt opacity-60 pt-8"
                  aria-hidden="true"
                >
                  04
                </div>
              </Reveal>

              <Reveal delay={80} className="lg:col-span-8">
                <div className="bg-surface text-ink px-5 sm:px-7 py-2 divide-y divide-line">
                  {PRIVACY_SECTIONS.map((item) => {
                    const isOpen = openPrivacy.has(item.id);
                    return (
                      <div key={item.id}>
                        <button
                          type="button"
                          onClick={() => togglePrivacyItem(item.id)}
                          aria-expanded={isOpen}
                          className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                        >
                          <span className="font-heading text-[18px] sm:text-[20px] font-bold leading-[1.25] tracking-[-0.015em] text-ink group-hover:text-electricCobalt transition-colors">
                            {item.title}
                          </span>
                          <span
                            className="font-mono text-[22px] font-medium leading-none text-electricCobalt shrink-0 transition-transform duration-300 ease-swiss"
                            style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                            aria-hidden="true"
                          >
                            +
                          </span>
                        </button>
                        <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                          <div className="accordion-inner">
                            <div className="pb-6 pr-2 sm:pr-8 text-[15px] leading-[1.62] text-inkBody">
                              {item.content}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[13px] text-white/75">
                  <span>
                    Privacy Contact: <strong className="font-medium text-white">Sidharth M N</strong> · craftladlabs ·{' '}
                    <a
                      href="https://sidharthmn.netlify.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#B8FF2C] underline-offset-4 hover:text-[#B8FF2C] transition-colors"
                    >
                      sidharthmn.netlify.app
                    </a>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenPrivacy((prev) =>
                        prev.size === PRIVACY_SECTIONS.length
                          ? new Set()
                          : new Set(PRIVACY_SECTIONS.map((s) => s.id))
                      )
                    }
                    className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B8FF2C] hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    {openPrivacy.size === PRIVACY_SECTIONS.length ? 'Collapse All' : 'Expand All'}
                  </button>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ---- CONTACT & INQUIRY BRIEF ---- */}
          <section
            id="contact"
            className="bg-surface border border-line px-6 md:px-8 py-20 md:py-28 scroll-mt-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 flex flex-col gap-7">
                <Reveal variant="curtain" className="w-full max-w-[380px] overflow-hidden bg-ink">
                  <img
                    src={CONTACT_IMAGE}
                    alt="Minimalist atmospheric studio lighting"
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover block"
                  />
                </Reveal>

                <div>
                  <p className="font-mono text-[11px] font-medium leading-[1.2] tracking-label uppercase text-hotMagenta mb-3">
                    Contact Studio
                  </p>
                  <h2 className="font-heading text-[clamp(2.1rem,4vw,3.4rem)] font-bold leading-[1.02] tracking-heading text-ink max-w-[12ch]">
                    Reach the lab directly.
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.58] text-inkBody max-w-[42ch]">
                    Share bug reports, StreamPlayer codec feedback, or collaboration notes. Based in
                    Thiruvananthapuram, Kerala, India.
                  </p>
                </div>

                <div className="border-t border-line text-[14px]">
                  <a
                    href="https://github.com/craftladlabs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 border-b border-line text-ink hover:text-electricCobalt transition-colors"
                  >
                    <span>GitHub Organization</span>
                    <span className="font-mono text-[12px] text-inkMeta">craftladlabs ↗</span>
                  </a>
                  <a
                    href="https://sidharthmn.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 border-b border-line text-ink hover:text-electricCobalt transition-colors"
                  >
                    <span>Lead Engineer</span>
                    <span className="font-mono text-[12px] text-inkMeta">Sidharth M N ↗</span>
                  </a>
                  <a
                    href="https://linktr.ee/sidxoid"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 border-b border-line text-ink hover:text-electricCobalt transition-colors"
                  >
                    <span>Social &amp; Channels</span>
                    <span className="font-mono text-[12px] text-inkMeta">linktr.ee/sidxoid ↗</span>
                  </a>
                  <a
                    href="mailto:craftladlabs@gmail.com"
                    className="flex items-center justify-between py-3 border-b border-line text-ink hover:text-electricCobalt transition-colors"
                  >
                    <span>Email</span>
                    <span className="font-mono text-[12px] text-inkMeta">craftladlabs@gmail.com ↗</span>
                  </a>
                </div>
              </div>

              <Reveal delay={80} className="lg:col-span-7">
                <form
                  onSubmit={handleSubmitBrief}
                  className="bg-surfaceAlt border border-line p-6 sm:p-8 flex flex-col gap-6"
                >
                  {/* Honeypot spam protection for Web3Forms */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={brief.botcheck}
                    onChange={(e) => setBrief((prev) => ({ ...prev, botcheck: e.target.checked }))}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="flex flex-col gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink">Name *</span>
                      <input
                        type="text"
                        name="name"
                        required
                        value={brief.name}
                        onChange={(e) => setBrief((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Your name"
                        className="w-full h-12 px-4 border border-line bg-surface text-[14px] text-ink placeholder:text-[#8A8E94] focus:outline-none focus:border-electricCobalt transition-colors"
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink">Email *</span>
                      <input
                        type="email"
                        name="email"
                        required
                        value={brief.email}
                        onChange={(e) => setBrief((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="you@example.com"
                        className="w-full h-12 px-4 border border-line bg-surface text-[14px] text-ink placeholder:text-[#8A8E94] focus:outline-none focus:border-electricCobalt transition-colors"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink">Topic</span>
                    <select
                      name="topic"
                      value={brief.topic}
                      onChange={(e) => setBrief((prev) => ({ ...prev, topic: e.target.value }))}
                      className="w-full h-12 px-4 border border-line bg-surface text-[14px] text-ink focus:outline-none focus:border-electricCobalt transition-colors"
                    >
                      <option>StreamPlayer Support</option>
                      <option>Codec / Playback Bug Report</option>
                      <option>Feature Request</option>
                      <option>Collaboration Inquiry</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink">Message *</span>
                    <textarea
                      name="message"
                      required
                      rows={6}
                      value={brief.message}
                      onChange={(e) => setBrief((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder="Device model, Android version, stream format, or what you would like to discuss..."
                      className="w-full p-4 border border-line bg-surface text-[14px] text-ink placeholder:text-[#8A8E94] focus:outline-none focus:border-electricCobalt transition-colors resize-y"
                    />
                  </label>

                  {formFeedback && (
                    <div
                      role="status"
                      className={`px-4 py-3 border font-mono text-[12px] ${
                        formStatus === 'success'
                          ? 'border-electricCobalt text-ink'
                          : 'border-hotMagenta text-hotMagenta'
                      }`}
                    >
                      {formFeedback}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <SwissButton
                      type="submit"
                      variant="primary"
                      disabled={formStatus === 'submitting'}
                      hoverLabel={formStatus === 'submitting' ? 'Sending...' : 'Send Now'}
                    >
                      {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                    </SwissButton>
                    <SwissButton
                      href="https://github.com/craftladlabs"
                      external
                      variant="secondary"
                      hoverLabel="Open GitHub"
                      onTransition={triggerLoader}
                    >
                      Open GitHub
                    </SwissButton>
                  </div>

                  <p className="text-[13px] leading-[1.45] text-inkMeta">
                    Messages are delivered directly via Web3Forms. You can also reach us on GitHub or via{' '}
                    <a
                      href="https://linktr.ee/sidxoid"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-electricCobalt underline underline-offset-4"
                    >
                      linktr.ee/sidxoid
                    </a>
                    .
                  </p>
                </form>
              </Reveal>
            </div>
          </section>

          {/* ---- BOTTOM EDITORIAL CTA & UTILITY FOOTER ---- */}
          <footer className="bg-surface border border-line px-6 md:px-8 pt-20 md:pt-24 pb-8">
            <div className="flex flex-col gap-16 md:gap-20">
              <Reveal>
                <div className="max-w-[900px] flex flex-col items-start gap-7">
                  <p className="font-mono text-[11px] font-medium leading-[1.2] tracking-label uppercase text-electricCobalt">
                    Flagship Release Ready
                  </p>
                  <h2 className="font-heading text-[clamp(2.1rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-heading text-ink">
                    Built to play everything, without getting in the way.
                  </h2>
                  <div className="flex flex-wrap items-center gap-3">
                    <SwissButton
                      href="#flagship"
                      variant="primary"
                      hoverLabel="Our Products"
                      onTransition={triggerLoader}
                    >
                      View Products
                    </SwissButton>
                    <SwissButton
                      href="#privacy"
                      variant="secondary"
                      hoverLabel="View Policy"
                      onTransition={triggerLoader}
                    >
                      Privacy Policy
                    </SwissButton>
                  </div>
                  <a
                    href="mailto:craftladlabs@gmail.com"
                    className="font-mono text-[14px] font-medium text-electricCobalt hover:text-ink underline underline-offset-4 transition-colors"
                  >
                    craftladlabs@gmail.com
                  </a>
                </div>
              </Reveal>

              <div className="pt-7 border-t border-line flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-[13px] text-inkMeta">
                  <CllLogoMark className="h-5 w-auto" />
                  <span>© 2026 craftladlabs · Thiruvananthapuram, Kerala, India</span>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-ink">
                  <span className="font-mono text-[11px] font-normal text-electricCobalt">
                    com.craftladlabs.streamplayer
                  </span>
                  <a href="#privacy" className="hover:text-electricCobalt transition-colors">
                    Privacy
                  </a>
                  <a
                    href="https://github.com/craftladlabs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-electricCobalt transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://sidharthmn.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-electricCobalt transition-colors"
                  >
                    Sidharth M N
                  </a>
                  <a
                    href="https://linktr.ee/sidxoid"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-electricCobalt transition-colors"
                  >
                    Linktree
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
