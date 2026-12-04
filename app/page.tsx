"use client";

import { useEffect, useRef, useState } from "react";

type SoundVideoProps = {
  src: string;
  label: string;
  wrapperClassName: string;
  videoClassName: string;
  caption?: string;
};

type VideoWithWebkitFullscreen = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
};

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      viewBox="0 0 20 20"
      className="arrow-icon"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function SoundVideo({
  src,
  label,
  wrapperClassName,
  videoClassName,
  caption,
}: SoundVideoProps) {
  const [muted, setMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const updateFullscreen = () => {
      setIsFullscreen(document.fullscreenElement === playerRef.current);
    };

    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => {
      document.removeEventListener("fullscreenchange", updateFullscreen);
    };
  }, []);

  const toggleFullscreen = () => {
    const player = playerRef.current;
    if (!player) return;

    setFullscreenError(false);
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => setFullscreenError(true));
      return;
    }

    if (player.requestFullscreen) {
      void player.requestFullscreen().catch(() => setFullscreenError(true));
      return;
    }

    const video = videoRef.current as VideoWithWebkitFullscreen | null;
    if (video?.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
      return;
    }

    setFullscreenError(true);
  };

  return (
    <div ref={playerRef} className={wrapperClassName}>
      <video
        ref={videoRef}
        className={videoClassName}
        autoPlay
        muted={muted}
        loop
        playsInline
        preload="metadata"
        aria-label={label}
      >
        <source src={src} type="video/mp4" />
      </video>
      <div className="video-controls">
        <button
          className="video-sound-toggle"
          type="button"
          aria-label={muted ? "Ativar som" : "Desativar som"}
          aria-pressed={!muted}
          onClick={() => setMuted((current) => !current)}
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
            <path d="M3 8v4h3l4 3V5L6 8H3Z" />
            {muted ? (
              <path d="m13 8 4 4m0-4-4 4" />
            ) : (
              <>
                <path d="M13 7a4 4 0 0 1 0 6" />
                <path d="M15 5a7 7 0 0 1 0 10" />
              </>
            )}
          </svg>
        </button>
        <button
          className="video-fullscreen-toggle"
          type="button"
          aria-label={isFullscreen ? "Sair da tela cheia" : "Ver em tela cheia"}
          aria-pressed={isFullscreen}
          onClick={toggleFullscreen}
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
            {isFullscreen ? (
              <path d="M7 3v4H3m14 0h-4V3m0 14v-4h4M3 13h4v4" />
            ) : (
              <path d="M7 3H3v4m10-4h4v4m0 6v4h-4M3 13v4h4" />
            )}
          </svg>
        </button>
      </div>
      {fullscreenError && (
        <span className="video-control-error" role="status">
          Tela cheia indisponível neste dispositivo.
        </span>
      )}
      {caption && <span className="hero-video-label">{caption}</span>}
    </div>
  );
}

