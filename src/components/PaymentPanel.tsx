import {formatKyat} from "../utils/formatKyat.ts";
import {useState} from "react";

interface PaymentPanelProps{
    total: number;
    onCancel: () => void;
    onComplete: (paid:number) => void;
}
export default function PaymentPanel({total,onCancel,onComplete}: PaymentPanelProps) {
    const [amountPaid, setAmountPaid] = useState('');

    const paid = Number(amountPaid);
    const isEnough = paid >= total;
    const change = paid - total;

    return(
        <div className={'fixed inset-0 bg-black/40 grid place-items-center '}>
            <div className={'bg-white rounded-lg p-6 w-full max-w-sm flex flex-col gap-4'}>
                <h3 className={'text-3xl text-blue-700'}>Total due: {formatKyat(total)} </h3>
                <div className={'flex flex-col justify-between px-2 gap-2'}>
                    <h4 className={'text-lg text-green-700'}>An amount paid</h4>
                    <input type="number"
                           value={amountPaid}
                           onChange={(e)=> setAmountPaid(e.target.value)}
                           className={'border border-blue-500 rounded-lg focus focus:border-blue-700 p-2 text-md'}
                    />
                </div>
                {
                    isEnough ? (
                        <p className={'text-sm text-green-700'}>Change: {formatKyat(change)}</p>

                    ) : (
                        <p className={'text-sm text-red-700'}>{formatKyat(total - paid)} short</p>
                    )
                }
               <div className={'flex gap-3'}>
                   <button onClick={onCancel}>Cancel</button>
                   <button
                       disabled={!isEnough}
                       onClick={() => isEnough && onComplete(paid)}
                       className={'bg-blue-600 rounded-lg text-white px-4 py-2 cursor-pointer hover:bg-blue-700 disabled:cursor-not-allowed'}
                   >
                       Complete sale
                   </button>
               </div>
            </div>
        </div>
    )
}