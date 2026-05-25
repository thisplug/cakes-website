import { useEffect, useId, useState, type FormEvent } from 'react'
import CakeImage from '@/components/catalog/CakeImage/CakeImage'
import type { Cake } from '@/data/site'
import { cakes, site } from '@/data/site'

type OrderModalProps = {
  cake: Cake | null
  open: boolean
  onClose: () => void
}

type FormState = {
  name: string
  phone: string
  dateDay: string
  dateMonth: string
  dateYear: string
  delivery: 'pickup' | 'delivery'
  comment: string
}

const emptyForm: FormState = {
  name: '',
  phone: '+7 ',
  dateDay: '',
  dateMonth: '',
  dateYear: '',
  delivery: 'pickup',
  comment: '',
}

const MONTHS = [
  { value: '1', label: 'Январь' },
  { value: '2', label: 'Февраль' },
  { value: '3', label: 'Март' },
  { value: '4', label: 'Апрель' },
  { value: '5', label: 'Май' },
  { value: '6', label: 'Июнь' },
  { value: '7', label: 'Июль' },
  { value: '8', label: 'Август' },
  { value: '9', label: 'Сентябрь' },
  { value: '10', label: 'Октябрь' },
  { value: '11', label: 'Ноябрь' },
  { value: '12', label: 'Декабрь' },
] as const

const currentYear = new Date().getFullYear()
const YEARS = [currentYear, currentYear + 1]

function formatOrderDate(form: FormState) {
  return `${form.dateDay.padStart(2, '0')}.${form.dateMonth.padStart(2, '0')}.${form.dateYear}`
}

function isOrderDateValid(form: FormState) {
  const { dateDay, dateMonth, dateYear } = form
  if (!dateDay || !dateMonth || !dateYear) return false
  const day = Number(dateDay)
  const month = Number(dateMonth)
  const year = Number(dateYear)
  const picked = new Date(year, month - 1, day)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return (
    picked >= today &&
    picked.getDate() === day &&
    picked.getMonth() === month - 1 &&
    picked.getFullYear() === year
  )
}

const selectClass =
  'w-full appearance-none rounded-lg border border-white/15 bg-ink px-2 py-2.5 text-sm text-cream outline-none transition focus:border-orange/50 sm:px-4 sm:py-3 sm:text-base'

const inputClass =
  'w-full rounded-lg border bg-ink px-4 py-3 text-cream outline-none transition placeholder:text-cream-muted/50 focus:border-orange/50'

/** Маска: +7 (9XX) XXX-XX-XX, префикс +7 всегда */
function formatRuPhoneInput(value: string): string {
  let digits = value.replace(/\D/g, '')

  if (digits.startsWith('8')) digits = `7${digits.slice(1)}`
  if (digits.startsWith('7')) digits = digits.slice(1)

  digits = digits.slice(0, 10)

  if (digits.length === 0) return '+7 '

  let formatted = '+7 ('
  formatted += digits.slice(0, 3)

  if (digits.length > 3) {
    formatted += `) ${digits.slice(3, 6)}`
  }
  if (digits.length > 6) {
    formatted += `-${digits.slice(6, 8)}`
  }
  if (digits.length > 8) {
    formatted += `-${digits.slice(8, 10)}`
  }

  return formatted
}

const PHONE_PREFIX_LEN = 3

function phoneDigits(phone: string) {
  return phone.replace(/\D/g, '')
}

function getPhoneError(phone: string): string | null {
  const digits = phoneDigits(phone)
  if (!digits || digits === '7') return 'Укажите номер телефона'

  let national = digits
  if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
    national = digits.slice(1)
  }

  if (national.length !== 10) {
    return 'Введите 10 цифр: 9XX XXX XX XX'
  }
  if (!national.startsWith('9')) {
    return 'Мобильный номер должен начинаться с 9'
  }
  return null
}

function formatPhoneForMessage(phone: string): string {
  const digits = phoneDigits(phone)
  let national = digits
  if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
    national = digits.slice(1)
  }
  if (national.length === 10) {
    return `+7 ${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6, 8)} ${national.slice(8)}`
  }
  return phone
}

