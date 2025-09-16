/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('inventory').del();
  await knex('inventory').insert([
    { product_id: 101, stock_quantity: 100, low_stock_threshold: 10, last_updated: knex.fn.now() },
    { product_id: 102, stock_quantity: 50, low_stock_threshold: 5, last_updated: knex.fn.now() },
    { product_id: 103, stock_quantity: 30, low_stock_threshold: 5, last_updated: knex.fn.now() },
    { product_id: 104, stock_quantity: 80, low_stock_threshold: 10, last_updated: knex.fn.now() },
    { product_id: 105, stock_quantity: 20, low_stock_threshold: 3, last_updated: knex.fn.now() },
    { product_id: 106, stock_quantity: 40, low_stock_threshold: 5, last_updated: knex.fn.now() },
    { product_id: 107, stock_quantity: 60, low_stock_threshold: 8, last_updated: knex.fn.now() },
  ]);
};
