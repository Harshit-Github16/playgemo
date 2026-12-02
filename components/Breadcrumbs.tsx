import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import JsonLd from './JsonLd';
import { BreadcrumbItem, generateBreadcrumbSchema } from '@/lib/seo/schema';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export default function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  // Always ensure Home is the first item in the breadcrumb list
  const fullList: BreadcrumbItem[] = [
    { name: 'Home', item: '/' },
    ...items,
  ];

  const schemaData = generateBreadcrumbSchema(fullList);

  return (
    <>
      <JsonLd data={schemaData} />
      <nav
        aria-label="Breadcrumb"
        className={`py-3 px-1 text-sm text-[#4A5D52] dark:text-[#8E9E94] overflow-x-auto whitespace-nowrap ${className}`}
      >
        <ol className="flex items-center space-x-2">
          {fullList.map((crumb, idx) => {
            const isLast = idx === fullList.length - 1;
            return (
              <li key={crumb.item} className="flex items-center">
                {idx > 0 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="w-4 h-4 mx-1.5 text-[#4A5D52] dark:text-[#8E9E94] flex-shrink-0"
                  />
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className="font-medium text-[#16A34A] dark:text-[#58F287] truncate max-w-xs md:max-w-md"
                  >
                    {crumb.name}
                  </span>
                ) : (
                  <Link
                    href={crumb.item}
                    className="hover:text-[#080B09] dark:hover:text-white transition-colors flex items-center gap-1"
                  >
                    {idx === 0 && <Home className="w-3.5 h-3.5 inline" aria-hidden="true" />}
                    <span>{crumb.name}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
