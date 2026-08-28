import {navList} from '@/app/components/Nav/helper';
import Link from 'next/link';

export const Nav = () => {
  return (
    <nav className="flex items-center gap-4">
      {
        navList.map((item, index) => (
          <Link className="font-semibold" href='#' key={`${item}_${index}`}>
            {item}
          </Link>
        ))
      }
    </nav>
  )
}