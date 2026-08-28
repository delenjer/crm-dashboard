import { prisma } from '@/lib/prisma'

export default async function HomePage() {
  // Запит прямо з Server Component в базу даних!
  const projects = await prisma.project.findMany({
    include: {
      owner: true,
      tasks: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">CRM Dashboard — Проєкти</h1>

      <div className="grid grid-cols-2 gap-4">
        {projects.map((project) => (
          <div key={project.id} className="border p-4 rounded-lg shadow-sm bg-white">
            <h2 className="text-xl font-semibold">{project.title}</h2>
            <p className="text-gray-600 mb-2">{project.description}</p>

            <div className="text-sm text-gray-500 mb-4">
              Власник: <span className="font-medium text-black">{project.owner.name}</span>
            </div>

            <div className="border-t pt-2">
              <h3 className="font-medium mb-1 text-sm">Задачі ({project.tasks.length}):</h3>
              <ul className="list-disc pl-5 text-sm">
                {project.tasks.map((task) => (
                  <li key={task.id} className="text-gray-700">
                    {task.title} — <span className="font-semibold text-xs">{task.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
