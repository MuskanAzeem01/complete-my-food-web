import { createContext, useContext, useEffect, useState } from 'react'
const CartContext = createContext(null)
export function CartProvider({children}) {
  const [cart,setCart] = useState(()=>JSON.parse(localStorage.getItem('spicybite-cart') || '[]'))
  useEffect(()=>localStorage.setItem('spicybite-cart',JSON.stringify(cart)),[cart])
  const add = food => setCart(old => { const found=old.find(x=>x.id===food.id); return found ? old.map(x=>x.id===food.id?{...x,qty:x.qty+1}:x) : [...old,{...food,qty:1}] })
  const remove = id => setCart(old=>old.filter(x=>x.id!==id))
  const changeQty = (id,qty) => setCart(old=>qty<=0?old.filter(x=>x.id!==id):old.map(x=>x.id===id?{...x,qty}:x))
  const clear = ()=>setCart([])
  const count=cart.reduce((sum,item)=>sum+item.qty,0)
  const total=cart.reduce((sum,item)=>sum+item.price*item.qty,0)
  return <CartContext.Provider value={{cart,add,remove,changeQty,clear,count,total}}>{children}</CartContext.Provider>
}
export const useCart=()=>useContext(CartContext)