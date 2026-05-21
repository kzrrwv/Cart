import { createSlice } from '@reduxjs/toolkit'

const defaultState = [
  { id: 1, title: 'Велосипед', count: 5 },
  { id: 2, title: 'Самокат', count: 4 },
  { id: 3, title: 'Гантели', count: 7 },
  { id: 4, title: 'Ракетки', count: 1 }
]

const cartSlice = createSlice({
  name: 'cart',
  initialState: defaultState,

  reducers: {
    increment(state, action) {
      const item = state.find(el => el.id === action.payload)

      if (item && item.count < 25) {
        item.count += 1
      }
    },

    decrement(state, action) {
      const index = state.findIndex(el => el.id === action.payload)

      if (index !== -1) {
        state[index].count -= 1

        if (state[index].count < 1) {
          state.splice(index, 1)
        }
      }
    },

    addItem(state, action) {
      state.push({
        id: Date.now(),
        title: action.payload,
        count: 1
      })
    }
  }
})

export const { increment, decrement, addItem } = cartSlice.actions

export default cartSlice.reducer