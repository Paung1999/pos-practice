import type {Product} from "../reducers/cartReducer.ts";
import ProductCard from "./ProductCard.tsx";
import ProductSearch from "./ProductSearch.tsx";
import {useState} from "react";
import CategoryTabs from "./CategoryTabs.tsx";

interface ProductsGridProps {
    products: Product[];
    onAddToCart: (product: Product) => void;
}
export default function ProductsGrid({products, onAddToCart}:ProductsGridProps) {
    const [query , setQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');


    const q = query.trim().toLowerCase();

    const visibleProducts = products.filter( p => {
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesQuery = p.name.toLowerCase().includes(q);
        return matchesCategory && matchesQuery;
    })

    const categories = ['All',...new Set(products.map(product => product.category))]
    return (
        <div className={'p-4 gap-4'}>
            <ProductSearch value={query} onChange={setQuery} />

            <CategoryTabs categories={categories} value={selectedCategory} onChange={setSelectedCategory} />

            {
                visibleProducts.length === 0 ? (
                     <p className={'text-gray-400 text-center py-8'}>No products matches{query}</p>
                    ): (
                    <div className={'grid gap-3 grid-cols-[repeat(auto-fill,minmax(140px,1fr))]'}>
                        {
                           visibleProducts.map(product => (
                                <ProductCard product={product} key={product.id} onAddToCart={onAddToCart}/>
                            ))
                        }
                    </div>
                )
            }


        </div>
    )
}