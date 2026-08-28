import { useState, type FormEvent, type ReactNode } from 'react'
import {
  Activity,
  Apple,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Dumbbell,
  Eye,
  EyeOff,
  Globe2,
  HeartPulse,
  Home as HomeIcon,
  Leaf,
  LockKeyhole,
  Mail,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
  UtensilsCrossed,
  WalletCards,
  type LucideIcon,
} from 'lucide-react'
import './App.css'

type OnboardingStep = 'welcome' | 'language' | 'account' | 'personalize'
type GoalId = 'health' | 'fitness' | 'lifestyle' | 'budget'

const onboardingSteps: OnboardingStep[] = ['welcome', 'language', 'account', 'personalize']

const storyContent: Record<
  OnboardingStep,
  { eyebrow: string; title: string; description: string }
> = {
  welcome: {
    eyebrow: 'Your everyday wellness companion',
    title: 'Make healthy choices feel simple.',
    description:
      'Bring nutrition, movement, daily routines, and spending into one clear plan that fits real life.',
  },
  language: {
    eyebrow: 'Made to feel familiar',
    title: 'Sumi speaks your language.',
    description:
      'Choose the language you are most comfortable with. You can change this anytime in your account.',
  },
  account: {
    eyebrow: 'One plan, always with you',
    title: 'Keep your progress in sync.',
    description:
      'Create a secure account to save preferences and move easily between desktop and mobile.',
  },
  personalize: {
    eyebrow: 'A plan that starts with you',
    title: 'Focus on what matters now.',
    description:
      'Pick one or more goals and Sumi will shape your home view around the guidance you need most.',
  },
}

const languages = [
  { name: 'English', detail: 'English', short: 'EN' },
  { name: 'Español', detail: 'Spanish', short: 'ES' },
  { name: 'Français', detail: 'French', short: 'FR' },
]

