const getCartFromLocalStorage = ()=>
{
    const cart = localStorage.getItem("cart");
    if(cart)
        {
            const realCart = JSON.parse(cart);
            return realCart;
        } 
        return [];
}

const removeCartFromLocalStorage = id =>
{
    const storedCart = getCartFromLocalStorage();
    const removeCart = storedCart.filter(cart => cart !== id)
   localStorage.setItem("cart",JSON.stringify(removeCart))
    
}

const setItemToLocalStorage = (id)=>
{
    const allCart = getCartFromLocalStorage();
    if(allCart.includes(id))
    {
        alert("This apps already installed")
    }
    else{
        allCart.push(id)
        const setCart = JSON.stringify(allCart)
        localStorage.setItem("cart",setCart)
    }

}
export{setItemToLocalStorage,getCartFromLocalStorage,removeCartFromLocalStorage}