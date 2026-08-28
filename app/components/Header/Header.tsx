import Link from 'next/link'
import {Nav} from '@/app/components/Nav/Nav';

export const Header = () => {
  return (
    <header className="flex p-4 bg-sky-500/50 shadow-lg shadow-sky-500/50">
      <Link className="grow" href={'/'}>Logo</Link>

      <Nav />
    </header>
  )
}