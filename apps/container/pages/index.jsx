import { lazy, Suspense, useEffect, useState } from 'react';

const Cardapio = lazy(() => import('cardapio/Cardapio'));
const Pedido = lazy(() => import('pedido/Pedido'));

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // A mesma fronteira evita liberar o cardápio enquanto o pedido carrega.
  const loading = <p role="status">Carregando cardápio e pedido…</p>;
  return <main><h1>Mesa de Casa</h1>{mounted ?
    <Suspense fallback={loading}><div className="layout"><Cardapio /><Pedido /></div></Suspense>
    : loading}</main>;
}
