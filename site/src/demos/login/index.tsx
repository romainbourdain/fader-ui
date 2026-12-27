import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Dialog,
  DotMatrix,
  Field,
  FlipClock,
  Input,
  Kbd,
  Label,
  Led,
  OtpInput,
  Progress,
  Spinner,
  Switch,
  Tabs,
  Toast,
  Toggle,
  TubeDigits,
} from 'fader-ui';
import type { LedTone, ProgressTone } from 'fader-ui';
import { useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from 'react';
import type { DemoMeta } from '../registry.ts';
import './login.css';

export const meta: DemoMeta = {
  title: 'Login',
  description: 'The sign-in screen of a made-up studio app: a password, a one-time code, a new account and a password reset, all kept in the page.',
  order: 3,
};

// Mossline is a made-up product. Nothing on this page leaves the browser: every check below is a timer
// and a comparison with these constants, and what is typed lives only in React state.
const DEMO_PASSWORD = 'mixdown';
const CHECK_MS = 1200;
const CODE_LENGTH = 6;
// One step title is mounted at a time; the card names itself after it (see the card below).
const STEP_TITLE_ID = 'login-demo-step-title';
const CODE_CAPTION_ID = 'login-demo-code-caption';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Step = 'auth' | 'code' | 'done';
type Mode = 'signin' | 'signup';
type Light = 'waiting' | 'checking' | 'wrong' | 'ok';

function newCode(previous = ''): string {
  let code = previous;
  while (code === previous) code = String(Math.floor(Math.random() * 10 ** CODE_LENGTH)).padStart(CODE_LENGTH, '0');
  return code;
}

function clockText(date: Date): string {
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function greeting(hour: number): string {
  if (hour < 5) return 'Late session';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good day';
  return 'Good evening';
}

function emailError(value: string): string | null {
  if (!value.trim()) return 'Enter your email address.';
  if (!EMAIL_PATTERN.test(value.trim())) return 'Enter an email address like name@example.com.';
  return null;
}

const strengthWords = ['Not set', 'Weak', 'Fair', 'Good', 'Strong'] as const;

/** A rough score from 0 to 4: length first, then a mix of cases, digits and symbols. */
function strength(password: string): number {
  if (!password) return 0;
  let score = 1;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1;
  // Under eight characters a password is weak whatever it mixes, and only twelve or more can be strong.
  if (password.length < 8) return 1;
  return Math.min(score, password.length >= 12 ? 4 : 3);
}

/** Runs `done` after the fake check; `cancel` drops a pending one, and leaving the page cancels it too. */
function useCheck(): [boolean, (done: () => void) => void, () => void] {
  const [busy, setBusy] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const run = (done: () => void) => {
    setBusy(true);
    timer.current = window.setTimeout(() => {
      setBusy(false);
      done();
    }, CHECK_MS);
  };
  const cancel = () => {
    window.clearTimeout(timer.current);
    setBusy(false);
  };
  return [busy, run, cancel];
}

/* Glyphs drawn for this page (clean-room rule 17), in the label colour. */
function EyeGlyph({ open }: { open: boolean }) {
  return (
    <svg className="login-demo-glyph" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M2 10c2-3.6 4.8-5.5 8-5.5s6 1.9 8 5.5c-2 3.6-4.8 5.5-8 5.5S4 13.6 2 10Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      {open ? null : <path d="M3.5 16.5 16.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
    </svg>
  );
}

function LogoGlyph() {
  return (
    <svg className="login-demo-logo" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="37" height="37" rx="10" fill="currentColor" opacity="0.12" />
      <rect x="1.5" y="1.5" width="37" height="37" rx="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 9v22M20 9v22M28 9v22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
      <rect x="8.5" y="21" width="7" height="4.5" rx="1.5" fill="currentColor" />
      <rect x="16.5" y="13" width="7" height="4.5" rx="1.5" fill="currentColor" />
      <rect x="24.5" y="17" width="7" height="4.5" rx="1.5" fill="currentColor" />
    </svg>
  );
}

/** A password input with a show/hide toggle beside it, for use inside a `Field.Root`. */
function SecretInput({
  value,
  onValueChange,
  autoComplete,
  inputRef,
}: {
  value: string;
  onValueChange: (value: string) => void;
  autoComplete: 'current-password' | 'new-password';
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  const [shown, setShown] = useState(false);
  return (
    <div className="login-demo-secret">
      <Input
        ref={inputRef}
        name="password"
        type={shown ? 'text' : 'password'}
        autoComplete={autoComplete}
        spellCheck={false}
        value={value}
        onValueChange={onValueChange}
        className="login-demo-grow"
      />
      {/* The visible word stays "Show": the pressed state says whether the password is shown. */}
      <Toggle pressed={shown} onPressedChange={setShown} aria-label="Show password">
        <EyeGlyph open={shown} />
        Show
      </Toggle>
    </div>
  );
}

/** The submit button: a spinner while the fake check runs. The button keeps focus while it waits. */
function SubmitButton({ busy, idle, working }: { busy: boolean; idle: string; working: string }) {
  return (
    <Button type="submit" variant="primary" disabled={busy} focusableWhenDisabled aria-busy={busy} className="login-demo-submit">
      {busy ? (
        <>
          <Spinner label={working} />
          <span aria-hidden="true">{working}</span>
        </>
      ) : (
        idle
      )}
    </Button>
  );
}

function EnterHint({ action }: { action: string }) {
  return (
    <p className="login-demo-hint">
      Press <Kbd>Enter</Kbd> to {action}
    </p>
  );
}

function ForgotPassword({ email }: { email: string }) {
  const { add } = Toast.useManager();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // The dialog is portalled out of the sign-in form in the page, but React still bubbles its submit there.
    event.stopPropagation();
    const problem = emailError(draft);
    setError(problem);
    if (problem) {
      inputRef.current?.focus();
      return;
    }
    setOpen(false);
    add({
      type: 'success',
      title: 'Reset link on its way',
      description: `If ${draft.trim()} has an account, a link will arrive in a minute. Demo: no email was sent.`,
    });
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) {
          setDraft(email);
          setError(null);
        }
      }}
    >
      <Dialog.Trigger render={<Button variant="ghost" size="sm" />}>Forgot password?</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup render={<form noValidate onSubmit={send} />} initialFocus={inputRef}>
          <Dialog.Title>Reset your password</Dialog.Title>
          <Dialog.Description>Enter the email you sign in with and we will send a link to choose a new password. In this demo, nothing is sent.</Dialog.Description>
          <Field.Root invalid={error !== null}>
            <Field.Label>Email</Field.Label>
            <Input
              ref={inputRef}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              value={draft}
              onValueChange={(value: string) => {
                setDraft(value);
                setError(null);
              }}
            />
            {error ? <Field.Error match>{error}</Field.Error> : null}
          </Field.Root>
          <Dialog.Actions>
            <Dialog.Close render={<Button />}>Cancel</Dialog.Close>
            <Button type="submit" variant="primary">
              Send link
            </Button>
          </Dialog.Actions>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

interface AuthProps {
  headingRef: RefObject<HTMLHeadingElement | null>;
  busy: boolean;
  check: (done: () => void) => void;
  onAccepted: (account: { email: string; name: string; remember: boolean }) => void;
  onWrongChange: (wrong: boolean) => void;
}

function SignInForm({ headingRef, busy, check, onAccepted, onWrongChange }: AuthProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<{ email?: string | null; password?: string | null }>({});
  const [attempts, setAttempts] = useState(0);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const next = { email: emailError(email), password: password ? null : 'Enter your password.' };
    setErrors(next);
    if (next.email) return emailRef.current?.focus();
    if (next.password) return passwordRef.current?.focus();
    check(() => {
      if (password === DEMO_PASSWORD) {
        onWrongChange(false);
        onAccepted({ email: email.trim(), name: '', remember });
        return;
      }
      setAttempts((n) => n + 1);
      onWrongChange(true);
      passwordRef.current?.focus();
      passwordRef.current?.select();
    });
  };

  return (
    <>
      <Card.Header>
        <Card.Title render={<h2 />} id={STEP_TITLE_ID} ref={headingRef} tabIndex={-1}>Welcome back</Card.Title>
        <Card.Description>Sign in to pick up your sessions where you left them.</Card.Description>
      </Card.Header>
      <form noValidate onSubmit={submit} className="login-demo-form">
        {/* Inserted on the first wrong password, then updated: `alert` is read when it appears and when it changes. */}
        {attempts > 0 ? (
          <Alert.Root tone="danger" role="alert">
            <Alert.Title>That password does not match</Alert.Title>
            <Alert.Description>
              {attempts === 1 ? 'Check it and try again.' : `${attempts} wrong attempts. Check caps lock and try again.`} In this demo the password is{' '}
              <code className="login-demo-code">{DEMO_PASSWORD}</code>.
            </Alert.Description>
          </Alert.Root>
        ) : null}
        <Field.Root invalid={Boolean(errors.email)}>
          <Field.Label>Email</Field.Label>
          <Input
            ref={emailRef}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="username"
            spellCheck={false}
            value={email}
            onValueChange={(value: string) => {
              setEmail(value);
              setErrors((e) => ({ ...e, email: null }));
            }}
          />
          {errors.email ? <Field.Error match>{errors.email}</Field.Error> : null}
        </Field.Root>
        <Field.Root invalid={Boolean(errors.password)}>
          <Field.Label>Password</Field.Label>
          <SecretInput
            inputRef={passwordRef}
            autoComplete="current-password"
            value={password}
            onValueChange={(value) => {
              setPassword(value);
              setErrors((e) => ({ ...e, password: null }));
            }}
          />
          {errors.password ? <Field.Error match>{errors.password}</Field.Error> : null}
        </Field.Root>
        <div className="login-demo-row">
          <Label className="login-demo-check">
            <Checkbox name="remember" checked={remember} onCheckedChange={setRemember} />
            Remember this device
          </Label>
          <ForgotPassword email={email} />
        </div>
        <SubmitButton busy={busy} idle="Sign in" working="Checking" />
        <EnterHint action="sign in" />
      </form>
    </>
  );
}

function SignUpForm({ headingRef, busy, check, onAccepted }: AuthProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ name?: string | null; email?: string | null; password?: string | null }>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const score = strength(password);
  const tone: ProgressTone = score >= 3 ? 'teal' : 'orange';

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const next = {
      name: name.trim() ? null : 'Enter your name.',
      email: emailError(email),
      password: password.length >= 8 ? null : 'Use at least 8 characters.',
    };
    setErrors(next);
    if (next.name) return nameRef.current?.focus();
    if (next.email) return emailRef.current?.focus();
    if (next.password) return passwordRef.current?.focus();
    check(() => onAccepted({ email: email.trim(), name: name.trim(), remember: false }));
  };

  return (
    <>
      <Card.Header>
        <Card.Title render={<h2 />} id={STEP_TITLE_ID} ref={headingRef} tabIndex={-1}>Create your account</Card.Title>
        <Card.Description>One minute, then a code to confirm your email.</Card.Description>
      </Card.Header>
      <form noValidate onSubmit={submit} className="login-demo-form">
        <Field.Root invalid={Boolean(errors.name)}>
          <Field.Label>Name</Field.Label>
          <Input
            ref={nameRef}
            name="name"
            autoComplete="name"
            value={name}
            onValueChange={(value: string) => {
              setName(value);
              setErrors((e) => ({ ...e, name: null }));
            }}
          />
          {errors.name ? <Field.Error match>{errors.name}</Field.Error> : null}
        </Field.Root>
        <Field.Root invalid={Boolean(errors.email)}>
          <Field.Label>Email</Field.Label>
          <Input
            ref={emailRef}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            value={email}
            onValueChange={(value: string) => {
              setEmail(value);
              setErrors((e) => ({ ...e, email: null }));
            }}
          />
          {errors.email ? <Field.Error match>{errors.email}</Field.Error> : null}
        </Field.Root>
        <Field.Root invalid={Boolean(errors.password)}>
          <Field.Label>Password</Field.Label>
          <SecretInput
            inputRef={passwordRef}
            autoComplete="new-password"
            value={password}
            onValueChange={(value) => {
              setPassword(value);
              setErrors((e) => ({ ...e, password: null }));
            }}
          />
          <Field.Description>At least 8 characters. Length helps most; mixed case, digits and symbols help too.</Field.Description>
          {errors.password ? <Field.Error match>{errors.password}</Field.Error> : null}
        </Field.Root>
        {/* The strength is said in words (the readout and the bar's value text), never by the fill's colour alone. */}
        <Progress.Root value={score * 25} formatValue={(value) => strengthWords[Math.round(value / 25)] ?? ''} tone={tone}>
          <Progress.Label>Password strength</Progress.Label>
          <Progress.Value />
          <Progress.Track>
            <Progress.Indicator />
          </Progress.Track>
        </Progress.Root>
        <SubmitButton busy={busy} idle="Create account" working="Creating" />
        <EnterHint action="continue" />
      </form>
    </>
  );
}

