import { useState } from 'react'
import type { FormEvent } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import * as Accordion from '@radix-ui/react-accordion'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleGauge,
  ClipboardCheck,
  Drill,
  ExternalLink,
  FileCheck2,
  Flame,
  HardHat,
  HeartHandshake,
  House,
  MapPin,
  Menu,
  MessageCircle,
  PhoneCall,
  Route,
  ShieldCheck,
  Wind,
  Wrench,
  X,
} from 'lucide-react'

type LeadFormProps = { topic: string }
type FormErrors = { name?: string; phone?: string; consent?: string }

const imageUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

const navigation = [
  { label: 'Услуги', href: '#services' },
  { label: 'Социальная газификация', href: '#social' },
  { label: 'Наши работы', href: '#works' },
  { label: 'О компании', href: '#about' },
  { label: 'Контакты', href: '#contacts' },
]

const services = [
  {
    icon: House,
    title: 'Газификация частных домов',
    text: 'От оценки технической возможности до внутреннего газопровода, установки оборудования и сдачи объекта.',
  },
  {
    icon: Building2,
    title: 'Газификация для бизнеса',
    text: 'Магазины, производственные и коммерческие объекты. Учитываем нагрузку, технологию и требования газовых служб.',
  },
  {
    icon: Route,
    title: 'Наружные газопроводы',
    text: 'Прокладка газопровода по участку и на улице, аккуратный монтаж ввода и крепление к фасаду.',
  },
  {
    icon: CircleGauge,
    title: 'Газовое оборудование',
    text: 'Помогаем подобрать котёл, счётчик, сигнализаторы и комплектующие, выполняем установку и подключение.',
  },
  {
    icon: Wind,
    title: 'Вентиляция и дымоходы',
    text: 'Организуем приточную и вытяжную вентиляцию, отвод продуктов сгорания и подготовку помещения.',
  },
  {
    icon: Drill,
    title: 'Алмазное бурение',
    text: 'Технологические отверстия нужного диаметра в стенах дома — точно и без лишних разрушений.',
  },
]

const steps = [
  {
    title: 'Разбираемся в задаче',
    text: 'Вы описываете объект по телефону или через заявку. Уточняем адрес, площадь и текущее состояние дома.',
  },
  {
    title: 'Выезжаем на объект',
    text: 'Осматриваем помещения, проводим замеры и обсуждаем, где правильно разместить оборудование.',
  },
  {
    title: 'Рассчитываем решение',
    text: 'Определяем состав работ, подходящее оборудование, стоимость и ориентировочные сроки.',
  },
  {
    title: 'Выполняем и согласовываем',
    text: 'Проводим монтаж, готовим документы и взаимодействуем с газовой службой в рамках договорённостей.',
  },
  {
    title: 'Передаём результат',
    text: 'Проверяем систему, передаём исполнительные документы и готовим объект к сдаче.',
  },
]

const cases = [
  {
    tab: 'Частный дом',
    title: 'Газификация загородного дома',
    image: imageUrl('/images/hero-house.webp'),
    alt: 'Частный дом зимой с наружным газопроводом — демонстрационное изображение',
    description: 'Пример страницы объекта: исходная задача, маршрут газопровода, выбранное оборудование и последовательность работ.',
    tags: ['Наружный газопровод', 'Ввод в дом', 'Оборудование'],
  },
  {
    tab: 'Котёл',
    title: 'Установка газового котла',
    image: imageUrl('/images/boiler-service.webp'),
    alt: 'Специалист устанавливает настенный газовый котёл — демонстрационное изображение',
    description: 'Покажем, как выбрано место для котла, как организованы подключения, вентиляция и безопасный отвод продуктов сгорания.',
    tags: ['Подбор котла', 'Монтаж', 'Проверка'],
  },
  {
    tab: 'Для бизнеса',
    title: 'Оборудование коммерческой котельной',
    image: imageUrl('/images/commercial-boiler.webp'),
    alt: 'Коммерческая котельная с жёлтыми трубами — демонстрационное изображение',
    description: 'Для юридических лиц добавим технические параметры объекта, состав оборудования, этапы согласования и результат.',
    tags: ['Коммерческий объект', 'Котельная', 'Документы'],
  },
  {
    tab: 'Бурение',
    title: 'Технологическое отверстие',
    image: imageUrl('/images/drilling.webp'),
    alt: 'Алмазное бурение бетонной стены — демонстрационное изображение',
    description: 'В карточке работы укажем материал и толщину стены, диаметр отверстия и особенности безопасного бурения.',
    tags: ['Алмазное бурение', 'Бетон', 'Точный диаметр'],
  },
]

