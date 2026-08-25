import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useSearchParams } from 'react-router-dom'
import { properties } from '@/data/properties'
import { Field, TextArea, TextInput, SelectInput } from '@/components/ui/Field'
import { Button } from '@/components/ui/Button'

const schema = z.object({
  name: z.string().trim().min(2, 'Ingresa tu nombre completo'),
  email: z.string().trim().email('Ingresa un correo válido'),
  phone: z
    .string()
    .trim()
    .min(8, 'Ingresa un teléfono válido')
    .regex(/^[0-9+\s()-]+$/, 'Usa solo números y símbolos telefónicos'),
  property: z.string().min(1, 'Selecciona una propiedad'),
  message: z.string().trim().min(10, 'Cuéntanos un poco más (mínimo 10 caracteres)'),
})

type FormValues = z.infer<typeof schema>

export function ContactForm() {
  const [params] = useSearchParams()
  const preset = params.get('propiedad') ?? ''
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      property: preset,
      message: '',
    },
  })

  const onSubmit = async (_values: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 700))
    setSubmitted(true)
    reset({
      name: '',
      email: '',
      phone: '',
      property: preset,
      message: '',
    })
  }

  if (submitted) {
    return (
      <div className="border-t border-charcoal/10 pt-10">
        <p className="eyebrow text-bronze">Mensaje enviado</p>
        <h3 className="mt-4 font-serif text-4xl text-charcoal">Gracias. Te contactaremos a la brevedad.</h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-charcoal/70">
          Esta es una demostración. En un entorno real, tu mensaje se enviaría al estudio para
          coordinar una visita.
        </p>
        <div className="mt-8">
          <Button variant="secondary" onClick={() => setSubmitted(false)}>
            Enviar otro mensaje
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-8" noValidate>
      <Field label="Nombre" htmlFor="name" error={errors.name?.message}>
        <TextInput
          id="name"
          autoComplete="name"
          error={errors.name?.message}
          {...register('name')}
        />
      </Field>
      <Field label="Correo" htmlFor="email" error={errors.email?.message}>
        <TextInput
          id="email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
      </Field>
      <Field label="Teléfono" htmlFor="phone" error={errors.phone?.message}>
        <TextInput
          id="phone"
          type="tel"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register('phone')}
        />
      </Field>
      <Field label="Propiedad de interés" htmlFor="property" error={errors.property?.message}>
        <SelectInput
          id="property"
          error={errors.property?.message}
          {...register('property')}
        >
          <option value="">Selecciona una residencia</option>
          <option value="general">Consulta general</option>
          {properties.map((property) => (
            <option key={property.id} value={property.slug}>
              {property.name}
            </option>
          ))}
        </SelectInput>
      </Field>
      <Field label="Mensaje" htmlFor="message" error={errors.message?.message}>
        <TextArea
          id="message"
          rows={4}
          error={errors.message?.message}
          {...register('message')}
        />
      </Field>
      <div>
        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} arrow>
          {isSubmitting ? 'Enviando…' : 'Enviar mensaje'}
        </Button>
      </div>
    </form>
  )
}
