import { auth, signOut } from '@/lib/auth'
import {Login} from '@/app/components/Login/Login';
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const session = await auth()

  console.log(session, 'session')

  if (!session?.user) {
    redirect('/login?callbackUrl=/dashboard')
  }

  return (
    <div>
      <h1>Вітаємо, {session.user.name || session.user.email}!</h1>
      <p>Ваш ID: {session.user.id}</p>

      {/* Кнопка виходу */}
      <form
        action={async () => {
          'use server'

          await signOut({
            redirectTo: '/login',
          })
        }}
      >
        <button type="submit" className="bg-red-500 text-white px-4 py-2 rounded">
          Вийти
        </button>
      </form>
    </div>
  )
}