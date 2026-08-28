'use client'

import { Form } from '../Form/Form'
import {useActionState} from 'react';
import {loginAction} from '@/app/actions/auth';

export const Login = () => {
  const [state, formAction, isPending] = useActionState(loginAction, null)

  console.log(state)

  return (
    <Form formAction={formAction} className="border p-4 rounded-lg bg-gray-50 mb-6 max-w-md">
      <h3 className="font-bold mb-3">Увійти</h3>

      {state?.error && (
        <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded">
          {state.error}
        </div>
      )}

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
        Login
      </button>
    </Form>
  )
}