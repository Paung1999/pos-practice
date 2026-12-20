import ProductsGrid from "../components/ProductsGrid.tsx";
import {type CartItem, cartReducer, initialState, type Product} from "../reducers/cartReducer.ts";
import {useReducer, useState,} from "react";
import CartPanel from "../components/CartPanel.tsx";
import useDialog from "../hooks/useDialog.ts";
import {cartTotal, type CartTotals} from "../utils/cartTotal.ts";
import PaymentPanel from "../components/PaymentPanel.tsx";
import Receipt from "../components/Receipt.tsx";

export interface Sale {
    id: number;
    items: CartItem[];
    totals: CartTotals;
    paid: number;
    change: number;
    date: Date
}

const products: Product[] = [
    {
        id: 1,
        name: 'Nike Air Force One',
        price: 200,
        stock: 20,
        category: 'Sneaker'
    },
    {
        id: 2,
        name: 'Air Jordan',
        price: 350,
        stock: 25,
        category: 'Sport'
    },
    {
        id: 3,
        name: 'Adidas Samba',
        price: 250,
        stock: 5,
        category: 'Sport'
    },
    {
        id: 4,
        name: 'Onitsuka',
        price: 230,
        stock: 3,
        category: 'Sneaker'
    },
    {
        id: 5,
        name: 'Puma',
        price: 250,
        stock: 5,
        category:'Sneaker'

    },
    {
        id: 6,
        name: 'Erke',
        price: 230,
        stock: 3,
        category: 'Running'
    },
    {
        id: 7,
        name: 'Onisuka red',
        price: 230,
        stock: 3,
        category:'Sneaker'
    },
    {
        id: 8,
        name: 'Puma new',
        price: 250,
        stock: 5,
        category:'Sneaker'
    },
    {
        id: 9,
        name: 'Erke new',
        price: 230,
        stock: 3,
        category: 'Running'
    },
    {
        id: 10,
        name: 'Puma new ',
        price: 250,
        stock: 5,
        category:'Sneaker'
    },
    {
        id: 11,
        name: 'Erke new',
        price: 230,
        stock: 3,
        category:'Running'
    }
]

export default function PosScreen() {
    const [state , dispatch] = useReducer(cartReducer, initialState);
    const [lastSale, setLastSale] = useState<Sale | null>(null);

    const payment = useDialog();
    const totals = cartTotal(state.items, 10, 5);


    const handleAdd = (product:Product) => {
        dispatch({
            type: 'ADD_ITEM',
            product: product
        })
    }
    const handleRemove = (id) => {
        dispatch({
            type: 'REMOVE_ITEM',
            id:id
        })
    }

    const handleSetQty = (id:number , qty:number) => {
        dispatch({
            type: 'SET_QTY',
            id,
            qty
        })
    }

    const handleComplete = (paid:number) => {
        setLastSale({
            id: Date.now() , items: state.items ,totals , paid, change: paid - totals.total, date: new Date()
        });
        dispatch({
            type: 'CLEAR'
        });
        payment.closeDialog();

    }

    return (
        <div className={'h-[100vh]  grid grid-rows-[1fr_auto] md:grid-cols-[1fr_360px] lg:grid-cols-[1fr_420px]'}>
            <main className={'min-h-0 overflow-y-auto'}>
                <ProductsGrid products={products} onAddToCart={handleAdd} />
            </main>
            <CartPanel
                items={state.items}
                onRemoveFromCart={handleRemove}
                clearCart={() => dispatch({type: 'CLEAR'})}
                onSetQty={handleSetQty}
                onPay={()=>{
                    console.log('Clicked on pay')
                    payment.openDialog()
                }}
            />

            {
                payment.open && (
                    <PaymentPanel total={totals.total} onCancel={payment.closeDialog} onComplete={handleComplete} />
                )
            }

            {
                lastSale && (
                    <div className={'fixed inset-0 bg-black/40 grid place-items-center'}>
                        <div className={'bg-white rounded-lg p-4 flex flex-col gap-4'}>
                            <p className={'text-green-700 font-semibold text-center'}>Sale Complete</p>
                            <Receipt sale={lastSale} />

                            <div className={'flex gap-2'}>
                                <button
                                    onClick={()=> window.print()}
                                    className={'flex-1 min-h-12 border rounded-lg cursor-pointer'}
                                >Print</button>
                                <button
                                    onClick={()=> setLastSale(null)}
                                    className={'flex-1 min-h-12 border rounded-lg bg-blue-600 text-white cursor-pointer'}
                                >New Sale</button>
                            </div>
                        </div>

                    </div>
                )
            }
        </div>
    )
}