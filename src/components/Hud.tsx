import type { CSSProperties } from 'react';
import { ArrowUpRight, Github, Mail, Phone, RotateCcw, Sparkles } from 'lucide-react';
import { CONTACT, PROJECTS, SKILLS, STAGES } from '../data/content';

interface HudProps {
  activeStage: number;
  onJump: (stage: number) => void;
  onRestart: () => void;
  reducedMotion: boolean;
}

const initialPanel: CSSProperties = { opacity: 0, visibility: 'hidden', pointerEvents: 'none' };
const introPanel: CSSProperties = { opacity: 1, visibility: 'visible', pointerEvents: 'auto' };

export function Hud({ activeStage, onJump, onRestart, reducedMotion }: HudProps) {

  return (
    <>
      {/* Preview bar */}
      <div className="preview-bar fixed left-1/2 top-4 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-[#080B18]/75 px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-[#F4F4FF]/80 backdrop-blur-xl">
        <span className="flex items-center gap-2 text-[#c8b6ff]"><i className="h-1.5 w-1.5 rounded-full bg-[#9B5CFF] shadow-[0_0_10px_#9B5CFF]" /> 3D WORKSPACE PREVIEW</span>
        <span className="hidden text-[#F4F4FF]/35 sm:inline">·</span>
        <span className="hidden text-[#F4F4FF]/50 sm:inline">R3F · SCROLL TO EXPLORE</span>
        <a href="https://samrrakhalid25.github.io/My-Portfolio/" target="_blank" rel="noopener noreferrer" className="text-[#00C8FF] transition-colors hover:text-[#F4F4FF]">← Live portfolio</a>
      </div>

      {/* Scroll progress line */}
      <div className="fixed left-0 top-0 z-50 h-[2px] w-full bg-white/5">
        <div id="progressBar" className="h-full bg-gradient-to-r from-[#9B5CFF] to-[#00C8FF] shadow-[0_0_12px_#9B5CFF]" style={{ width: '0%' }} />
      </div>

      {/* HUD panels */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-y-auto overflow-x-hidden">
        {/* 01 · INTRO */}
        <section className="panel panel-intro" style={introPanel} aria-hidden={activeStage !== 0}>
          <p className="hud-eyebrow"><span className="dot" /> INITIALIZING DEVELOPER WORLD</p>
          <h1>I&apos;m <span className="gradient">Samra Khalid</span></h1>
          <p className="hud-role">Computer Science student &amp; <span className="glow-underline">creative builder</span></p>
          <p className="hud-desc">Passionate about building responsive websites and modern web applications.</p>
          <div className="intro-command font-mono text-xs">
            <span className="prompt">samra@dev-world:~$</span> <span className={reducedMotion ? '' : 'typing'}>scroll --enter</span><span className="caret" />
          </div>
          <p className="enter-tagline">SCROLL TO ENTER MY DEVELOPER WORLD</p>
        </section>

        {/* 02 · ENTER WORKSPACE */}
        <section className="panel panel-transition" style={initialPanel} aria-hidden={activeStage !== 1}>
          <p className="hud-eyebrow"><span className="dot" /> CAMERA TRANSITION · DEPTH 01</p>
          <h2>Entering the studio<span className="caret" /></h2>
          <p className="telemetry-line">LIGHTS <span>ONLINE</span> &nbsp;·&nbsp; MONITORS <span>ACTIVE</span> &nbsp;·&nbsp; CITY <span>22:47</span></p>
        </section>

        {/* 02B · ABOUT HOLO INTERFACE */}
        <section className="panel panel-about" style={initialPanel} aria-hidden={activeStage !== 2}>
          <div className="holo-card holo-about">
            <div className="holo-head"><span>01 / ABOUT ME</span><span className="holo-file">about-samra.js</span></div>
            <p className="holo-kicker">Code with <span className="gradient">curiosity</span>, design with purpose.</p>
            <p className="holo-text">
              I am a Computer Science student interested in Web Development and Software Engineering.
              I enjoy creating responsive websites, building projects, and continuously improving my development skills.
            </p>
            <div className="holo-stats">
              <div><strong>16</strong><span>TECHNOLOGIES</span></div>
              <div><strong>03</strong><span>FEATURED PROJECTS</span></div>
              <div><strong>∞</strong><span>CURIOSITY TO LEARN</span></div>
            </div>
            <div className="holo-code">
              <span className="c-key">const</span> samra = {'{'} role: <span className="c-str">&quot;Aspiring Web Developer&quot;</span>, mindset: <span className="c-str">&quot;Learn · Build · Repeat&quot;</span> {'}'};
            </div>
          </div>
        </section>

        {/* 03 · SKILLS */}
        <section className="panel panel-skills" style={initialPanel} aria-hidden={activeStage !== 3}>
          <div className="skills-head">
            <p className="hud-eyebrow"><span className="dot" /> 02 / TOOLKIT · MONITOR UPLINK</p>
            <h2>Skills &amp; <span className="gradient">Technologies</span></h2>
          </div>
          <div className="skill-orbit">
            {SKILLS.map((s, i) => (
              <div className="skill-chip" key={s.name} style={{ transitionDelay: `${i * 25}ms` }}>
                <i className={s.icon} aria-hidden="true" />
                <span>{s.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 04 · PROJECTS */}
        <section className="panel panel-projects" style={initialPanel} aria-hidden={activeStage !== 4}>
          <div className="projects-head">
            <p className="hud-eyebrow"><span className="dot" /> 03 / SELECTED WORK · SCREEN PROJECTION</p>
            <h2>Things I&apos;ve <span className="gradient">built</span></h2>
          </div>
          <div className="project-panels">
            {PROJECTS.map((p, i) => (
              <article className="holo-card project-holo" key={p.title}>
                <div className="holo-head"><span>{p.index} / {p.category}</span><span className="holo-file">{p.file}</span></div>
                <h3>{p.title}</h3>
                <div className={`holo-preview preview-${i}`} aria-hidden="true"><i /><i /><i /></div>
                <p>{p.description}</p>
                <div className="holo-tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                {p.links.length > 0 ? (
                  <div className="holo-links">
                    {p.links.map((l) => (
                      <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
                        {l.label} <ArrowUpRight size={12} />
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="wip-badge"><i /> Currently Working On</span>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* 05 · CONTACT TERMINAL */}
        <section className="panel panel-contact" style={initialPanel} aria-hidden={activeStage !== 5}>
          <p className="ending-kicker"><span className="dot" /> END OF THE JOURNEY · CONNECTION ESTABLISHED</p>
          <div className="terminal">
            <div className="terminal-bar">
              <span /><span /><span />
              <b>samra@dev-studio:~/contact</b>
              <em className="status-online"><i /> ONLINE</em>
            </div>
            <div className="terminal-body">
              <p className="terminal-boot"><span className="prompt">samra@dev-studio:~$</span> <span className={reducedMotion ? '' : 'typing'}>cat hello.txt</span></p>
              <h2>Let&apos;s build something <span className="gradient">amazing</span> together.</h2>
              <p className="terminal-sub">Have a project in mind, a question, or just want to say hi? I&apos;d love to connect.</p>
              <div className="terminal-links">
                <a href={`mailto:${CONTACT.email}`}><small><Mail size={11} /> EMAIL</small><strong>{CONTACT.email}</strong><span>↗</span></a>
                <a href={CONTACT.github} target="_blank" rel="noopener noreferrer"><small><Github size={11} /> GITHUB</small><strong>{CONTACT.githubLabel}</strong><span>↗</span></a>
                <a href={`tel:+923162583914`}><small><Phone size={11} /> PHONE</small><strong>{CONTACT.phone}</strong><span>↗</span></a>
              </div>
              <p className="terminal-boot terminal-status">&gt; handshake: <b>established</b> &nbsp;·&nbsp; status: <b>open to collaborations</b></p>
              <p className="terminal-prompt"><span className="prompt">samra@dev-studio:~$</span> <span className="caret" /></p>
            </div>
          </div>
          <div className="ending-actions">
            <button type="button" className="restart-btn" onClick={onRestart}>
              <RotateCcw size={12} /> Replay the journey
            </button>
            <p className="terminal-footer">© 2026 Samra Khalid. All Rights Reserved.</p>
          </div>
        </section>
      </div>

      {/* Depth meter */}
      <div className="depth-meter pointer-events-none fixed right-7 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 font-mono md:flex" aria-hidden="true">
        <span className="text-[9px] tracking-[0.18em] text-[#F4F4FF]/45">DEPTH</span>
        <span id="depthValue" className="text-[13px] font-bold text-[#00C8FF]">00%</span>
        <div className="h-[120px] w-[3px] overflow-hidden rounded-full bg-white/10">
          <div id="depthFill" className="w-full bg-gradient-to-b from-[#9B5CFF] to-[#00C8FF]" style={{ height: '0%' }} />
        </div>
        <span id="depthZone" className="max-w-[120px] text-right text-[8px] tracking-[0.14em] text-[#F4F4FF]/45">{STAGES[0].zone}</span>
      </div>

      {/* Stage navigator */}
      <nav className="stage-nav fixed left-5 top-1/2 z-40 flex -translate-y-1/2 flex-col gap-1.5" aria-label="Jump to stage">
        {STAGES.map((s, i) => (
          <button
            key={s.key}
            type="button"
            onClick={() => onJump(i)}
            className={`group flex items-center gap-2.5 py-1.5 font-mono text-[9px] tracking-[0.16em] transition-colors ${i === activeStage ? 'text-[#F4F4FF]' : 'text-[#F4F4FF]/35 hover:text-[#c8b6ff]'}`}
            aria-label={s.label}
            aria-current={i === activeStage ? 'step' : undefined}
          >
            <i className={`block rounded-full transition-all ${i === activeStage ? 'h-2 w-2 bg-[#9B5CFF] shadow-[0_0_12px_#9B5CFF]' : 'h-1.5 w-1.5 bg-white/30 group-hover:bg-[#00C8FF]'}`} />
            <span>{s.label}</span>
          </button>
        ))}
      </nav>

      {/* Scroll hint */}
      <div id="scrollHint" className="scroll-hint pointer-events-none fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[9px] tracking-[0.2em] text-[#F4F4FF]/60" aria-hidden="true">
        <span>SCROLL TO ENTER</span>
        <span className="mouse"><i /></span>
      </div>

      <Sparkles className="pointer-events-none fixed bottom-6 right-6 z-30 hidden text-[#9B5CFF]/40 lg:block" size={14} aria-hidden="true" />
    </>
  );
}
