import { z } from 'zod'

export const trimString = (val: unknown): unknown => {
  if (typeof val === 'string') {
    return val.trim()
  }
  return val
}


export const trimmedString = () => z.preprocess(trimString, z.string())

const NAME_MIN_LENGTH = 1
const NAME_MAX_LENGTH = 50

export const firstNameSchema = z.preprocess(
  trimString,
  z
    .string()
    .min(NAME_MIN_LENGTH, 'First name is required')
    .max(NAME_MAX_LENGTH, `First name must be ${NAME_MAX_LENGTH} characters or less`)
    .regex(
      /^[a-zA-ZÀ-ÿ\s'-]+$/,
      'First name can only contain letters, spaces, hyphens, and apostrophes',
    ),
)

export const lastNameSchema = z.preprocess(
  trimString,
  z
    .string()
    .min(NAME_MIN_LENGTH, 'Last name is required')
    .max(NAME_MAX_LENGTH, `Last name must be ${NAME_MAX_LENGTH} characters or less`)
    .regex(
      /^[a-zA-ZÀ-ÿ\s'-]+$/,
      'Last name can only contain letters, spaces, hyphens, and apostrophes',
    ),
)

export const createNameSchema = (fieldName: string, options?: { maxLength?: number }) => {
  const maxLength = options?.maxLength ?? NAME_MAX_LENGTH
  return z.preprocess(
    trimString,
    z
      .string()
      .min(NAME_MIN_LENGTH, `${fieldName} is required`)
      .max(maxLength, `${fieldName} must be ${maxLength} characters or less`)
      .regex(
        /^[a-zA-ZÀ-ÿ\s'-]+$/,
        `${fieldName} can only contain letters, spaces, hyphens, and apostrophes`,
      ),
  )
}


const EMAIL_MAX_LENGTH = 254

export const emailSchema = z.preprocess(
  (val) => (typeof val === 'string' ? val.trim().toLowerCase() : val),
  z
    .string()
    .min(1, 'Email address is required')
    .max(EMAIL_MAX_LENGTH, `Email must be ${EMAIL_MAX_LENGTH} characters or less`)
    .email('Please enter a valid email address'),
)

export const optionalEmailSchema = z
  .string()
  .transform((val) => val.trim().toLowerCase())
  .pipe(
    z
      .string()
      .max(EMAIL_MAX_LENGTH, `Email must be ${EMAIL_MAX_LENGTH} characters or less`)
      .refine((val) => val === '' || z.string().email().safeParse(val).success, {
        message: 'Please enter a valid email address',
      }),
  )
  .optional()

export const normalizePhoneNumber = (phone: string): string => {
  return phone.replace(/[\s\-\(\)\.\+]/g, '')
}

const US_PHONE_REGEX = /^(\+?1)?[2-9]\d{2}[2-9]\d{6}$/


const INTERNATIONAL_PHONE_REGEX = /^\+?[1-9]\d{6,14}$/

export const usPhoneSchema = z.preprocess(trimString, z.string()).pipe(
  z
    .string()
    .min(1, 'Phone number is required')
    .refine(
      (val) => {
        const normalized = normalizePhoneNumber(val)
        return US_PHONE_REGEX.test(normalized)
      },
      {
        message: 'Please enter a valid US phone number (e.g., (555) 123-4567)',
      },
    ),
)

export const internationalPhoneSchema = z.preprocess(trimString, z.string()).pipe(
  z
    .string()
    .min(1, 'Phone number is required')
    .refine(
      (val) => {
        const normalized = normalizePhoneNumber(val)
        return INTERNATIONAL_PHONE_REGEX.test(normalized)
      },
      {
        message: 'Please enter a valid phone number',
      },
    ),
)

export const phoneSchema = z.preprocess(trimString, z.string()).pipe(
  z
    .string()
    .min(1, 'Phone number is required')
    .refine(
      (val) => {
        const normalized = normalizePhoneNumber(val)
        return US_PHONE_REGEX.test(normalized) || INTERNATIONAL_PHONE_REGEX.test(normalized)
      },
      {
        message: 'Please enter a valid phone number (e.g., (555) 123-4567)',
      },
    ),
)

export const optionalPhoneSchema = z
  .string()
  .transform((val) => val.trim())
  .pipe(
    z.string().refine(
      (val) => {
        if (val === '') return true
        const normalized = normalizePhoneNumber(val)
        return US_PHONE_REGEX.test(normalized) || INTERNATIONAL_PHONE_REGEX.test(normalized)
      },
      {
        message: 'Please enter a valid phone number (e.g., (555) 123-4567)',
      },
    ),
  )
  .optional()

const MESSAGE_MIN_LENGTH = 10
const MESSAGE_MAX_LENGTH = 2000

export const messageSchema = z.preprocess(
  trimString,
  z
    .string()
    .min(MESSAGE_MIN_LENGTH, `Message must be at least ${MESSAGE_MIN_LENGTH} characters`)
    .max(MESSAGE_MAX_LENGTH, `Message must be ${MESSAGE_MAX_LENGTH} characters or less`),
)

export const createMessageSchema = (
  fieldName: string,
  options?: {
    minLength?: number
    maxLength?: number
    required?: boolean
  },
) => {
  const minLength = options?.minLength ?? MESSAGE_MIN_LENGTH
  const maxLength = options?.maxLength ?? MESSAGE_MAX_LENGTH
  const required = options?.required ?? true

  if (required) {
    return z.preprocess(
      trimString,
      z
        .string()
        .min(minLength, `${fieldName} must be at least ${minLength} characters`)
        .max(maxLength, `${fieldName} must be ${maxLength} characters or less`),
    )
  }

  return z.preprocess(
    trimString,
    z
      .string()
      .max(maxLength, `${fieldName} must be ${maxLength} characters or less`)
      .refine(
        (val) => val.length === 0 || val.length >= minLength,
        `${fieldName} must be at least ${minLength} characters`,
      ),
  )
}

export const urlSchema = z.preprocess(
  trimString,
  z.string().min(1, 'URL is required').url('Please enter a valid URL'),
)

export const optionalUrlSchema = z
  .string()
  .transform((val) => val.trim())
  .pipe(
    z.string().refine((val) => val === '' || z.string().url().safeParse(val).success, {
      message: 'Please enter a valid URL',
    }),
  )
  .optional()

export const contactFormSchema = z.object({
  firstName: firstNameSchema,
  lastName: lastNameSchema,
  email: emailSchema,
  phoneNumber: phoneSchema,
  message: messageSchema,
})

export type ContactFormData = z.infer<typeof contactFormSchema>

export const newsletterSchema = z.object({
  email: emailSchema,
  firstName: firstNameSchema.optional(),
})

export type NewsletterFormData = z.infer<typeof newsletterSchema>

export const simpleContactSchema = z.object({
  name: createNameSchema('Name'),
  email: emailSchema,
})

export type SimpleContactFormData = z.infer<typeof simpleContactSchema>

export const safeValidate = <T extends z.ZodSchema>(
  schema: T,
  data: unknown,
): { success: true; data: z.infer<T> } | { success: false; errors: z.ZodError } => {
  const result = schema.safeParse(data)
  if (result.success) {
    return { success: true, data: result.data }
  }
  return { success: false, errors: result.error }
}

export const getFieldErrors = (error: z.ZodError): Record<string, string> => {
  const errors: Record<string, string> = {}
  for (const issue of error.issues) {
    const path = issue.path.join('.')
    if (!errors[path]) {
      errors[path] = issue.message
    }
  }
  return errors
}
