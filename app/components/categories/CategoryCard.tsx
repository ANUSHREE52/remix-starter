import { Link } from '@remix-run/react';

interface CategoryCardProps {
  name: string;
  slug: string;
  imageUrl: string;
}

export function CategoryCard({ name, slug, imageUrl }: CategoryCardProps) {
  return (
    <Link 
      to={`/collections/${slug}`}
      className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 block w-full h-[300px]"
    >
      <img
        src={imageUrl}
        alt={name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
      <div className="absolute bottom-4 left-4 right-4">
        <h3 className="text-xl font-medium text-white tracking-tight">
          {name}
        </h3>
      </div>
    </Link>
  );
}
