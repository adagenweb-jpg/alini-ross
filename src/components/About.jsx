import { INSTAGRAM_URL } from '../config'
import { IconArrow } from './Icons'

export default function About() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-ivory py-16 lg:py-20">
      <img
        src="/img/ramo-botanico-sobre.png"
        alt=""
        width="1536"
        height="1024"
        loading="lazy"
        className="pointer-events-none absolute -bottom-2 -right-14 hidden h-56 w-auto xl:block 2xl:right-0"
      />

      <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_auto_minmax(0,1.05fr)] lg:gap-12 lg:pr-8">
        {/* Foto em cartão, encostada na borda esquerda */}
        <div className="reveal relative mr-5 aspect-[4/3] overflow-hidden rounded-r-[28px] sm:mr-8 lg:mr-0 lg:aspect-[5/4] lg:-ml-[max(0px,calc((100vw-1240px)/2))]">
          <picture>
            <source
              type="image/webp"
              srcSet="/img/alini-sobre2-800.webp 800w, /img/alini-sobre2-1536.webp 1536w"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
            <img
              src="/img/alini-sobre2-1536.webp"
              alt="Alini Ross de blazer off-white, com a mão no queixo, sorrindo levemente"
              width="1536"
              height="1024"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[34%_25%]"
            />
          </picture>
        </div>

        {/* Linha vertical */}
        <span aria-hidden="true" className="hidden h-48 w-px self-center bg-terra/50 lg:block" />

        {/* Texto */}
        <div className="relative px-5 sm:px-8 lg:px-0">
          <p className="eyebrow reveal">Sobre</p>
          <h2
            className="reveal mt-4 font-serif text-[2.5rem] leading-[1.05] text-ink sm:text-[3rem]"
            style={{ '--delay': '80ms' }}
          >
            Prazer, eu sou a Alini.
          </h2>

          <div
            className="reveal mt-6 max-w-[33rem] space-y-4 text-[0.95rem] leading-[1.75] text-ink/80"
            style={{ '--delay': '160ms' }}
          >
            <p>
              Sou Psicanalista Clínica, Coach e Analista de Perfil Comportamental DISC. Acredito no autoconhecimento
              como ponto de partida para uma vida mais livre e alinhada com quem você é.
            </p>
            <p>
              Acompanho pessoas em processos de desenvolvimento pessoal e identidade, olhando para crenças, padrões
              que se repetem e a forma como você tem se posicionado na vida e nas relações, pra que possa fazer
              escolhas mais conscientes e coerentes com o que sente e deseja.
            </p>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group reveal mt-8"
            style={{ '--delay': '240ms' }}
          >
            Conheça mais sobre mim
            <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
