const items = [
  'Repete padrões que te afastam do que deseja.',
  'Vive em constante cobrança e autocrítica.',
  'Enfrenta desafios nos relacionamentos (pessoal, familiar ou profissional).',
  'Sente-se sobrecarregada, ansiosa ou sem direção.',
  'Deseja se conhecer melhor e fazer escolhas mais conscientes.',
]

export default function Recognize() {
  return (
    <section aria-labelledby="reconheca-titulo" className="border-b border-line/70 bg-ivory py-14 sm:py-16">
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-[17.5rem_1fr] lg:gap-0">
        <h2
          id="reconheca-titulo"
          className="reveal font-serif text-balance text-[2.2rem] leading-[1.05] text-terra-dark sm:text-[2.4rem] lg:pr-8"
        >
          Talvez você se reconheça aqui:
        </h2>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((text, i) => (
            <li
              key={text}
              className="reveal flex items-center border-line py-4 text-[0.9rem] leading-relaxed text-ink/85 max-lg:border-t sm:px-5 lg:justify-center lg:border-l lg:border-terra/30 lg:py-2 lg:text-center"
              style={{ '--delay': `${i * 80}ms` }}
            >
              <span aria-hidden="true" className="mr-3 h-1.5 w-1.5 shrink-0 rounded-full bg-terra/60 lg:hidden" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