const goals: Array<{
  id: GoalId
  title: string
  description: string
  icon: LucideIcon
  tone: string
}> = [
  {
    id: 'health',
    title: 'Health',
    description: 'Build heart-smart and balanced routines.',
    icon: HeartPulse,
    tone: 'mint',
  },
  {
    id: 'fitness',
    title: 'Fitness',
    description: 'Fuel movement, strength, and recovery.',
    icon: Dumbbell,
    tone: 'violet',
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle',
    description: 'Make everyday habits easier to sustain.',
    icon: Sparkles,
    tone: 'peach',
  },
  {
    id: 'budget',
    title: 'Budget',
    description: 'Eat well while keeping costs in view.',
    icon: CircleDollarSign,
    tone: 'lime',
  },
]

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand${compact ? ' brand--compact' : ''}`} aria-label="Sumi">
      <span className="brand__mark" aria-hidden="true">
        <Leaf size={compact ? 17 : 20} strokeWidth={2.5} />
      </span>
      <span className="brand__name">sumi</span>
    </div>
  )
}

function Progress({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="progress" aria-label={`Onboarding step ${activeIndex + 1} of 4`}>
      <span className="progress__label">
        {String(activeIndex + 1).padStart(2, '0')} / 04
      </span>
      <div className="progress__track" aria-hidden="true">
        {onboardingSteps.map((step, index) => (
          <span
            className={`progress__segment${index <= activeIndex ? ' is-active' : ''}`}
            key={step}
          />
        ))}
      </div>
    </div>
  )
}

function StoryPanel({ step, activeIndex }: { step: OnboardingStep; activeIndex: number }) {
  const content = storyContent[step]

  return (
    <aside className="story-panel">
      <Brand />
      <div className="story-panel__content">
        <div className="wellness-orbit" aria-hidden="true">
          <span className="orbit orbit--one" />
          <span className="orbit orbit--two" />
          <span className="orbit__center"><Leaf size={38} strokeWidth={1.8} /></span>
          <span className="orbit__badge orbit__badge--heart"><HeartPulse size={20} /></span>
          <span className="orbit__badge orbit__badge--food"><UtensilsCrossed size={19} /></span>
          <span className="orbit__badge orbit__badge--budget"><WalletCards size={19} /></span>
        </div>
        <p className="eyebrow">{content.eyebrow}</p>
        <h2>{content.title}</h2>
        <p className="story-panel__description">{content.description}</p>
      </div>
      <Progress activeIndex={activeIndex} />
    </aside>
  )
}

function OnboardingShell({
  step,
  activeIndex,
  onBack,
  children,
}: {
  step: OnboardingStep
  activeIndex: number
  onBack?: () => void
  children: ReactNode
}) {
  return (
    <main className="onboarding-shell">
      <StoryPanel step={step} activeIndex={activeIndex} />
      <section className="onboarding-form-panel">
        <div className="mobile-onboarding-header">
          <Brand compact />
          <Progress activeIndex={activeIndex} />
        </div>
        {onBack ? (
          <button className="back-button" type="button" onClick={onBack}>
            <ArrowLeft size={18} /> Back
          </button>
        ) : (
          <span className="back-button-placeholder" aria-hidden="true" />
        )}
        <div className="onboarding-form-panel__content">{children}</div>
        <p className="privacy-note">
          <ShieldCheck size={15} aria-hidden="true" />
          Your preferences stay private and can be updated anytime.
        </p>
      </section>
    </main>
  )
}

function WelcomeScreen({ onNext }: { onNext: () => void }) {
  return (
    <div className="form-intro form-intro--welcome">
      <span className="welcome-icon" aria-hidden="true"><Sparkles size={30} /></span>
      <p className="section-kicker">Welcome to Sumi</p>
      <h1>Your whole day, in balance.</h1>
      <p className="form-intro__copy">
        A thoughtful place for everyday nutrition, movement, wellness, and food costs—without the noise.
      </p>
      <button className="primary-button primary-button--large" type="button" onClick={onNext}>
        Start my journey <ArrowRight size={19} />
      </button>
      <p className="sign-in-copy">
        Already have an account? <button type="button">Sign in</button>
      </p>
    </div>
  )
}

function LanguageScreen({
  language,
  setLanguage,
  onNext,
}: {
  language: string
  setLanguage: (language: string) => void
  onNext: () => void
}) {
  return (
    <div className="form-intro">
      <p className="section-kicker">Language</p>
      <h1>How should Sumi speak to you?</h1>
      <p className="form-intro__copy">Choose your preferred language for guidance and recipes.</p>
      <div className="language-list" role="radiogroup" aria-label="Preferred language">
        {languages.map((option) => {
          const selected = option.name === language
          return (
            <button
              className={`language-option${selected ? ' is-selected' : ''}`}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setLanguage(option.name)}
              key={option.name}
            >
              <span className="language-option__short">{option.short}</span>
              <span className="language-option__copy">
                <strong>{option.name}</strong><small>{option.detail}</small>
              </span>
              <span className="selection-indicator" aria-hidden="true">
                {selected && <Check size={15} strokeWidth={3} />}
              </span>
            </button>
          )
        })}
      </div>
      <button className="primary-button" type="button" onClick={onNext}>
        Continue <ArrowRight size={18} />
      </button>
    </div>
  )
}

function AccountScreen({ onNext }: { onNext: () => void }) {
  const [showPassword, setShowPassword] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onNext()
  }

  return (
    <div className="form-intro">
      <p className="section-kicker">Your account</p>
      <h1>Save your Sumi plan.</h1>
      <p className="form-intro__copy">Create a free account to keep everything synced.</p>
      <div className="social-buttons">
        <button className="social-button" type="button" onClick={onNext}>
          <span className="google-mark" aria-hidden="true">G</span> Continue with Google
        </button>
        <button className="social-button" type="button" onClick={onNext}>
          <Apple size={20} fill="currentColor" aria-hidden="true" /> Continue with Apple
        </button>
      </div>
      <div className="divider"><span>or use email</span></div>
      <form className="account-form" onSubmit={submit} noValidate>
        <label>
          <span>Email address</span>
          <span className="input-shell">
            <Mail size={18} aria-hidden="true" />
            <input type="email" autoComplete="email" placeholder="you@example.com" />
          </span>
        </label>
        <label>
          <span>Password</span>
          <span className="input-shell">
            <LockKeyhole size={18} aria-hidden="true" />
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="At least 8 characters"
            />
            <button
              className="input-action"
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((current) => !current)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </span>
        </label>
        <button className="primary-button" type="submit">
          Create free account <ArrowRight size={18} />
        </button>
      </form>
      <p className="terms-copy">By continuing, you agree to Sumi’s Terms and Privacy Policy.</p>
    </div>
  )
}

function PersonalizeScreen({
  selectedGoals,
  toggleGoal,
  onNext,
}: {
  selectedGoals: GoalId[]
  toggleGoal: (goal: GoalId) => void
  onNext: () => void
}) {
  return (
    <div className="form-intro">
      <p className="section-kicker">Personalize Sumi</p>
      <h1>What would you like to focus on?</h1>
      <p className="form-intro__copy">Choose as many as you like. Your plan can grow with you.</p>
      <div className="goal-grid" aria-label="Wellness goals">
        {goals.map((goal) => {
          const selected = selectedGoals.includes(goal.id)
          const Icon = goal.icon
          return (
            <button
              className={`goal-card goal-card--${goal.tone}${selected ? ' is-selected' : ''}`}
              type="button"
              aria-pressed={selected}
              onClick={() => toggleGoal(goal.id)}
              key={goal.id}
            >
              <span className="goal-card__top">
                <span className="goal-card__icon"><Icon size={21} /></span>
                <span className="selection-indicator" aria-hidden="true">
                  {selected && <Check size={15} strokeWidth={3} />}
                </span>
              </span>
              <strong>{goal.title}</strong>
              <small>{goal.description}</small>
            </button>
          )
        })}
      </div>
      <button
        className="primary-button"
        type="button"
        onClick={onNext}
        disabled={selectedGoals.length === 0}
      >
        Build my Sumi home <ArrowRight size={18} />
      </button>
      <p className="terms-copy terms-copy--center">You can update these choices anytime.</p>
    </div>
  )
}

const navigation = [
  { label: 'Home', icon: HomeIcon },
  { label: 'Activity', icon: Activity },
  { label: 'Discover', icon: Search },
  { label: 'Library', icon: BookOpen },
]

function Dashboard({ onRestart }: { onRestart: () => void }) {
  const today = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date())

  return (
    <main className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <Brand />
        <nav className="dashboard-nav" aria-label="Primary navigation">
          {navigation.map(({ label, icon: Icon }, index) => (
            <button className={index === 0 ? 'is-active' : ''} type="button" key={label}>
              <Icon size={19} /> {label}
            </button>
          ))}
        </nav>
        <div className="sidebar-help">
          <span><Leaf size={19} /></span>
          <strong>Keep growing</strong>
          <p>Small choices add up to meaningful change.</p>
        </div>
        <button className="profile-summary" type="button" onClick={onRestart} title="Restart onboarding">
          <span className="avatar">MV</span>
          <span><strong>Maya V.</strong><small>Personal plan</small></span>
          <ChevronRight size={17} />
        </button>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-header">
          <div className="dashboard-header__mobile-brand"><Brand compact /></div>
          <div>
            <p>{today}</p>
            <h1>Good morning, Maya</h1>
          </div>
          <div className="dashboard-actions">
            <button className="language-menu" type="button">
              <Globe2 size={17} /> EN <ChevronDown size={15} />
            </button>
            <button className="header-avatar" type="button" aria-label="Open profile">MV</button>
          </div>
        </header>

        <section className="balance-card">
          <div className="balance-card__copy">
            <span className="balance-card__eyebrow"><HeartPulse size={16} /> Heart health plan</span>
            <h2>Your day is balanced.</h2>
            <p>Stay steady and heart smart. You have two simple actions left today.</p>
            <button type="button">View today’s plan <ArrowRight size={17} /></button>
          </div>
          <div className="score-ring" aria-label="Daily score 82 out of 100">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle className="score-ring__track" cx="60" cy="60" r="52" />
              <circle className="score-ring__value" cx="60" cy="60" r="52" />
            </svg>
            <div><strong>82</strong><span>Daily score</span></div>
          </div>
          <span className="balance-card__leaf balance-card__leaf--one" aria-hidden="true" />
          <span className="balance-card__leaf balance-card__leaf--two" aria-hidden="true" />
        </section>

        <section className="section-heading">
          <div><p>At a glance</p><h2>Today’s nutrition</h2></div>
          <button type="button">View details <ChevronRight size={17} /></button>
        </section>
        <section className="metric-grid" aria-label="Daily nutrition metrics">
          <MetricCard icon={UtensilsCrossed} label="Calories" value="1,420" target="of 1,900 kcal" progress={75} tone="green" />
          <MetricCard icon={Dumbbell} label="Protein" value="74 g" target="of 105 g" progress={70} tone="violet" />
          <MetricCard icon={Leaf} label="Fiber" value="24 g" target="of 30 g" progress={80} tone="peach" />
        </section>

        <section className="dashboard-columns">
          <article className="content-card meals-card">
            <header>
              <div><p>Meal plan</p><h2>Up next</h2></div>
              <button type="button">See all</button>
            </header>
            <div className="meal-list">
              <MealRow icon={Leaf} tone="lime" time="8:30 AM" title="Berry oat power bowl" meta="410 kcal · 18g protein" cost="$3.80" />
              <MealRow icon={UtensilsCrossed} tone="peach" time="1:00 PM" title="Lemon herb salmon plate" meta="560 kcal · 36g protein" cost="$8.25" />
            </div>
            <button className="add-meal" type="button"><Plus size={17} /> Add a meal</button>
          </article>

          <article className="content-card budget-card">
            <header>
              <div><p>Food budget</p><h2>This week</h2></div>
              <span className="budget-icon"><WalletCards size={20} /></span>
            </header>
            <div className="budget-total"><strong>$48.60</strong><span>of $75 planned</span></div>
            <div className="budget-bar"><span /></div>
            <div className="budget-note">
              <span><BarChart3 size={18} /></span>
              <p><strong>$6.40 under pace</strong><small>You’re spending thoughtfully this week.</small></p>
            </div>
            <button type="button">Open budget <ArrowRight size={17} /></button>
          </article>
        </section>

        <p className="medical-disclaimer">
          Sumi provides educational nutrition guidance and does not replace advice from a qualified healthcare professional.
        </p>
      </section>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {[navigation[1], navigation[2], navigation[0], navigation[3], { label: 'Account', icon: UserRound }].map(
          ({ label, icon: Icon }) => (
            <button className={label === 'Home' ? 'is-active' : ''} type="button" key={label}>
              <Icon size={20} /><span>{label}</span>
            </button>
          ),
        )}
      </nav>
    </main>
  )
}

function MetricCard({
  icon: Icon,
  label,
  value,
  target,
  progress,
  tone,
}: {
  icon: LucideIcon
  label: string
  value: string
  target: string
  progress: number
  tone: string
}) {
  return (
    <article className={`metric-card metric-card--${tone}`}>
      <div className="metric-card__top"><span><Icon size={19} /></span><small>{label}</small></div>
      <strong>{value}</strong><p>{target}</p>
      <div className="metric-card__bar"><span style={{ width: `${progress}%` }} /></div>
    </article>
  )
}

function MealRow({
  icon: Icon,
  tone,
  time,
  title,
  meta,
  cost,
}: {
  icon: LucideIcon
  tone: string
  time: string
  title: string
  meta: string
  cost: string
}) {
  return (
    <div className="meal-row">
      <span className={`meal-row__visual meal-row__visual--${tone}`}><Icon size={23} /></span>
      <div className="meal-row__copy">
        <span><Clock3 size={13} /> {time}</span><strong>{title}</strong><small>{meta}</small>
      </div>
      <span className="meal-row__cost">{cost}</span>
    </div>
  )
}

function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [onboardingComplete, setOnboardingComplete] = useState(false)
  const [language, setLanguage] = useState('English')
  const [selectedGoals, setSelectedGoals] = useState<GoalId[]>(['health', 'budget'])

  const next = () => {
    if (activeIndex === onboardingSteps.length - 1) {
      setOnboardingComplete(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    setActiveIndex((current) => Math.min(current + 1, onboardingSteps.length - 1))
  }

  const back = () => setActiveIndex((current) => Math.max(current - 1, 0))
  const toggleGoal = (goal: GoalId) => {
    setSelectedGoals((current) =>
      current.includes(goal) ? current.filter((item) => item !== goal) : [...current, goal],
    )
  }
  const restart = () => {
    setOnboardingComplete(false)
    setActiveIndex(0)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (onboardingComplete) return <Dashboard onRestart={restart} />

  const step = onboardingSteps[activeIndex]
  return (
    <OnboardingShell step={step} activeIndex={activeIndex} onBack={activeIndex > 0 ? back : undefined}>
      {step === 'welcome' && <WelcomeScreen onNext={next} />}
      {step === 'language' && <LanguageScreen language={language} setLanguage={setLanguage} onNext={next} />}
      {step === 'account' && <AccountScreen onNext={next} />}
      {step === 'personalize' && (
        <PersonalizeScreen selectedGoals={selectedGoals} toggleGoal={toggleGoal} onNext={next} />
      )}
    </OnboardingShell>
  )
}

export default App