function CodeStep({
  headingRef,
  email,
  code,
  busy,
  check,
  onVerified,
  onNewCode,
  onBack,
  onWrongChange,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  email: string;
  code: string;
  busy: boolean;
  check: (done: () => void) => void;
  onVerified: () => void;
  onNewCode: () => void;
  onBack: () => void;
  onWrongChange: (wrong: boolean) => void;
}) {
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const firstBox = useRef<HTMLInputElement>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    if (value.length < CODE_LENGTH) {
      setError(`Enter all ${CODE_LENGTH} digits.`);
      firstBox.current?.focus();
      return;
    }
    setError(null);
    check(() => {
      if (value === code) {
        onWrongChange(false);
        onVerified();
        return;
      }
      onWrongChange(true);
      setError('That code does not match the one on the display. Check it and try again.');
      firstBox.current?.focus();
    });
  };

  return (
    <>
      <Card.Header>
        <Card.Title render={<h2 />} id={STEP_TITLE_ID} ref={headingRef} tabIndex={-1}>Enter the code</Card.Title>
        <Card.Description>
          A real app would send a {CODE_LENGTH}-digit code to <strong className="login-demo-break">{email}</strong>. In this demo nothing is sent: the code
          lights up on the display below.
        </Card.Description>
      </Card.Header>
      <div className="login-demo-token">
        {/* Named by its caption, so "Demo code" is read once; a new code is read out after "Send a new code". */}
        <TubeDigits
          value={code}
          valueText={code.split('').join(' ')}
          aria-labelledby={CODE_CAPTION_ID}
          announce="polite"
          className="login-demo-tubes"
        />
        <span id={CODE_CAPTION_ID} className="login-demo-caption">
          Demo code
        </span>
      </div>
      <form noValidate onSubmit={submit} className="login-demo-form">
        <Field.Root invalid={error !== null}>
          <Field.Label>Verification code</Field.Label>
          <OtpInput.Root
            length={CODE_LENGTH}
            value={value}
            onValueChange={(next) => {
              setValue(next);
              setError(null);
            }}
          >
            {Array.from({ length: CODE_LENGTH }, (_, index) => (
              <OtpInput.Input key={index} ref={index === 0 ? firstBox : undefined} />
            ))}
          </OtpInput.Root>
          <Field.Description>Type or paste the six digits.</Field.Description>
          {/* Focus stays in the boxes, which are described only through their group: `alert` reads the message out. */}
          {error ? (
            <Field.Error match role="alert">
              {error}
            </Field.Error>
          ) : null}
        </Field.Root>
        <SubmitButton busy={busy} idle="Verify" working="Verifying" />
        <div className="login-demo-row">
          {/* Both wait for a running check: it was started with the current code and account. */}
          <Button
            variant="ghost"
            size="sm"
            disabled={busy}
            onClick={() => {
              setValue('');
              setError(null);
              onWrongChange(false);
              onNewCode();
            }}
          >
            Send a new code
          </Button>
          <Button variant="ghost" size="sm" disabled={busy} onClick={onBack}>
            Change account
          </Button>
        </div>
      </form>
    </>
  );
}

