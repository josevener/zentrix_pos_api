/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('discounts').del();
  await knex('discounts').insert([
    {
      transaction_id: 1,
      type: 'percent',
      value: 10.00,
      description: '10% off promotion',
      created_at: knex.fn.now(),
    },
    {
      transaction_id: 3,
      type: 'fixed',
      value: 2.00,
      description: 'Fixed discount for loyalty',
      created_at: knex.fn.now(),
    },
  ]);
};
