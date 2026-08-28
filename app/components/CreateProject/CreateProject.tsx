'use client'

import { FC } from 'react'

import { useActionState } from 'react'
import { createProjectAction } from '@/app/actions'
import {Form} from '@/app/components/Form/Form';

const initialState = {
  message: '',
  errors: {},
}

export const CreateProjectForm:FC = () =>  {
  const [state, formAction, isPending] = useActionState(createProjectAction, initialState)

  return (
    <Form formAction={formAction} className="border p-4 rounded-lg bg-gray-50 mb-6 max-w-md">
      <h3 className="font-bold mb-3">Створити новий проєкт</h3>

      <div className="mb-3">
        <input
          type="text"
          name="title"
          placeholder="Назва проєкту"
          className="w-full p-2 border rounded"
        />
        {state?.errors?.title && (
          <p className="text-red-500 text-xs mt-1">{state.errors.title[0]}</p>
        )}
      </div>

      <div className="mb-3">
        <textarea
          name="description"
          placeholder="Опис"
          className="w-full p-2 border rounded"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
      >
        {isPending ? 'Створення...' : 'Створити проєкт'}
      </button>

      {state?.message && <p className="mt-2 text-sm text-gray-700">{state.message}</p>}
    </Form>
  )
}