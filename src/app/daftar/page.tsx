'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useTranslation } from '@/lib/i18n'
import { useAuth } from '@/lib/auth-context'
import {
  registerStep1Schema,
  registerStep2Schema,
  registerStep3Schema,
} from '@/lib/validations'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { UserPlus, User, CreditCard, Check } from 'lucide-react'

const TOTAL_STEPS = 3

const STEP_CONFIG = [
  { icon: UserPlus, name: 'Informasi Akun' },
  { icon: User, name: 'Data Pribadi' },
  { icon: CreditCard, name: 'Verifikasi KKS' },
]

export default function RegisterPage() {
  const { t } = useTranslation()
  const { register } = useAuth()
  const router = useRouter()

  const [step, setStep] = useState(1)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serverError, setServerError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Step 1
  const [phoneNumber, setPhoneNumber] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // Step 2
  const [nik, setNik] = useState('')
  const [fullName, setFullName] = useState('')
  const [address, setAddress] = useState('')

  // Step 3
  const [kksCardNumber, setKksCardNumber] = useState('')

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function parseErrors(result: any): Record<string, string> {
    if (result.success) return {}
    const fieldErrors: Record<string, string> = {}
    for (const issue of result.error.issues) {
      const key = String(issue.path[0])
      if (!fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return fieldErrors
  }

  function handleNext() {
    setErrors({})
    setServerError('')

    if (step === 1) {
      const result = registerStep1Schema.safeParse({ phoneNumber, email, password, confirmPassword })
      const fieldErrors = parseErrors(result)
      if (Object.keys(fieldErrors).length > 0) { setErrors(fieldErrors); return }
      setStep(2)
    } else if (step === 2) {
      const result = registerStep2Schema.safeParse({ nik, fullName, address })
      const fieldErrors = parseErrors(result)
      if (Object.keys(fieldErrors).length > 0) { setErrors(fieldErrors); return }
      setStep(3)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErrors({})
    setServerError('')

    if (step < TOTAL_STEPS) { handleNext(); return }

    const result = registerStep3Schema.safeParse({ kksCardNumber })
    const fieldErrors = parseErrors(result)
    if (Object.keys(fieldErrors).length > 0) { setErrors(fieldErrors); return }

    setIsLoading(true)
    try {
      const res = await register({
        phoneNumber, email, password, nik, fullName, address, kksCardNumber,
      })
      if (res.success) {
        toast.success(t('auth.registerSuccess'))
        router.push('/dashboard')
      } else {
        toast.error(res.error || t('auth.registerFailed'))
        setServerError(res.error || t('errors.general'))
      }
    } catch {
      toast.error(t('errors.networkError'))
      setServerError(t('errors.networkError'))
    } finally {
      setIsLoading(false)
    }
  }

  function renderField(
    id: string, label: string, value: string,
    onChange: (v: string) => void,
    opts?: { type?: string; placeholder?: string; help?: string },
  ) {
    return (
      <div className="flex flex-col gap-2" key={id}>
        <Label htmlFor={id}>{label}</Label>
        <Input
          id={id}
          type={opts?.type || 'text'}
          placeholder={opts?.placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!errors[id]}
        />
        {opts?.help && <p className="text-xs text-muted-foreground">{opts.help}</p>}
        {errors[id] && <p className="text-xs text-destructive">{errors[id]}</p>}
      </div>
    )
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-xl">{t('auth.registerTitle')}</CardTitle>
          <CardDescription>{t('auth.registerSubtitle')}</CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="flex flex-col gap-4">
            {/* Step progress with numbered circles and lines */}
            <div className="mb-2">
              <div className="flex items-center justify-between">
                {STEP_CONFIG.map((cfg, i) => {
                  const stepNum = i + 1
                  const isCompleted = step > stepNum
                  const isCurrent = step === stepNum
                  const Icon = cfg.icon
                  return (
                    <div key={i} className="flex flex-1 items-center">
                      <div className="flex flex-col items-center">
                        <div
                          className={`flex size-10 items-center justify-center rounded-full border-2 transition-colors ${
                            isCompleted
                              ? 'border-red-600 bg-red-600 text-white'
                              : isCurrent
                                ? 'border-red-600 bg-red-50 text-red-700'
                                : 'border-gray-200 bg-white text-gray-400'
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="size-5" />
                          ) : (
                            <Icon className="size-5" />
                          )}
                        </div>
                        <span
                          className={`mt-1.5 text-center text-[11px] font-medium ${
                            isCurrent ? 'text-red-700' : isCompleted ? 'text-gray-700' : 'text-gray-400'
                          }`}
                        >
                          {cfg.name}
                        </span>
                      </div>
                      {i < STEP_CONFIG.length - 1 && (
                        <div
                          className={`mx-1 mb-5 h-0.5 flex-1 ${
                            step > stepNum ? 'bg-red-600' : 'bg-gray-200'
                          }`}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {serverError && (
              <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                {serverError}
              </div>
            )}

            {/* Step 1: Account Info */}
            {step === 1 && (
              <>
                {renderField('phoneNumber', t('auth.phone'), phoneNumber, setPhoneNumber, {
                  type: 'tel', placeholder: '08xxxxxxxxxx',
                })}
                {renderField('email', t('auth.email'), email, setEmail, {
                  type: 'email', placeholder: 'email@example.com',
                })}
                {renderField('password', t('auth.password'), password, setPassword, {
                  type: 'password', placeholder: '******',
                })}
                {renderField('confirmPassword', t('auth.confirmPassword'), confirmPassword, setConfirmPassword, {
                  type: 'password', placeholder: '******',
                })}
              </>
            )}

            {/* Step 2: Personal Info */}
            {step === 2 && (
              <>
                {renderField('nik', t('auth.nik'), nik, setNik, {
                  placeholder: t('auth.nikPlaceholder'), help: t('auth.nikHelp'),
                })}
                {renderField('fullName', t('auth.fullName'), fullName, setFullName, {
                  placeholder: t('auth.fullName'),
                })}
                {renderField('address', t('auth.address'), address, setAddress, {
                  placeholder: t('auth.address'),
                })}
              </>
            )}

            {/* Step 3: KKS Verification */}
            {step === 3 && (
              <>
                {renderField('kksCardNumber', t('auth.kksNumber'), kksCardNumber, setKksCardNumber, {
                  placeholder: t('auth.kksNumber'),
                  help: 'Kartu Keluarga Sejahtera (KKS) adalah kartu bantuan sosial dari pemerintah Indonesia yang diberikan kepada keluarga kurang mampu. Nomor kartu tertera di bagian depan kartu Anda.',
                })}
              </>
            )}

            {/* Navigation buttons */}
            <div className="flex gap-3">
              {step > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  onClick={() => { setStep(step - 1); setErrors({}) }}
                >
                  {t('auth.back')}
                </Button>
              )}
              <Button
                type="submit"
                size="lg"
                disabled={isLoading}
                className="flex-1"
              >
                {isLoading
                  ? t('common.loading')
                  : step < TOTAL_STEPS
                    ? t('auth.next')
                    : t('auth.register')}
              </Button>
            </div>
          </CardContent>
        </form>

        <CardFooter className="justify-center gap-1 text-sm">
          <span className="text-muted-foreground">{t('auth.haveAccount')}</span>
          <Link href="/masuk" className="font-medium text-primary hover:underline">
            {t('auth.login')}
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}
