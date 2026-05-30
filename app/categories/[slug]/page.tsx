// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  getCategoryBySlug,
  getPostsByCategory,
  getMetafieldValue,
} from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/categories"
        className="inline-flex items-center text-sm font-medium text-brand-600 hover:text-brand-700 mb-6"
      >
        ← Back to categories
      </Link>

      <header className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-brand-100 text-brand-600 text-xl">
            🏷️
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900">
            {getMetafieldValue(category.title)}
          </h1>
        </div>
        {description && (
          <p className="text-gray-600 max-w-2xl">{description}</p>
        )}
      </header>

      {posts.length === 0 ? (
        <p className="text-gray-500">No posts in this category yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}