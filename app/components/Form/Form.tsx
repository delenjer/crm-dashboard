'use client'

import { FC, ReactNode } from 'react'

type FormType = {
  children: ReactNode,
  formAction:  (formData: FormData) => void | Promise<void>,
  className: string,
}

export const Form:FC<FormType> = ({ children, formAction, className }) =>  {
  return (
    <form action={formAction} className={className}>{children}</form>
  )
}