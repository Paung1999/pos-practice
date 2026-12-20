export type CartTotals = {
    subtotal: number;
    discount: number;
    tax: number;
    total: number;
};

export function cartTotal(cart:{ price: number; qty: number }[],discountPercent=0, taxPercent=0):CartTotals {
    const subtotal = cart.reduce((sum,item)=> sum + item.qty * item.price ,0);
    console.log('Subtotal : ', subtotal)

    const discount = Math.round(subtotal * (discountPercent/100));
    console.log('discount :', discount)
    
    const afterDiscount = subtotal - discount;

    const tax = Math.round(afterDiscount * (taxPercent/ 100));
    const total = afterDiscount + tax;
    
    return {
        subtotal,
        discount,
        tax,
        total
    }
}