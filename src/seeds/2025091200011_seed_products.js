/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('products').del();
  await knex('products').insert([
    { id: 101, name: 'Coffee', barcode: 'BC101', price: 3.00, category_id: 1, created_at: knex.fn.now() },
    { id: 102, name: 'Bagel', barcode: 'BC102', price: 2.50, category_id: 2, created_at: knex.fn.now() },
    { id: 103, name: 'Sandwich', barcode: 'BC103', price: 5.00, category_id: 2, created_at: knex.fn.now() },
    { id: 104, name: 'Tea', barcode: 'BC104', price: 2.00, category_id: 1, created_at: knex.fn.now() },
    { id: 105, name: 'Shampoo', barcode: 'BC105', price: 8.00, category_id: 3, created_at: knex.fn.now() },
    { id: 106, name: 'Laundry Soap', barcode: 'BC106', price: 4.00, category_id: 4, created_at: knex.fn.now() },
    { id: 107, name: 'Chocolate Bar', barcode: 'BC107', price: 1.50, category_id: 5, created_at: knex.fn.now() },
  ]);
};
