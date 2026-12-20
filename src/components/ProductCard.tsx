import type {Product} from "../reducers/cartReducer.ts";
import {formatKyat} from "../utils/formatKyat.ts";

interface ProductCardProps {
    product: Product
    onAddToCart: (product: Product) => void
}


export default function ProductCard({product, onAddToCart}:ProductCardProps){

    return (

        <div className={'h-full rounded-lg flex flex-col justify-between items-start p-2 '}>
            <div className={'flex flex-row justify-between gap-2 '}>
                <div className={'flex flex-col justify-between gap-2'}>
                    <h3 className={'font-semibold text-green-600'}>{product.name}</h3>
                    <span className={'text-sm text-black'} >In Stock : {product.stock}</span>
                </div>
                <p className={'font-semibold text-gray-700 whitespace-nowrap shrink-0'}>{formatKyat(product.price)}</p>
            </div>
            <button onClick={()=>onAddToCart(product)}
                className={'w-full min-h-12 rounded-lg bg-blue-600 text-white'}
            >
                Add to Cart
            </button>
        </div>
    )
}