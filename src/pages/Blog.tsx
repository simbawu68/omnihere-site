import { Link } from 'react-router'
import { posts } from '@/lib/data'

export default function Blog() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display my-16 text-center text-4xl font-bold uppercase tracking-[0.18em] md:my-24 md:text-[70px]">
        Blog
      </h1>
      <div className="flex flex-col divide-y divide-neutral-200">
        {posts.map((p) => (
          <Link key={p.url} to={p.url} className="group flex items-baseline justify-between gap-6 py-5">
            <span className="text-[17px] text-neutral-900 group-hover:underline">{p.title}</span>
            <span className="shrink-0 text-[13px] text-neutral-400">{p.date_display}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