function DoneStep({
  headingRef,
  account,
  onSignOut,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  account: { email: string; name: string; remember: boolean };
  onSignOut: () => void;
}) {
  return (
    <>
      <Card.Header>
        <Card.Title render={<h2 />} id={STEP_TITLE_ID} ref={headingRef} tabIndex={-1}>{account.name ? `You are in, ${account.name}` : 'You are in'}</Card.Title>
        <Card.Description>
          Signed in as <strong className="login-demo-break">{account.email}</strong>.
        </Card.Description>
      </Card.Header>
      <Alert.Root tone="success">
        <Alert.Title>Signed in</Alert.Title>
        <Alert.Description>
          A real app would open your sessions now. This demo sent nothing and kept nothing
          {account.remember ? '; with “Remember this device” it would keep you signed in here.' : '.'}
        </Alert.Description>
      </Alert.Root>
      <Button onClick={onSignOut} className="login-demo-submit">
        Sign out and start again
      </Button>
    </>
  );
}

function StatusRow({ name, light, words }: { name: string; light: Light | 'on'; words: Record<Light | 'on', string> }) {
  const tones: Record<Light | 'on', LedTone> = { on: 'on', waiting: 'on', checking: 'warning', wrong: 'danger', ok: 'success' };
  return (
    <li className="login-demo-status" data-light={light}>
      {/* The light is decorative: its meaning is the visible name and state beside it. */}
      <Led lit={light !== 'waiting'} tone={tones[light]} activity={light === 'checking' ? 'pulse' : undefined} />
      <span className="login-demo-status-name">{name}</span>
      <span className="login-demo-status-word">{words[light]}</span>
    </li>
  );
}

