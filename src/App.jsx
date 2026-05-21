import { useSelector, useDispatch } from 'react-redux'
import CartItem from './components/CartItem'
import { addItem } from './store/cartSlice'

function App() {
  const cart = useSelector(state => state.cart)
  const dispatch = useDispatch()

  const handleAddItem = () => {
    const title = prompt('Введите название товара')

    if (title && title.trim()) {
      dispatch(addItem(title))
    }
  }

  return (
    <div className="app">
      <h1>Корзина товаров</h1>

      <button className="add-btn" onClick={handleAddItem}>
        Добавить товар
      </button>

      <div className="list">
        {cart.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default App