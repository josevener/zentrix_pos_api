/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('transaction_items').del();
  await knex('transaction_items').insert([
    { transaction_id: 1, product_id: 101, quantity: 2, price: 3.00, subtotal: 6.00, created_at: knex.fn.now() },
    { transaction_id: 1, product_id: 102, quantity: 1, price: 2.50, subtotal: 2.50, created_at: knex.fn.now() },
    { transaction_id: 1, product_id: 104, quantity: 1, price: 2.00, subtotal: 2.00, created_at: knex.fn.now() },
    { transaction_id: 2, product_id: 103, quantity: 3, price: 5.00, subtotal: 15.00, created_at: knex.fn.now() },
    { transaction_id: 3, product_id: 107, quantity: 3, price: 1.50, subtotal: 4.50, created_at: knex.fn.now() },
    { transaction_id: 3, product_id: 104, quantity: 2, price: 2.00, subtotal: 4.00, created_at: knex.fn.now() },
  ]);
};
