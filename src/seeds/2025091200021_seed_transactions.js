/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('transactions').del();
  await knex('transactions').insert([
    {
      id: 1,
      user_id: 2,
      subtotal: 10.50,
      discount_amount: 1.05,
      vatable: 9.45,
      vat: 1.13,
      total: 10.58,
      status: 'completed',
      created_at: knex.fn.now(),
    },
    {
      id: 2,
      user_id: 2,
      subtotal: 15.00,
      discount_amount: 0.00,
      vatable: 15.00,
      vat: 1.80,
      total: 16.80,
      status: 'completed',
      created_at: knex.fn.now(),
    },
    {
      id: 3,
      user_id: 2,
      subtotal: 9.50,
      discount_amount: 2.00,
      vatable: 7.50,
      vat: 0.90,
      total: 8.40,
      status: 'completed',
      created_at: knex.fn.now(),
    },
  ]);
};
