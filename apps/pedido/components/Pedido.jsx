import { useEffect, useState } from 'react';
import { ADD_DISH, currency } from '../../../shared/contract';

export default function Pedido() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    function receive({ detail: dish }) {
      if (!dish || typeof dish.id !== 'string' || typeof dish.name !== 'string' ||
          !Number.isSafeInteger(dish.cents) || dish.cents < 0) return;
      setItems(previous => previous.some(item => item.id === dish.id)
        ? previous.map(item => item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...previous, { ...dish, quantity: 1 }]);
    }
    window.addEventListener(ADD_DISH, receive);
    return () => window.removeEventListener(ADD_DISH, receive);
  }, []);
  const total = items.reduce((sum, item) => sum + item.cents * item.quantity, 0);
  return <section aria-live="polite"><h2>Seu pedido</h2>
    {items.length ? <ul>{items.map(item => <li key={item.id}>
      {item.quantity} × {item.name} · {currency(item.quantity * item.cents)}
    </li>)}</ul> : <p>Escolha um prato para começar.</p>}
    <div className="line"><strong>Total</strong><strong>{currency(total)}</strong></div>
  </section>;
}
