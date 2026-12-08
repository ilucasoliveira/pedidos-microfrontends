export const ADD_DISH = 'mesa:adicionar-prato';
export const currency = cents =>
  (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
