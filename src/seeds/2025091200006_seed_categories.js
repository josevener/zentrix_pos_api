/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('categories').del();
  await knex('categories').insert([
    { id: 1, name: 'Beverages', description: 'Drinks and beverages', created_at: knex.fn.now() },
    { id: 2, name: 'Food & Beverages', description: 'Prepared food items', created_at: knex.fn.now() },
    { id: 3, name: 'Personal Hygiene', description: 'Personal care products', created_at: knex.fn.now() },
    { id: 4, name: 'Laundry Care', description: 'Laundry and cleaning products', created_at: knex.fn.now() },
    { id: 5, name: 'Snacks & Confectionery', description: 'Snacks and sweets', created_at: knex.fn.now() },
  ]);
};
