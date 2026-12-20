import { useReducer } from "react"
import { cartReducer, initialState, type Product } from "../reducers/cartReducer"
import { cartTotal } from "../utils/cartTotal";
import { formatKyat } from "../utils/formatKyat";

const products:Product[] = [
    {
        id: 1,
        name: 'Nike Air Force One',
        price: 200
    },
    {
        id: 2,
        name: 'Air Jordan',
        price: 350
    },
    {
        id: 3,
        name: 'Adidas Samba',
        price: 250
    },
    {
        id: 4,
        name: 'Onisuka',
        price: 230
    }
]


export default function CardDemo(){
    const [state , dispatch] = useReducer(cartReducer, initialState);

    const subTotal = state.items.reduce((sum,item)=> sum + item.price * item.qty,0);

    const totals = cartTotal(state.items, 0 , 5);

    const formattedTotal = formatKyat(totals);

    const handleAddToCart = (product:Product) => {
        dispatch({
            type: 'ADD_ITEM',
            product: product
        })
    }

    const handleClearCart = ()=> {
        dispatch({
            type: 'CLEAR'
        })
    }

    const handleRemoveFromCart = (id:number) => {
        dispatch({
            type: 'REMOVE_ITEM',
            id: id
        })
    }
    return(
        <div>
            <div>
                {products.map((product)=>(
                    <div key={product.id}>
                        <h3>{product.name}</h3>
                        <p>{product.price}</p>
                        <button onClick={()=>handleAddToCart(product)}>Add to Cart</button>
                    </div>
                ))}
            </div>

           {
                state && state.items.length >0 ? (
                    <div>
            <p>
                 items in the cart to checkout
            </p>

            <button onClick={handleClearCart}>
                Clear Cart
            </button>

            <div style={{marginBottom:"5px"}}>
                {state.items.map(item => (
                    <div key={item.id} style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap:'10px' }}>
            
                        <h3>{item.name}</h3>
                        <p>Price: {item.price}</p>
                        <p>quantity: {item.qty}</p>
                        <input type="number"
                            min={1}
                            value={item.qty}
                            onChange={(e)=>
                                dispatch({type: 'SET_QTY', id: item.id , qty: Number(e.target.value)})
                            }
                        />
                        <p> 
                           Amount : {item.price * item.qty}
                        </p>
                        <button onClick={()=> handleRemoveFromCart(item.id)}>
                            Remove
                        </button>
                    </div>
                ))}
            </div>

            <div>
                <p>Sub total: {subTotal} </p>
                <span>10% discount and 5% tax</span>
                <p>
                    Total : {formattedTotal}
                </p>
            </div>
        </div>
                ) : (
                    <div>
                        <h2>Empty Cart</h2>
                    </div>
                )
           }
        </div>

    )
}