import { useState } from 'react';
import { ADD_DISH, currency } from '../../../shared/contract';

const dishes = [
  { id: 'risoto', name: 'Risoto de cogumelos', description: 'Arroz arbóreo, mix de cogumelos e parmesão.', cents: 4200 },
  { id: 'moqueca', name: 'Moqueca de banana', description: 'Banana-da-terra, leite de coco e arroz branco.', cents: 3800 },
  { id: 'nhoque', name: 'Nhoque ao sugo', description: 'Massa de batata com molho de tomate e manjericão.', cents: 3500 },
];

export default function Cardapio() {
  const [last, setLast] = useState('');
  function add(dish) {
    window.dispatchEvent(new CustomEvent(ADD_DISH, { detail: dish }));
    setLast(dish.name);
  }
  return <section><h2>Cardápio</h2>{dishes.map(dish =>
    <article key={dish.id}><h3>{dish.name}</h3><p>{dish.description}</p>
      <div className="line"><strong>{currency(dish.cents)}</strong>
        <button onClick={() => add(dish)}>Adicionar ao pedido</button></div>
    </article>)}<p role="status">{last && last + ' adicionado.'}</p></section>;
}
