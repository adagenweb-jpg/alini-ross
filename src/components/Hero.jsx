import { whatsappLink } from '../config'
import { IconArrow, IconWhatsApp } from './Icons'

const BANNER_SRCSET = '/img/alini-banner-1024.webp 1024w, /img/alini-banner-1774.webp 1774w'
const BANNER_ALT = 'Alini Ross, de blazer off-white, sentada de costas em uma cadeira de couro, sorrindo'

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-cream pt-[84px]">
      {/* Foto — desktop: fundo ocupando toda a seção, Alini à direita */}
      <div className="absolute inset-x-0 bottom-0 top-[84px] hidden lg:block">
        <picture>
          <source type="image/webp" srcSet={BANNER_SRCSET} sizes="100vw" />
          <img
            src="/img/alini-banner-1774.webp"
            alt={BANNER_ALT}
            width="1774"
            height="887"
            fetchPriority="high"
            className="h-full w-full object-cover object-[70%_12%]"
          />
        </picture>
        {/* Clareia só a área do texto; o rosto fica livre de sombreado */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[58%] bg-gradient-to-r from-cream via-cream/75 to-transparent"
        />
      </div>

      <div className="relative mx-auto grid max-w-[1240px] lg:min-h-[620px] lg:grid-cols-2 xl:min-h-[min(84vh,720px)]">
        {/* Texto */}
        <div className="relative z-10 flex flex-col justify-center px-5 pb-12 pt-10 sm:px-8 lg:py-20 lg:pr-4">
          <h1 className="reveal font-serif text-balance text-[2.6rem] leading-[0.98] tracking-[-0.01em] text-ink sm:text-[3.4rem] xl:text-[4.15rem]">
            Compreenda
            <br />
            quem você é.
            <span className="mt-3 block text-[0.82em] leading-[1.02] text-terra">
              Transforme a forma
              <br />
              como você vive.
            </span>
          </h1>

          <div className="reveal mt-7 h-px w-14 bg-terra/60" style={{ '--delay': '120ms' }} />

          <p
            className="reveal mt-5 font-serif text-[1.15rem] text-ink sm:text-[1.3rem]"
            style={{ '--delay': '180ms' }}
          >
            Psicanalista <span className="text-terra">–</span> Coach <span className="text-terra">–</span> Mentora{' '}
            <span className="text-terra">–</span> Analista DISC
          </p>

          <div className="reveal mt-9" style={{ '--delay': '260ms' }}>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary group">
              <IconWhatsApp className="h-[18px] w-[18px]" />
              Quero iniciar uma conversa
              <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Foto — mobile/tablet: abaixo do texto */}
        <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/10] lg:hidden">
          <picture>
            <source type="image/webp" srcSet={BANNER_SRCSET} sizes="100vw" />
            <img
              src="/img/alini-banner-1024.webp"
              alt={BANNER_ALT}
              width="1774"
              height="887"
              className="absolute inset-0 h-full w-full object-cover object-[72%_20%]"
            />
          </picture>
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-cream to-transparent" />
        </div>
      </div>
    </section>
  )
}
