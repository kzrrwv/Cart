import { useDispatch } from 'react-redux'
import { increment, decrement } from '../store/cartSlice'

function CartItem({ item }) {
  const dispatch = useDispatch()

  return (
    <div className="card">
      <h2>{item.title}</h2>

      <div className="controls">
        <button onClick={() => dispatch(decrement(item.id))}>
          -
        </button>

        <span>{item.count}</span>

        <button onClick={() => dispatch(increment(item.id))}>
          +
        </button>
      </div>
    </div>
  )
}

export default CartItem