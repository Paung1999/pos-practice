import type {Sale} from "../pages/PosScreen.tsx";
import {formatKyat} from "../utils/formatKyat.ts";

interface ReceiptProps{
    sale: Sale;
}

export default function Receipt({sale}: ReceiptProps){


    return(
        <div className={'receipt w-[80mm] p-4 font-mono text-sm'}>
            <p className={'text-center font-bold'}>POS Practice</p>
            <p className={'text-center'}>{sale.date.toLocaleDateString()}</p>
            <p className={'text-center mb-4'}>Receipt #{sale.id}</p>

            {
                sale.items.map((item)=>(
                    <div key={item.id} className={'flex justify-between'}>
                        <span className={'truncate'}>{item.name}</span>
                        <span className={'tabular-nums'}>{formatKyat(item.qty * item.price)}</span>
                    </div>
                ))
            }

            <hr className="my-2 border-dashed" />

            <div className={'flex flex-col justify-between items-start'}>
                <span className={'text-center text-gray-700'}>Subtotal: {formatKyat(sale.totals.subtotal)}</span>
                <span className={'text-center text-gray-700'}>Discount: {formatKyat(sale.totals.discount)}</span>
                <span className={'text-center text-gray-700'}>Tax: {formatKyat(sale.totals.tax)}</span>
                <span className={'text-center text-gray-700'}>Total: {formatKyat(sale.totals.total)}</span>

                <span className={'text-center text-gray-700'}>Paid: {formatKyat(sale.paid)}</span>
                <span className={'text-center text-gray-700'}>Change: {formatKyat(sale.change)}</span>
            </div>
        </div>
    )
}