function buildTelegramMessage(cake: Cake, form: FormState) {
  const deliveryLabel = form.delivery === 'pickup' ? 'Самовывоз' : 'Доставка'
  return [
    `🎂 Заказ — ${site.brand}`,
    '',
    `Торт: ${cake.name}`,
    `Цена: ${cake.price}`,
    '',
    `Имя: ${form.name}`,
    `Телефон: ${formatPhoneForMessage(form.phone)}`,
    `Дата: ${formatOrderDate(form)}`,
    `Получение: ${deliveryLabel}`,
    form.comment ? `Пожелания: ${form.comment}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

export default function OrderModal({ cake, open, onClose }: OrderModalProps) {
  const titleId = useId()
  const [form, setForm] = useState<FormState>(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [phoneError, setPhoneError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) {
      setForm(emptyForm)
      setSubmitted(false)
      setError('')
      setPhoneError(null)
      return
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open || !cake) return null

  const update = (patch: Partial<FormState>) => setForm((prev) => ({ ...prev, ...patch }))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (!form.name.trim()) {
      setError('Укажите ваше имя')
      return
    }

    const phoneMsg = getPhoneError(form.phone)
    if (phoneMsg) {
      setPhoneError(phoneMsg)
      setError(phoneMsg)
      return
    }
    setPhoneError(null)
    if (!isOrderDateValid(form)) {
      setError('Выберите корректную дату (не раньше сегодня)')
      return
    }

    const text = encodeURIComponent(buildTelegramMessage(cake, form))
    const url = `${site.telegram}?text=${text}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        aria-label="Закрыть"
        onClick={onClose}
      />

      <div className="relative z-10 max-h-[min(92svh,100dvh)] w-full max-w-xl overflow-y-auto overscroll-contain rounded-t-3xl border border-white/10 bg-ink-card pb-[env(safe-area-inset-bottom)] shadow-2xl sm:mx-4 sm:rounded-3xl">
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-ink">
          <CakeImage
            src={cake.image}
            alt={cake.name}
            fallback={`/images/cake-${cakes.findIndex((c) => c.id === cake.id) + 1}.svg`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-card via-ink-card/20 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 rounded-lg border border-white/20 bg-ink/80 px-3 py-1.5 text-sm text-cream backdrop-blur-sm transition hover:border-orange/40"
            aria-label="Закрыть"
          >
            ✕
          </button>
          <div className="absolute inset-x-0 bottom-0 px-5 pb-4 sm:px-6">
            <p className="font-mono text-xs tracking-widest text-purple">Оформление заказа</p>
            <h2 id={titleId} className="mt-1 font-display text-2xl text-cream sm:text-3xl">
              {cake.name}
            </h2>
            <p className="text-sm font-semibold text-orange-bright">{cake.price}</p>
          </div>
        </div>

        <p className="border-b border-white/10 px-5 py-4 text-sm leading-relaxed text-cream-muted sm:px-6">
          {cake.description}
        </p>

        {submitted ? (
          <div className="px-5 py-10 text-center sm:px-6">
            <p className="font-display text-xl text-cream">Заявка готова!</p>
            <p className="mt-3 text-sm text-cream-muted">
              Открылся Telegram — отправьте сообщение, и мы подтвердим заказ.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 w-full rounded-lg bg-orange py-3 text-sm font-semibold text-ink transition hover:bg-orange-bright"
            >
              Закрыть
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 px-5 py-6 sm:px-6">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-cream-muted">
                Ваше имя *
              </span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => update({ name: e.target.value })}
                placeholder="Как к вам обращаться"
                className="w-full rounded-lg border border-white/15 bg-ink px-4 py-3 text-cream outline-none transition placeholder:text-cream-muted/50 focus:border-orange/50"
                autoComplete="name"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-cream-muted">
                Телефон *
              </span>
              <input
                type="tel"
                inputMode="numeric"
                value={form.phone}
                onFocus={() => {
                  if (!form.phone.startsWith('+7')) update({ phone: '+7 ' })
                }}
                onChange={(e) => {
                  update({ phone: formatRuPhoneInput(e.target.value) })
                  if (phoneError) setPhoneError(null)
                  if (error) setError('')
                }}
                onKeyDown={(e) => {
                  const pos = e.currentTarget.selectionStart ?? 0
                  if (
                    (e.key === 'Backspace' || e.key === 'Delete') &&
                    pos <= PHONE_PREFIX_LEN
                  ) {
                    e.preventDefault()
                  }
                }}
                onBlur={() => {
                  const formatted = formatRuPhoneInput(form.phone)
                  update({ phone: formatted })
                  setPhoneError(getPhoneError(formatted))
                }}
                placeholder="+7 (999) 000-00-00"
                maxLength={19}
                aria-invalid={!!phoneError}
                aria-describedby={phoneError ? 'phone-error' : undefined}
                className={`${inputClass} ${phoneError ? 'border-red-400/60 focus:border-red-400' : 'border-white/15'}`}
                autoComplete="tel"
              />
              {phoneError && (
                <p id="phone-error" className="mt-1.5 text-sm text-red-300">
                  {phoneError}
                </p>
              )}
              <p className="mt-1 text-xs text-cream-muted">Номер начинается с +7 автоматически</p>
            </label>

            <fieldset>
              <legend className="mb-2 text-xs font-medium uppercase tracking-wider text-cream-muted">
                Дата заказа *
              </legend>
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                <label className="block">
                  <span className="mb-1 block text-[10px] text-cream-muted">День</span>
                  <select
                    value={form.dateDay}
                    onChange={(e) => update({ dateDay: e.target.value })}
                    className={selectClass}
                  >
                    <option value="">—</option>
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                      <option key={d} value={String(d)}>
                        {d}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-[10px] text-cream-muted">Месяц</span>
                  <select
                    value={form.dateMonth}
                    onChange={(e) => update({ dateMonth: e.target.value })}
                    className={selectClass}
                  >
                    <option value="">—</option>
                    {MONTHS.map((m) => (
                      <option key={m.value} value={m.value}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-[10px] text-cream-muted">Год</span>
                  <select
                    value={form.dateYear}
                    onChange={(e) => update({ dateYear: e.target.value })}
                    className={selectClass}
                  >
                    <option value="">—</option>
                    {YEARS.map((y) => (
                      <option key={y} value={String(y)}>
                        {y}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-xs font-medium uppercase tracking-wider text-cream-muted">
                Получение
              </legend>
              <div className="flex gap-3">
                {(
                  [
                    ['pickup', 'Самовывоз'],
                    ['delivery', 'Доставка'],
                  ] as const
                ).map(([value, label]) => (
                  <label
                    key={value}
                    className={`flex flex-1 cursor-pointer items-center justify-center rounded-lg border px-3 py-2.5 text-sm transition ${
                      form.delivery === value
                        ? 'border-purple/60 bg-purple/15 text-purple-bright'
                        : 'border-white/15 text-cream-muted hover:border-white/25'
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value={value}
                      checked={form.delivery === value}
                      onChange={() => update({ delivery: value })}
                      className="sr-only"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-cream-muted">
                Пожелания
              </span>
              <textarea
                value={form.comment}
                onChange={(e) => update({ comment: e.target.value })}
                placeholder="Надпись, цвет, повод, аллергии…"
                rows={3}
                className="w-full resize-none rounded-lg border border-white/15 bg-ink px-4 py-3 text-cream outline-none transition placeholder:text-cream-muted/50 focus:border-orange/50"
              />
            </label>

            {error && (
              <p className="rounded-lg border border-red-400/30 bg-red-950/40 px-4 py-2 text-sm text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-orange py-3.5 text-sm font-semibold text-ink transition hover:bg-orange-bright"
            >
              Оформить заказ
            </button>
            <p className="text-center text-xs text-cream-muted">
              Нажимая кнопку, вы перейдёте в Telegram с готовым текстом заказа
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
