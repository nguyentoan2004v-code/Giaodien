import React from 'react';
import { Link } from 'react-router';
import { Category } from '../data/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link to={`/category/${category.slug}`}>
      <div className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          <ImageWithFallback
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
          <div className="p-4 w-full">
            <h3 className="text-white font-semibold text-lg">{category.name}</h3>
          </div>
        </div>
      </div>
    </Link>
  );
};
