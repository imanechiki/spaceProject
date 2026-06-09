'use client'

import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import DefaultButton from '@/components/Buttons/DefaultButton'
import { cn } from '@/utilities/ui'
import { contactFormSchema, type ContactFormData } from '@/utilities/validation'

export const ContactForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  })

  const onSubmit = (data: ContactFormData) => {
    console.log('Form submitted:', data)
    alert('Form submitted successfully!')
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Input
            {...register('firstName')}
            type="text"
            placeholder="First Name"
            className={cn(
              errors.firstName && 'border-red-500 focus-visible:ring-red-500',
            )}
          />
          {errors.firstName && (
            <p className="text-xs text-red-500 px-4 lg:px-6">{errors.firstName.message}</p>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <Input
            {...register('lastName')}
            type="text"
            placeholder="Last Name"
            className={cn(
              errors.lastName && 'border-red-500 focus-visible:ring-red-500',
            )}
          />
          {errors.lastName && <p className="text-xs text-red-500 px-4 lg:px-6">{errors.lastName.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <Input
            {...register('email')}
            type="email"
            placeholder="Email Address"
            className={cn( errors.email && 'border-red-500 focus-visible:ring-red-500')}
          />
          {errors.email && <p className="text-xs text-red-500 px-4 lg:px-6">{errors.email.message}</p>}
        </div>
        <div className="flex flex-col gap-1">
          <Input
            {...register('phoneNumber')}
            type="tel"
            placeholder="Phone Number"
            className={cn(
              errors.phoneNumber && 'border-red-500 focus-visible:ring-red-500',
            )}
          />
          {errors.phoneNumber && (
            <p className="text-xs text-red-500 px-4 lg:px-6">{errors.phoneNumber.message}</p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <Textarea
          {...register('message')}
          placeholder="Message"
          className={cn(
            'resize-none',
            errors.message && 'border-red-500 focus-visible:ring-red-500',
          )}
        />
        {errors.message && <p className="text-xs text-red-500 px-4 lg:px-6">{errors.message.message}</p>}
      </div>

      <DefaultButton type="submit" variant="secondary" className="w-full py-6" showArrow={false}>
        Submit
      </DefaultButton>
    </form>
  )
}
