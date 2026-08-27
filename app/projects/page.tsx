import { auth, signOut } from '@/lib/auth'

export default async function DashboardPage() {
  const session = await auth()

  if (!session?.user) {
    return <div>Будь ласка, увійдіть у систему</div>
  }

  return (
    <div>
      <h1>Вітаємо, {session.user.name || session.user.email}!</h1>
      <p>Ваш ID: {session.user.id}</p>

      {/* Кнопка виходу */}
      <form
        action={async () => {
          'use server'
          await signOut()
        }}
      >
        <button type="submit" className="bg-red-500 text-white px-4 py-2 rounded">
          Вийти
        </button>
      </form>
    </div>
  )
}