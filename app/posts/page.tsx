import { getAllPosts } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export const metadata = {
  title: "Posts | XX's Project",
  description: 'Browse all blog posts.',
}

export default async function PostsPage() {
  const posts = await getAllPosts()

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">All Posts</h1>
        <p className="mt-2 text-gray-600">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'} published.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="text-gray-500">No posts available yet.</p>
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