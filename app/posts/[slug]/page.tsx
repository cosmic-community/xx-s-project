// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug, getMetafieldValue } from '@/lib/cosmic'
import CategoryBadge from '@/components/CategoryBadge'

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const featuredImage = post.metadata?.featured_image
  const category = post.metadata?.category
  const content = getMetafieldValue(post.metadata?.content)

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/posts"
        className="inline-flex items-center text-sm font-medium text-brand-600 hover:text-brand-700 mb-6"
      >
        ← Back to posts
      </Link>

      {category && (
        <div className="mb-4">
          <Link href={`/categories/${category.slug}`}>
            <CategoryBadge title={category.title} />
          </Link>
        </div>
      )}

      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
        {getMetafieldValue(post.title)}
      </h1>

      {featuredImage && (
        <div className="mb-8 rounded-2xl overflow-hidden bg-gray-100">
          <img
            src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={post.title}
            width={800}
            height={450}
            className="w-full h-auto object-cover"
          />
        </div>
      )}

      {content ? (
        <div
          className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-brand-600"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      ) : (
        <p className="text-gray-500">This post has no content yet.</p>
      )}
    </article>
  )
}