function Console({ step, mode, passwordLight, codeLight }: { step: Step; mode: Mode; passwordLight: Light; codeLight: Light }) {
  const [now, setNow] = useState(() => new Date());
  const [running, setRunning] = useState(true);

  // The clock updates itself, so the switch beside it can hold it (WCAG 2.2.2).
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const status =
    step === 'done'
      ? 'Signed in'
      : step === 'code'
        ? codeLight === 'checking'
          ? 'Checking'
          : codeLight === 'wrong'
            ? 'Wrong code'
            : 'Enter code'
        : passwordLight === 'checking'
          ? mode === 'signup'
            ? 'Creating'
            : 'Checking'
          : passwordLight === 'wrong'
            ? 'Try again'
            : mode === 'signup'
              ? 'New account'
              : 'Sign in';

  const passwordWords: Record<Light | 'on', string> =
    mode === 'signup' && step === 'auth'
      ? { on: 'On', waiting: 'Not set', checking: 'Saving', wrong: 'Refused', ok: 'Set' }
      : { on: 'On', waiting: 'Waiting', checking: 'Checking', wrong: 'Wrong', ok: 'Accepted' };

  return (
    <Card.Root variant="module" tone="ink" render={<section />} className="login-demo-console">
      <Card.Header>
        <Card.Title render={<h2 />}>Console</Card.Title>
        <Card.Aside>
          <Led lit tone={step === 'done' ? 'success' : 'on'} label={step === 'done' ? 'Session: open' : 'Power: on'} />
        </Card.Aside>
      </Card.Header>
      <Card.Body className="login-demo-console-body">
        {/* The same words are in the status list and the form, so the screen is decorative. */}
        <DotMatrix decorative columns={72} rows={21} text={`${greeting(now.getHours())}\n${status}`} className="login-demo-matrix" />
        <ul className="login-demo-statuses" aria-label="Sign-in status">
          <StatusRow name="Power" light="on" words={{ on: 'On', waiting: 'Off', checking: '', wrong: '', ok: '' }} />
          <StatusRow name="Password" light={passwordLight} words={passwordWords} />
          <StatusRow name="Code" light={codeLight} words={{ on: 'On', waiting: 'Waiting', checking: 'Checking', wrong: 'Wrong', ok: 'Verified' }} />
        </ul>
        <div className="login-demo-clock">
          <FlipClock value={clockText(now)} label="Local time" className="login-demo-flaps" />
          <Label className="login-demo-check">
            <Switch checked={running} onCheckedChange={setRunning} light />
            Run clock
          </Label>
        </div>
      </Card.Body>
      <Card.Footer>
        <strong>ML-1</strong>
        <span>Desk unit, demo build</span>
      </Card.Footer>
    </Card.Root>
  );
}

