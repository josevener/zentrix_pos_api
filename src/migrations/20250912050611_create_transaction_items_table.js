/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('transaction_items', (table) => {
    table.specificType('id', 'SERIAL').primary();
    table.integer('transaction_id').unsigned().references('id').inTable('transactions').onDelete('CASCADE');
    table.integer('product_id').unsigned().references('id').inTable('products').onDelete('SET NULL');
    table.integer('quantity').notNullable();
    table.specificType('price', 'NUMERIC(10,2)').notNullable();
    table.specificType('subtotal', 'NUMERIC(10,2)').notNullable();
    table.timestamp('created_at').defaultTo(knex.fn.now()).notNullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
   return knex.schema.dropTableIfExists('transaction_items');
};