const reviews = [
  {
    name: 'Имя заказчика',
    type: 'Частный дом',
    text: 'Здесь будет реальный отзыв о выезде специалиста, понятной смете и том, как прошла газификация дома.',
  },
  {
    name: 'Имя заказчика',
    type: 'Социальная газификация',
    text: 'В этом блоке клиент сможет рассказать, как компания помогла разобраться с документами и компенсацией.',
  },
  {
    name: 'Название организации',
    type: 'Коммерческий объект',
    text: 'Для бизнеса разместим отзыв о соблюдении сроков, организации работ и подготовке исполнительной документации.',
  },
]

const faqs = [
  {
    question: 'С чего начать газификацию частного дома?',
    answer: 'С первичной консультации и оценки объекта. На выезде специалист осмотрит дом, обсудит расположение оборудования и подскажет, какие этапы потребуются именно вам.',
  },
  {
    question: 'Можно ли получить компенсацию за газификацию?',
    answer: 'В Свердловской области предусмотрены меры поддержки для отдельных категорий граждан. Право на выплату, размер и порядок зависят от статуса, дохода и других условий. Мы поможем понять порядок действий, но решение принимает уполномоченный орган.',
  },
  {
    question: 'Вы помогаете со всеми документами?',
    answer: 'Предусмотрим блок сопровождения: подготовка и передача документов, согласования и организация сдачи объекта. Точный перечень действий зафиксируем после уточнения регламента вашей компании.',
  },
  {
    question: 'Какое газовое оборудование можно установить?',
    answer: 'Это зависит от площади дома, теплопотерь, помещения, требований к горячей воде и технических условий. На консультации специалист предложит подходящие варианты, не привязывая вас к одному производителю.',
  },
  {
    question: 'Зачем нужно алмазное бурение?',
    answer: 'Оно позволяет аккуратно сделать круглое технологическое отверстие нужного диаметра для коммуникаций. Диаметры, материалы и условия работы будут указаны после уточнения технических возможностей.',
  },
]