function LoginPage() {
  const [step, setStep] = useState<Step>('auth');
  const [mode, setMode] = useState<Mode>('signin');
  const [account, setAccount] = useState({ email: '', name: '', remember: false });
  const [code, setCode] = useState('');
  const [wrong, setWrong] = useState(false);
  const [busy, check, cancelCheck] = useCheck();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shownStep = useRef(step);
  const { add } = Toast.useManager();

  // A new step replaces the card's content: move focus to its heading so keyboard and screen reader users start there.
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  const passwordLight: Light = step !== 'auth' ? 'ok' : busy ? 'checking' : wrong ? 'wrong' : 'waiting';
  const codeLight: Light = step === 'done' ? 'ok' : step === 'code' ? (busy ? 'checking' : wrong ? 'wrong' : 'waiting') : 'waiting';

  const accepted = (next: typeof account) => {
    setAccount(next);
    setCode(newCode());
    setWrong(false);
    setStep('code');
  };

  const restart = () => {
    // Forget everything typed: the forms remount empty. A pending check would act on what was just forgotten.
    cancelCheck();
    setAccount({ email: '', name: '', remember: false });
    setCode('');
    setWrong(false);
    setMode('signin');
    setStep('auth');
  };

  const authProps = { headingRef, busy, check, onAccepted: accepted, onWrongChange: setWrong };

  let card: ReactNode;
  if (step === 'auth') {
    card = (
      <Tabs.Root
        value={mode}
        onValueChange={(value: Mode) => {
          setMode(value);
          setWrong(false);
        }}
        className="login-demo-tabs"
      >
        <Tabs.List aria-label="Account">
          <Tabs.Tab value="signin" disabled={busy}>
            Sign in
          </Tabs.Tab>
          <Tabs.Tab value="signup" disabled={busy}>
            Create account
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="signin" className="login-demo-panel">
          <SignInForm {...authProps} />
        </Tabs.Panel>
        <Tabs.Panel value="signup" className="login-demo-panel">
          <SignUpForm {...authProps} />
        </Tabs.Panel>
      </Tabs.Root>
    );
  } else if (step === 'code') {
    card = (
      <CodeStep
        headingRef={headingRef}
        email={account.email}
        code={code}
        busy={busy}
        check={check}
        onVerified={() => setStep('done')}
        onNewCode={() => {
          setCode((previous) => newCode(previous));
          add({ title: 'New code on the display', description: 'The old code no longer works.' });
        }}
        onBack={restart}
        onWrongChange={setWrong}
      />
    );
  } else {
    card = <DoneStep headingRef={headingRef} account={account} onSignOut={restart} />;
  }

  return (
    <main id="main" tabIndex={-1} className="login-demo">
      <div className="login-demo-shell">
        <header className="login-demo-brand">
          <LogoGlyph />
          <div className="login-demo-brand-text">
            <h1 className="login-demo-title">Mossline</h1>
            <p className="login-demo-tagline">The session desk for small studios</p>
          </div>
          <Badge tone="lilac">Demo</Badge>
        </header>
        <div className="login-demo-grid">
          <Console step={step} mode={mode} passwordLight={passwordLight} codeLight={codeLight} />
          {/* Named explicitly: when the tabs swap one title for another, the card can lose the name it takes from its Title. */}
          <Card.Root render={<section />} aria-labelledby={STEP_TITLE_ID} className="login-demo-card">
            {card}
          </Card.Root>
        </div>
        <footer className="login-demo-note">
          <p>
            <strong>Demo — nothing is sent.</strong> Mossline is made up. This page runs only in your browser and forgets what you type when you leave or sign
            out. Sign in with any email and the password <code className="login-demo-code">{DEMO_PASSWORD}</code>.
          </p>
        </footer>
      </div>
    </main>
  );
}

export default function LoginDemo() {
  return (
    <Toast.Provider>
      <LoginPage />
      <Toast.Portal>
        <Toast.Viewport>
          <Toasts />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

function Toasts() {
  const { toasts } = Toast.useManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Title />
      <Toast.Description />
      <Toast.Close />
    </Toast.Root>
  ));
}
