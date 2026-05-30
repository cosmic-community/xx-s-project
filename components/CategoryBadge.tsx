interface CategoryBadgeProps {
  title: string
}

export default function CategoryBadge({ title }: CategoryBadgeProps) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-brand-100 text-brand-700">
      {title}
    </span>
  )
}