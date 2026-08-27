'use server'

import { prisma } from '@/lib/prisma'
import { signIn } from '@/lib/auth'
import bcrypt from 'bcryptjs'
import { AuthError } from 'next-auth'

// Реєстрація нового користувача
export async function registerAction(prevState: any, formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const name = formData.get('name') as string

  if (!email || !password) return { error: 'Заповніть усі поля' }

  const existingUser = await prisma.user.findUnique({
    where: {
      email,
      name,
    }
  })

  console.log(existingUser?.name, 'existingUser')

  if (existingUser) {
    return {
      error: 'Користувач з таким email вже існує'
    }
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  await prisma.user.create({
    data: {
      email,
      name,
      password: hashedPassword,
    },
  })

  return { success: 'Акаунт створено! Тепер ви можете увійти.' }
}

// Вхід у систему
export async function loginAction(prevState: any, formData: FormData) {
  try {
    await signIn('credentials', formData)
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return { error: 'Невірний email або пароль' }
        default:
          return { error: 'Щось пішло не так' }
      }
    }
    throw error // Обов'язково прокидаємо помилку далі для роботи redirect
  }
}