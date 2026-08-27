import { PrismaClient, Role, TaskStatus } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Очищаємо базу перед заповненням (порядок важливий через Foreign Key!)
  await prisma.task.deleteMany()
  await prisma.project.deleteMany()
  await prisma.user.deleteMany()

  console.log('🌱 Очищення бази завершено...')

  // 1. Створюємо тестового користувача
  const user = await prisma.user.create({
    data: {
      email: 'alex@example.com',
      name: 'Alex Developer',
      role: Role.ADMIN,
    },
  })

  console.log(`👤 Створено користувача: ${user.name} (${user.id})`)

  // 2. Створюємо проєкт разом із задачами в ОДНОМУ запиті (Nested Write)
  const project = await prisma.project.create({
    data: {
      title: 'Next.js CRM System',
      description: 'Пет-проєкт для вивчення App Router та Prisma',
      ownerId: user.id,
      tasks: {
        create: [
          {
            title: 'Налаштувати схему Prisma',
            status: TaskStatus.DONE,
            priority: 1,
            assigneeId: user.id,
          },
          {
            title: 'Реалізувати Server Actions для CRUD',
            status: TaskStatus.IN_PROGRESS,
            priority: 2,
            assigneeId: user.id,
          },
          {
            title: 'Додати авторизацію',
            status: TaskStatus.TODO,
            priority: 3,
          },
        ],
      },
    },
    include: {
      tasks: true, // Повертає проєкт разом із щойно створеними задачами
    },
  })

  console.log(`🚀 Створено проєкт: "${project.title}" з ${project.tasks.length} задачами.`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })