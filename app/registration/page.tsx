// app/register/page.tsx
'use client'

import { useActionState } from 'react'
import { registerAction } from '../actions/auth'

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(registerAction, null)

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <form action={formAction} className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Реєстрація</h1>

        {state?.error && (
          <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded">
            {state.error}
          </div>
        )}

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Ім{`'`}я</label>
          <input
            type="text"
            name="name"
            required
            className="w-full p-2 border rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            name="email"
            required
            className="w-full p-2 border rounded"
          />
          {state?.error && <p className="text-red-500 text-xs mt-1">{state.error}</p>}
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Пароль</label>
          <input
            type="password"
            name="password"
            required
            className="w-full p-2 border rounded"
          />
          {/*{state?.error?.password && <p className="text-red-500 text-xs mt-1">{state.errors.password[0]}</p>}*/}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-2 bg-green-600 text-white rounded font-medium disabled:bg-gray-400"
        >
          {isPending ? 'Створення...' : 'Зареєструватися'}
        </button>
      </form>
    </div>
  )
}