function LeadForm({ topic }: LeadFormProps) {
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '')
    const nextErrors: FormErrors = {}

    if (name.length < 2) nextErrors.name = 'Укажите имя — минимум 2 буквы.'
    if (phone.replace(/\D/g, '').length < 10) nextErrors.phone = 'Укажите телефон минимум из 10 цифр.'
    if (data.get('consent') !== 'on') nextErrors.consent = 'Подтвердите согласие для проверки формы.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 aria-hidden="true" size={44} />
        <h3>Форма работает</h3>
        <p>В демонстрационной версии данные никуда не отправляются. После подключения контактов здесь появится подтверждение реальной заявки.</p>
        <Dialog.Close className="button button-dark">Вернуться на сайт</Dialog.Close>
      </div>
    )
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate>
      <div className="form-note">
        <ShieldCheck size={18} aria-hidden="true" />
        Демо-режим: данные не сохраняются и не отправляются.
      </div>
      <div className="field">
        <label htmlFor="lead-name">Как к вам обращаться</label>
        <input id="lead-name" name="name" type="text" autoComplete="name" placeholder="Ваше имя" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
        {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
      </div>
      <div className="field">
        <label htmlFor="lead-phone">Телефон</label>
        <input id="lead-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+7 900 000-00-00" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} />
        {errors.phone && <span className="field-error" id="phone-error">{errors.phone}</span>}
      </div>
      <div className="field">
        <label htmlFor="lead-topic">Что вас интересует</label>
        <select id="lead-topic" name="topic" defaultValue={topic}>
          <option value="Газификация частного дома">Газификация частного дома</option>
          <option value="Социальная газификация">Социальная газификация</option>
          <option value="Газификация для бизнеса">Газификация для бизнеса</option>
          <option value="Наружные газопроводы">Наружные газопроводы</option>
          <option value="Газовое оборудование">Газовое оборудование</option>
          <option value="Алмазное бурение">Алмазное бурение</option>
          <option value="Вентиляция">Вентиляция и дымоходы</option>
          <option value="Другой вопрос">Другой вопрос</option>
        </select>
      </div>
      <div className="consent-field">
        <input id="lead-consent" name="consent" type="checkbox" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} />
        <label htmlFor="lead-consent">Согласен на обработку данных в финальной версии сайта</label>
      </div>
      {errors.consent && <span className="field-error" id="consent-error">{errors.consent}</span>}
      <button className="button button-accent form-submit" type="submit">
        Оставить заявку <ArrowRight size={19} aria-hidden="true" />
      </button>
    </form>
  )
}

