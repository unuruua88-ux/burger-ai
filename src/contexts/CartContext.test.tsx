import { act, renderHook } from '@testing-library/react';
import { CartProvider, useCart } from './CartContext';

const burger = { id: 'a', name: 'Тест', ingredients: ['1', '4'], totalPrice: 3000 };
const setup = () => renderHook(() => useCart(), { wrapper: CartProvider });

beforeEach(() => localStorage.clear());

test('ижил бүргер нэмэхэд тоо нь өсөж, нийт үнэ бодогдоно', () => {
  const { result } = setup();
  act(() => result.current.addToCart(burger));
  act(() => result.current.addToCart(burger));
  act(() => result.current.addToCart({ ...burger, id: 'b', totalPrice: 500 }));
  expect(result.current.cartItems).toHaveLength(2);
  expect(result.current.getTotalItems()).toBe(3);
  expect(result.current.getTotalPrice()).toBe(6500);
});

test('тоог 0 болгоход сагснаас хасагдана', () => {
  const { result } = setup();
  act(() => result.current.addToCart(burger));
  act(() => result.current.updateQuantity('a', 0));
  expect(result.current.cartItems).toEqual([]);
});

test('хуудас дахин ачаалахад сагс хадгалагдана', () => {
  const first = setup();
  act(() => first.result.current.addToCart(burger));
  first.unmount();
  expect(setup().result.current.getTotalItems()).toBe(1);
});
