export type Product = {
    id:number;
    name: string;
    price: number;
    stock: number;
    category: string;
}
export type CartItem = Product & {qty: number}

export interface CartState {
    items: CartItem[]
}

export const initialState: CartState = {
    items: []
}

type CartAction = 
    | {type: 'ADD_ITEM' ; product: Product}
    | {type: 'REMOVE_ITEM' ; id: number}
    | {type: 'SET_QTY' ; id: number ; qty: number}
    | {type: 'CLEAR'}

export function cartReducer(state:CartState , action:CartAction): CartState{
    switch(action.type){
        case'ADD_ITEM': {
            const existing = state.items.find(item => item.id === action.product.id);
            if(existing){
                if(existing.qty >= existing.stock){
                    return state;
                }
                return {
                    ...state,
                    items: state.items.map(item=> item.id === action.product.id? {...item, qty: item.qty + 1}: item)
                }
            }
            return{
                ...state,
                items: [
                    ...state.items,
                    {...action.product , qty: 1}
                ]
            }
        }
        case 'REMOVE_ITEM':{
            return{
                ...state,
                items: state.items.filter(item => item.id !== action.id)
            }
        }
        case 'SET_QTY':{
            return {
                ...state,
                items: state.items.map(item=> item.id === action.id ? {...item, qty: Math.min(action.qty, item.stock)}: item)
                                    .filter(item => item.qty > 0)
            }
        }
        case 'CLEAR':{
            return {
                ...state,
                items:[]
            }
        }
        default:
            return state;
    }
}