export default function Home() {
  const [leadOpen, setLeadOpen] = useState(false)
  const [leadTopic, setLeadTopic] = useState('Газификация частного дома')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCase, setActiveCase] = useState(0)

  function openLead(topic = 'Газификация частного дома') {
    const topicAliases: Record<string, string> = {
      'Частный дом': 'Газификация частного дома',
      'Котёл': 'Газовое оборудование',
      'Для бизнеса': 'Газификация для бизнеса',
      'Бурение': 'Алмазное бурение',
      'Вентиляция и дымоходы': 'Вентиляция',
    }
    setLeadTopic(topicAliases[topic] ?? topic)
    setLeadOpen(true)
  }

  const currentCase = cases[activeCase]

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Перейти к содержанию</a>

      <div className="demo-bar">
        <span>Демонстрационный макет</span>
        <span>Название, контакты, фотографии и отзывы будут заменены реальными</span>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#main" aria-label="Газовый стандарт — на главную">
            <span className="brand-mark"><Flame size={24} strokeWidth={1.8} aria-hidden="true" /></span>
            <span className="brand-copy">
              <strong>Газовый стандарт</strong>
              <small>Нижний Тагил</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Основная навигация">
            {navigation.slice(0, 4).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>

          <div className="header-actions">
            <span className="header-location"><MapPin size={16} aria-hidden="true" /> Свердловская область</span>
            <button className="button button-small button-dark" onClick={() => openLead()}>Обсудить объект</button>
            <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Открыть меню">
              <Menu size={25} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-kicker"><span /> Газификация под ключ</div>
              <h1 id="hero-title">Газ в дом.<br /><em>Без беготни</em><br />по инстанциям.</h1>
              <p className="hero-lead">Выезд на объект, монтаж газового оборудования, документы и подготовка к сдаче в газовую службу — одна ответственная команда.</p>
              <div className="hero-actions">
                <button className="button button-accent" onClick={() => openLead()}>
                  Вызвать специалиста <ArrowUpRight size={20} aria-hidden="true" />
                </button>
                <a className="text-link" href="#works">Посмотреть примеры работ <ArrowDownRight size={19} aria-hidden="true" /></a>
              </div>
              <div className="hero-assurance">
                <div className="assurance-icon"><ClipboardCheck size={23} aria-hidden="true" /></div>
                <p><strong>Опыт социальной газификации</strong><br />в том числе работы по программе «Чистый воздух»</p>
              </div>
            </div>

            <div className="hero-visual">
              <img src={imageUrl('/images/hero-house.webp')} alt="Газифицированный частный дом зимой — демонстрационное изображение" width="2048" height="1152" fetchPriority="high" />
              <div className="hero-photo-label">Демонстрационное изображение</div>
              <div className="hero-route" aria-hidden="true">
                <span className="route-point"><MapPin size={18} /></span>
                <span className="route-line" />
                <span className="route-point"><House size={18} /></span>
              </div>
              <div className="hero-caption">
                <span>Нижний Тагил</span>
                <span>и Свердловская область</span>
              </div>
            </div>
          </div>

          <div className="container hero-bottom">
            <div><HardHat size={22} aria-hidden="true" /><span>Выезд, консультация<br />и замеры</span></div>
            <div><Wrench size={22} aria-hidden="true" /><span>Газопроводы<br />и оборудование</span></div>
            <div><FileCheck2 size={22} aria-hidden="true" /><span>Документы<br />и сдача объекта</span></div>
            <div><HeartHandshake size={22} aria-hidden="true" /><span>Помощь льготным<br />категориям граждан</span></div>
          </div>
        </section>

        <section className="section services-section" id="services" aria-labelledby="services-title">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="section-label">Весь комплекс работ</span>
                <h2 id="services-title">Не нужно искать<br />разных подрядчиков</h2>
              </div>
              <p>От первого осмотра до технологического отверстия и исполнительных документов — соединяем все этапы в один понятный процесс.</p>
            </div>
            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <article className="service-item" key={service.title}>
                    <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <button className="service-action" onClick={() => openLead(service.title)} aria-label={`Обсудить услугу: ${service.title}`}>
                      Обсудить задачу <ArrowUpRight size={18} aria-hidden="true" />
                    </button>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="social-section" id="social" aria-labelledby="social-title">
          <div className="container social-grid">
            <div className="social-main">
              <span className="section-label section-label-light">Социальная газификация</span>
              <h2 id="social-title">Газификация может быть доступнее</h2>
              <p className="social-lead">Поможем разобраться, положена ли вам поддержка, какие документы подготовить и как пройти процесс без лишних ошибок.</p>
              <div className="social-actions">
                <button className="button button-accent" onClick={() => openLead('Социальная газификация')}>
                  Проверить мою ситуацию <ArrowRight size={19} aria-hidden="true" />
                </button>
                <a className="official-link" href="https://www.ekgas.ru/klientam/gazifikatsiia/mery-sotsialnoi-podderzhki" target="_blank" rel="noreferrer">
                  Официальная информация <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="social-support">
              <div className="support-figure"><span>до</span><strong>90%</strong><small>затрат может быть компенсировано при соблюдении условий</small></div>
              <p>Решение о предоставлении поддержки принимает уполномоченный орган. Размер зависит от категории, дохода и других условий.</p>
            </div>
            <div className="social-categories">
              <h3>Для отдельных категорий граждан</h3>
              <ul>
                {['Неработающие пенсионеры', 'Ветераны и участники СВО', 'Многодетные семьи', 'Малоимущие граждане', 'Инвалиды I группы', 'Другие предусмотренные законом категории'].map((item) => (
                  <li key={item}><Check size={17} aria-hidden="true" />{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section process-section" aria-labelledby="process-title">
          <div className="container">
            <div className="section-heading process-heading">
              <span className="section-label">Как мы работаем</span>
              <h2 id="process-title">Понятно на каждом этапе</h2>
              <p>Вы знаете, что происходит сейчас, что будет дальше и какой результат получите.</p>
            </div>
            <ol className="process-list">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className="step-number">{index + 1}</span>
                  <div><h3>{step.title}</h3><p>{step.text}</p></div>
                </li>
              ))}
            </ol>
            <button className="button button-outline" onClick={() => openLead()}>Начать с консультации <ArrowRight size={19} aria-hidden="true" /></button>
          </div>
        </section>

        <section className="section works-section" id="works" aria-labelledby="works-title">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="section-label">Примеры оформления работ</span>
                <h2 id="works-title">Покажем не только фото,<br />но и суть решения</h2>
              </div>
              <p>В финальной версии здесь появятся ваши реальные объекты. Сейчас показан формат будущих кейсов на демонстрационных изображениях.</p>
            </div>

            <div className="case-tabs" role="tablist" aria-label="Типы работ">
              {cases.map((item, index) => (
                <button key={item.tab} role="tab" aria-selected={activeCase === index} aria-controls="case-panel" className={activeCase === index ? 'active' : ''} onClick={() => setActiveCase(index)}>
                  {item.tab}
                </button>
              ))}
            </div>

            <div className="case-panel" id="case-panel" role="tabpanel" key={currentCase.tab}>
              <div className="case-image">
                <img src={currentCase.image} alt={currentCase.alt} width="1536" height="1024" loading="lazy" />
                <span>Демо-кейс</span>
              </div>
              <div className="case-copy">
                <span className="case-type">{currentCase.tab}</span>
                <h3>{currentCase.title}</h3>
                <p>{currentCase.description}</p>
                <ul>{currentCase.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                <button className="text-link" onClick={() => openLead(currentCase.tab)}>Обсудить похожий объект <ArrowUpRight size={19} aria-hidden="true" /></button>
              </div>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="container about-grid">
            <div className="about-statement">
              <span className="section-label section-label-light">О компании</span>
              <h2 id="about-title">Опыт, который помогает решать вопросы на месте</h2>
              <p>Газификация — это не только монтаж. Важно заранее увидеть ограничения помещения, правильно выбрать оборудование и понимать требования газовой службы.</p>
              <p>Опыт работы в программе «Чистый воздух» станет отдельным доказательством компетенции команды: с реальными объектами, сроками и результатами.</p>
            </div>
            <div className="about-principles">
              <div><ShieldCheck aria-hidden="true" /><h3>Безопасность прежде всего</h3><p>Не предлагаем упрощённые решения, которые могут создать проблемы при согласовании или эксплуатации.</p></div>
              <div><MessageCircle aria-hidden="true" /><h3>Объясняем простым языком</h3><p>Клиент понимает, за что платит, какие документы нужны и что происходит на его объекте.</p></div>
              <div><ClipboardCheck aria-hidden="true" /><h3>Отвечаем за процесс</h3><p>Не разрываем работу на независимые этапы, а ведём объект к согласованному результату.</p></div>
            </div>
          </div>
        </section>

        <section className="section partners-section" aria-labelledby="partners-title">
          <div className="container partners-grid">
            <div>
              <span className="section-label">Партнёры по оборудованию</span>
              <h2 id="partners-title">Подбор оборудования<br />через проверенных поставщиков</h2>
            </div>
            <div className="partner-links">
              <a href="https://msantehnik.ru/" target="_blank" rel="noreferrer">
                <span><strong>Мастер-Сантехник</strong><small>Материалы для инженерных систем</small></span><ArrowUpRight aria-hidden="true" />
              </a>
              <a href="https://opt-gaz.ru/" target="_blank" rel="noreferrer">
                <span><strong>Опт-Газ</strong><small>Газовое оборудование в Екатеринбурге</small></span><ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="section reviews-section" aria-labelledby="reviews-title">
          <div className="container">
            <div className="section-heading split-heading">
              <div><span className="section-label">Отзывы заказчиков</span><h2 id="reviews-title">Доверие подтверждают<br />реальные истории</h2></div>
              <p>Макет показывает будущее оформление. Тексты ниже — пояснения к блоку, а не отзывы реальных клиентов.</p>
            </div>
            <div className="reviews-grid">
              {reviews.map((review) => (
                <figure className="review-item" key={review.type}>
                  <span className="review-demo">Место для реального отзыва</span>
                  <blockquote>«{review.text}»</blockquote>
                  <figcaption><strong>{review.name}</strong><span>{review.type}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section" aria-labelledby="faq-title">
          <div className="container faq-grid">
            <div className="faq-intro">
              <span className="section-label">Частые вопросы</span>
              <h2 id="faq-title">Сначала разобраться.<br />Потом принимать решение.</h2>
              <p>Не нашли свой вопрос? Опишите объект — специалист поможет определить следующий шаг.</p>
              <button className="text-link" onClick={() => openLead('Другой вопрос')}>Задать свой вопрос <ArrowUpRight size={19} aria-hidden="true" /></button>
            </div>
            <Accordion.Root className="faq-list" type="single" collapsible>
              {faqs.map((item, index) => (
                <Accordion.Item value={`faq-${index}`} key={item.question}>
                  <Accordion.Header>
                    <Accordion.Trigger>{item.question}<ChevronDown size={21} aria-hidden="true" /></Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content><p>{item.answer}</p></Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </section>

        <section className="contact-section" id="contacts" aria-labelledby="contact-title">
          <div className="container contact-grid">
            <div>
              <span className="section-label">Обсудить объект</span>
              <h2 id="contact-title">Начнём с вашего дома,<br />а не с общих обещаний</h2>
            </div>
            <div className="contact-action">
              <p>Расскажите, где находится объект и какая задача стоит. В финальной версии здесь появятся телефон, мессенджеры и режим работы.</p>
              <button className="button button-dark" onClick={() => openLead()}>
                Оставить заявку <PhoneCall size={19} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a className="brand brand-footer" href="#main">
              <span className="brand-mark"><Flame size={24} aria-hidden="true" /></span>
              <span className="brand-copy"><strong>Газовый стандарт</strong><small>Демонстрационное название</small></span>
            </a>
            <p>Газификация частных домов и коммерческих объектов в Нижнем Тагиле и Свердловской области.</p>
          </div>
          <nav className="footer-nav" aria-label="Навигация в подвале">
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <div className="footer-contacts">
            <span>Контактные данные</span>
            <strong>Будут добавлены после уточнения</strong>
            <button className="text-link" onClick={() => openLead()}>Проверить форму заявки <ArrowUpRight size={18} aria-hidden="true" /></button>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 · Демонстрационный макет</span>
          <span>Информация на странице не является публичной офертой</span>
        </div>
      </footer>

      <div className="mobile-cta">
        <button className="button button-accent" onClick={() => openLead()}><PhoneCall size={18} aria-hidden="true" /> Вызвать специалиста</button>
      </div>

      <Dialog.Root open={leadOpen} onOpenChange={setLeadOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog-content" aria-describedby="lead-description">
            <Dialog.Close className="dialog-close" aria-label="Закрыть форму"><X size={22} /></Dialog.Close>
            <span className="section-label">Заявка специалисту</span>
            <Dialog.Title>Расскажите о вашем объекте</Dialog.Title>
            <Dialog.Description id="lead-description">В рабочей версии заявка поступит ответственному специалисту.</Dialog.Description>
            <LeadForm key={`${leadTopic}-${leadOpen}`} topic={leadTopic} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="menu-content" aria-describedby={undefined}>
            <div className="menu-top">
              <Dialog.Title>Навигация</Dialog.Title>
              <Dialog.Close className="dialog-close" aria-label="Закрыть меню"><X size={24} /></Dialog.Close>
            </div>
            <nav className="mobile-nav" aria-label="Мобильная навигация">
              {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={20} aria-hidden="true" /></a>)}
            </nav>
            <button className="button button-accent" onClick={() => { setMenuOpen(false); openLead() }}>Обсудить объект <ArrowRight size={19} aria-hidden="true" /></button>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}
