import { useState } from 'react'
const Header = () =>
{
    const [active, setActive] = useState(false)
    const [darkMode, setDarkMode] = useState(false)

    const bodyStyle = {
    backgroundColor: darkMode ? '#333' : '#fff',
    transition: 'background-color 0.3s, color 0.3s', 
  };

    const BasketClick = () =>
    {
        setActive(!active)
        setDarkMode(!darkMode)
    }
    return(
        <>
        <body style={bodyStyle} >
        <img src="basket.svg" alt="" onClick={BasketClick}  />
        <div className={ active == true ? "basket": "basket_hidden"}>
            <h2 className="basketText">Корзина</h2>
            <div className="basketItems">
                <div className="item">
                    <img className="sneakersImg" src="sneakers1.png" alt="" />
                    <div className="itemText">
                        <p className="description">Мужские Кроссовки <br />
                             Nike Air Max 270</p>
                        <p className="price">12 999 руб.</p>
                    </div>
                </div>
                <div className="item">
                    <img className="sneakersImg" src="sneakers1.png" alt="" />
                    <div className="itemText">
                        <p className="description">Мужские Кроссовки <br />
                             Nike Air Max 270</p>
                        <p className="price">12 999 руб.</p>
                    </div>
                </div>
            </div>
        </div>
        </body>
        </>
    )   
}
export default Header