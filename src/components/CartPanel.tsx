import type {CartItem,} from "../reducers/cartReducer.ts";
import {cartTotal} from "../utils/cartTotal.ts";
import { formatKyat } from "../utils/formatKyat";

interface CartPanelProps {
    items: CartItem[];
    onRemoveFromCart: (id: number) => void;
    clearCart: () => void;
    onSetQty: (id:number, qty:number) => void;
    onPay: () => void;
}

export default function CartPanel({items, onRemoveFromCart, clearCart, onSetQty, onPay}: CartPanelProps) {

    const totals = cartTotal(items, 10, 5);

    return(
        <aside className={'p-2 flex flex-col min-h-0 border-l'}>

                <div className={'flex flex-row justify-between '} >
                    <h3>Current Order </h3>
                    <button onClick={()=>clearCart()}
                            disabled={items.length === 0}
                            className={'disabled:opacity-40'}
                    >
                        Clear
                    </button>
                </div>
            {
                items.length > 0 ? (
                    <ul className={'flex-1 overflow-y-auto p-2'}>
                        {
                            items.map((item) => (
                                <li key={item.id}>
                                    <div className={'flex flex-row justify-between gap-3'}>
                                        <div className={'flex flex-col min-w-0 '}>
                                            <h3 className={'font-semibold text-gray-700 truncate'}>{item.name}</h3>
                                            <p className={'text-sm text-gray-500'}>{formatKyat(item.price)}</p>
                                        </div>

                                        <button className={'min-w-11 min-h-11'} onClick={() => onSetQty(item.id, item.qty - 1)}>−</button>

                                        <input
                                            className={'w-12 text-center'}
                                            type="number"
                                            min={1}
                                            value={item.qty}
                                            onChange={(e) => {
                                                const qty = Number(e.target.value);
                                                if(Number.isInteger(qty) && qty >= 1)
                                                    onSetQty(item.id, qty)
                                            }}
                                        />

                                        <button onClick={() => onSetQty(item.id, item.qty + 1)}>+</button>

                                        <span className="text-sm tabular-nums">{formatKyat(item.price * item.qty)}</span>

                                        <button
                                            onClick={() => {onRemoveFromCart(item.id)}}
                                        >
                                            remove
                                        </button>
                                    </div>
                                </li>

                            ))
                        }
                    </ul>
                ): (
                    <p className="flex-1 grid place-items-center text-gray-400">Cart is empty</p>
                )
            }

                <footer className={'flex flex-col '}>
                    <p>Subtotal: {formatKyat(totals.subtotal)}</p>
                    <p>Discount (10%): −{formatKyat(totals.discount)}</p>
                    <p>Tax (5%): +{formatKyat(totals.tax)}</p>
                    <p className="font-bold">Total: {formatKyat(totals.total)}</p>

                    <button
                        onClick={onPay}
                        className={'w-full min-h-12 bg-blue-600 text-white disabled:opacity-40'} disabled={items.length === 0}
                    >
                        pay
                    </button>

                </footer>

        </aside>
    )
}