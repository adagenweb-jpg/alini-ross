import { useState } from 'react'
import { SERVICE_OPTIONS, whatsappLink } from '../config'
import { IconArrow, IconChat, IconMail, IconPerson, IconWhatsApp } from './Icons'

const fieldBase =
  'w-full rounded-lg border border-line bg-ivory/70 py-3 pl-10 pr-3 text-[0.88rem] text-ink placeholder:text-muted/80 transition-colors focus:border-terra focus:bg-white focus:outline-none'

// Formata o telefone enquanto a pessoa digita: (51) 98208-3939
function maskPhone(value) {
  const d = value.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export default function FinalCta() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' })
  const [error, setError] = useState('')

  const set = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: key === 'phone' ? maskPhone(e.target.value) : e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setError('Por favor, preencha seu nome.')
    if (form.phone.replace(/\D/g, '').length < 10) return setError('Informe um WhatsApp válido, com DDD.')
    setError('')

    const lines = [
      'Olá, Alini! Vim pelo seu site e gostaria de conversar com você.',
      '',
      `*Nome:* ${form.name.trim()}`,
      `*WhatsApp:* ${form.phone}`,
    ]
    if (form.service) lines.push(`*Atendimento:* ${form.service}`)
    if (form.message.trim()) lines.push(`*O que me trouxe até aqui:* ${form.message.trim()}`)

    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contato" className="relative isolate overflow-hidden bg-olive py-20 text-ivory sm:py-24">
      <img
        src="/img/ramo-botanico.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 -left-6 -z-10 h-[300px] w-auto opacity-[0.35] sm:h-[340px] lg:left-auto lg:right-[calc(min(100%,50%_+_620px)_-_8rem)] lg:h-[clamp(160px,calc(50vw_-_500px),340px)]"
      />

      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_minmax(0,34rem)] lg:gap-16">
        <div className="lg:ml-20 lg:border-l lg:border-ivory/30 lg:pl-10">
          <p className="reveal text-[0.66rem] font-medium uppercase tracking-[0.32em] text-ivory/65">Vamos conversar?</p>
          <h2 className="reveal mt-4 font-serif text-[2.4rem] leading-[1.08] sm:text-[2.9rem] lg:whitespace-nowrap" style={{ '--delay': '80ms' }}>
            Dê o primeiro passo.
          </h2>
          <p className="reveal mt-5 max-w-md text-[0.95rem] leading-[1.75] text-ivory/80" style={{ '--delay': '160ms' }}>
            Se você sente que precisa olhar para si, compreender melhor sua história ou conversar sobre o momento que
            está vivendo, preencha o formulário<span className="hidden lg:inline"> ao lado</span>.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="reveal rounded-2xl bg-ivory p-6 text-ink shadow-[0_30px_60px_-35px_rgba(0,0,0,0.6)] sm:p-8"
          style={{ '--delay': '200ms' }}
          aria-describedby="form-descricao"
        >
          <p id="form-descricao" className="text-[0.95rem] font-bold text-ink">
            Preencha seus dados para eu falar com você:
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <label className="relative block">
              <span className="sr-only">Seu nome</span>
              <IconPerson className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-terra" />
              <input
                type="text"
                name="nome"
                autoComplete="name"
                placeholder="Seu nome"
                value={form.name}
                onChange={set('name')}
                className={fieldBase}
                required
              />
            </label>
            <label className="relative block">
              <span className="sr-only">Seu WhatsApp</span>
              <IconWhatsApp className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-terra" />
              <input
                type="tel"
                name="whatsapp"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="Seu WhatsApp"
                value={form.phone}
                onChange={set('phone')}
                className={fieldBase}
                required
              />
            </label>
          </div>

          <label className="relative mt-3 block">
            <span className="sr-only">Qual atendimento você procura?</span>
            <IconMail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-terra" />
            <select
              name="atendimento"
              value={form.service}
              onChange={set('service')}
              className={`${fieldBase} appearance-none pr-10 ${form.service ? '' : 'text-muted/80'}`}
            >
              <option value="">Qual atendimento você procura?</option>
              {SERVICE_OPTIONS.map((o) => (
                <option key={o} value={o} className="text-ink">
                  {o}
                </option>
              ))}
            </select>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </label>

          <label className="relative mt-3 block">
            <span className="sr-only">Quer me contar em poucas palavras o que te trouxe até aqui?</span>
            <IconChat className="pointer-events-none absolute left-3 top-3.5 h-5 w-5 text-terra" />
            <textarea
              name="mensagem"
              rows={3}
              placeholder="Quer me contar em poucas palavras o que te trouxe até aqui?"
              value={form.message}
              onChange={set('message')}
              className={`${fieldBase} resize-none`}
            />
          </label>

          {error && (
            <p role="alert" className="mt-3 text-[0.82rem] font-medium text-terra-deep">
              {error}
            </p>
          )}

          <button type="submit" className="btn-primary group mt-5 w-full !normal-case !tracking-normal !text-[0.9rem]">
            Quero iniciar uma conversa
            <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <p className="mt-3 text-center text-[0.74rem] text-muted">
            Ao enviar, a conversa abre no WhatsApp com seus dados já preenchidos.
          </p>
        </form>
      </div>
    </section>
  )
}