export default function Home() {
  const [introVisible, setIntroVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let isVisible = false;

    const updateVisibility = () => {
      const shouldShow = window.scrollY > 420;
      if (shouldShow !== isVisible) {
        isVisible = shouldShow;
        setShowBackToTop(shouldShow);
      }
    };

    window.addEventListener("scroll", updateVisibility, { passive: true });
    const frame = window.requestAnimationFrame(updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const duration = 1650;
    let frame = 0;
    let startTime = 0;

    const updateProgress = (time: number) => {
      if (!startTime) startTime = time;
      const nextProgress = Math.min((time - startTime) / duration, 1);
      setProgress(Math.round(nextProgress * 100));

      if (nextProgress < 1) {
        frame = window.requestAnimationFrame(updateProgress);
      }
    };

    frame = window.requestAnimationFrame(updateProgress);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const handleIntroAnimationEnd = (
    event: React.AnimationEvent<HTMLDivElement>,
  ) => {
    if (event.animationName === "intro-rise") setIntroVisible(false);
  };

  return (
    <>
      <main>
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-photo" aria-hidden="true" />
          <div className="hero-shade" aria-hidden="true" />

          <header className="site-header">
            <a
              className="wordmark"
              href="#inicio"
              aria-label="Dra. Gabrielle Abade, início"
            >
              <span className="wordmark-monogram">ga</span>
              <span className="wordmark-name">
                DRA. GABRIELLE ABADE
                <small>CIRURGIÃ-DENTISTA</small>
              </span>
            </a>

            <nav className="desktop-nav" aria-label="Navegação principal">
              <a href="#sobre">A Dra.</a>
              <a href="#tratamentos">Tratamentos</a>
              <a href="#resultados">Resultados</a>
              <a href="#contato">Contato</a>
            </nav>

            <a className="header-cta" href="#contato">
              Agende sua consulta <ArrowIcon />
            </a>
          </header>

          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-dot" />
              Odontologia com cuidado e propósito
            </p>
            <h1 id="hero-title">
              Seu sorriso,
              <br />
              <em>do seu jeito.</em>
            </h1>
            <p className="hero-description">
              Um cuidado próximo, delicado e pensado para você se sentir bem em
              cada etapa.
            </p>
            <a className="button button-light" href="#contato">
              Vamos conversar <ArrowIcon />
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line" />
            <span>
              Cuidado que acolhe.
              <br />
              Sorrisos que aproximam.
            </span>
          </div>

          <SoundVideo
            src="/video.mp4"
            label="Vídeo do atendimento odontológico"
            wrapperClassName="hero-video-card"
            videoClassName="hero-video"
            caption="Um pouco do consultório"
          />

          <a
            className="instagram-link"
            href="https://www.instagram.com/dra.gabrielleabade/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram da Dra. Gabrielle Abade"
          >
            <span className="instagram-icon" aria-hidden="true">
              ◎
            </span>
            <span>@dra.gabrielleabade</span>
            <ArrowIcon />
          </a>
        </section>

        <section className="intro-strip" aria-label="Apresentação">
          <p>Odontologia feita de presença, confiança e leveza.</p>
          <span>01 — 03</span>
        </section>

        <section className="about-section" id="sobre">
          <div className="section-index">01 / SOBRE</div>
          <div
            className="about-image"
            role="img"
            aria-label="Dra. Gabrielle Abade em seu consultório"
          >
            <div className="image-caption">
              <span>01</span>
              <span>Odontologia com atendimento humanizado.</span>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">Quem sou eu?</p>
            <h2>
              Dra. Gabrielle
              <br />
              <em>Abade.</em>
            </h2>
            <p className="about-credentials">
              Cirurgiã Dentista <span>|</span> CRO-SP 176365
            </p>
            <p className="section-description">
              Apaixonada pelo que faço, amo ler, estudar e ouvir músicas. Sou
              pós-graduanda em Implantodontia, técnica em Administração de
              Empresas pela ETEC e TPD (Técnica em Prótese Dentária).
            </p>
            <p className="about-welcome">
              Odontologia com atendimento humanizado.
              <span>Seja bem-vindo!</span>
            </p>
            <a className="text-link" href="#contato">
              Vamos conversar <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="services-section" id="tratamentos">
          <div className="services-heading">
            <div>
              <p className="eyebrow">Cuidado em cada detalhe</p>
              <h2>
                Serviços e
                <br />
                <em>atendimentos.</em>
              </h2>
            </div>
            <p className="section-description">
              Cuidado odontológico próximo, com atenção ao que você precisa em
              cada etapa.
            </p>
          </div>

          <div className="service-list">
            <a className="service-card" href="#contato">
              <span className="service-number">01</span>
              <span className="service-name">Próteses dentárias</span>
              <span className="service-detail">
                Opções para cuidar da função e do conforto do sorriso.
              </span>
              <ArrowIcon />
            </a>
            <a className="service-card" href="#contato">
              <span className="service-number">02</span>
              <span className="service-name">Cirurgias odontológicas</span>
              <span className="service-detail">
                Avaliação e orientação individual em cada etapa.
              </span>
              <ArrowIcon />
            </a>
            <a className="service-card" href="#contato">
              <span className="service-number">03</span>
              <span className="service-name">Implantes dentários</span>
              <span className="service-detail">
                Planejamento odontológico para o seu caso.
              </span>
              <ArrowIcon />
            </a>
            <a className="service-card" href="#contato">
              <span className="service-number">04</span>
              <span className="service-name">
                Avaliação e planejamento odontológico
              </span>
              <span className="service-detail">
                Um plano de cuidado construído a partir das suas necessidades.
              </span>
              <ArrowIcon />
            </a>
            <a className="service-card" href="#contato">
              <span className="service-number">05</span>
              <span className="service-name">Clínica geral</span>
              <span className="service-detail">
                Acompanhamento e cuidado com a saúde bucal.
              </span>
              <ArrowIcon />
            </a>
            <a className="service-card" href="#contato">
              <span className="service-number">06</span>
              <span className="service-name">Harmonização Orofacial</span>
              <span className="service-detail">
                Converse sobre as possibilidades em uma avaliação.
              </span>
              <ArrowIcon />
            </a>
          </div>
        </section>

        <section
          className="results-section"
          id="resultados"
          aria-labelledby="results-title"
        >
          <div className="results-heading">
            <div>
              <p className="eyebrow">Cuidado que transforma</p>
              <h2 id="results-title">
                Histórias por trás
                <br />
                <em>de cada sorriso.</em>
              </h2>
            </div>
            <p className="section-description">
              Cada sorriso é único. Os resultados dependem da avaliação e do
              plano de cuidado de cada pessoa.
            </p>
          </div>

          <div className="results-grid">
            <article className="result-card">
              <SoundVideo
                src="/video.mp4"
                label="Vídeo de atendimento odontológico"
                wrapperClassName="result-video-frame"
                videoClassName="result-video"
              />
              <p className="result-category">Odontologia</p>
              <h3>Cuidado em cada detalhe</h3>
            </article>
            <article className="result-card">
              <SoundVideo
                src="/video2.mp4"
                label="Vídeo de resultado odontológico"
                wrapperClassName="result-video-frame"
                videoClassName="result-video"
              />
              <p className="result-category">Resultados</p>
              <h3>Histórias por trás de cada sorriso</h3>
            </article>
            <article className="result-card">
              <SoundVideo
                src="/video3.mp4"
                label="Vídeo de atendimento odontológico"
                wrapperClassName="result-video-frame"
                videoClassName="result-video"
              />
              <p className="result-category">Atendimento</p>
              <h3>Um sorriso, uma história</h3>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contato">
          <p className="eyebrow">Seu próximo passo começa aqui</p>
          <h2>
            Vamos cuidar
            <br />
            <em>do seu sorriso?</em>
          </h2>
          <p>
            Me conte o que você está buscando. Vai ser um prazer conversar com
            você.
          </p>
          <a
            className="button button-dark"
            href="https://www.instagram.com/dra.gabrielleabade/"
            target="_blank"
            rel="noreferrer"
          >
            Fale comigo no Instagram <ArrowIcon />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-wordmark" href="#inicio">
          Dra. Gabrielle Abade
        </a>
        <span>Cirurgiã Dentista | CRO-SP 176365</span>
        <a
          href="https://www.instagram.com/dra.gabrielleabade/"
          target="_blank"
          rel="noreferrer"
        >
          Instagram <ArrowIcon />
        </a>
        <span>Todos os direitos reservados.</span>
      </footer>

      {showBackToTop && (
        <a className="back-to-top" href="#inicio" aria-label="Voltar ao topo">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path d="M12 19V5m-6 6 6-6 6 6" />
          </svg>
        </a>
      )}

      {introVisible && (
        <div
          className="intro-screen"
          onAnimationEnd={handleIntroAnimationEnd}
          aria-hidden="true"
        >
          <span className="intro-name">
            DRA. GABRIELLE
            <br />
            ABADE
          </span>
          <span className="intro-caption">ODONTOLOGIA • CUIDADO • SORRISOS</span>
          <span className="intro-progress">{progress}%</span>
          <span className="intro-bottom">CIRURGIÃ-DENTISTA</span>
        </div>
      )}
    </>
  );
}
