'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'

// Схема валідації входять даних
const createProjectSchema = z.object({
  title: z.string().min(3, 'Назва має містити щонайменше 3 символи'),
  description: z.string().optional(),
})

export async function createProjectAction(prevState: any, formData: FormData) {
  // 1. Валідація даних
  const validatedFields = createProjectSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Помилка валідації',
    }
  }

  // 2. Отримаємо першого користувача з бази (для тесту)
  const user = await prisma.user.findFirst()
  if (!user) return { message: 'Користувача не знайдено' }

  try {
    // 3. Запис в БД
    await prisma.project.create({
      data: {
        title: validatedFields.data.title,
        description: validatedFields.data.description,
        ownerId: user.id,
      },
    })

    // 4. Оновлення кешу сторінки
    revalidatePath('/')
  } catch (error) {
    return { message: `Помилка бази даних, ${error}` }
  }

  redirect('/');
}