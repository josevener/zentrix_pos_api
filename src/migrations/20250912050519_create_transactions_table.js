/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.raw('CREATE TYPE transaction_status AS ENUM (\'completed\', \'voided\', \'refunded\')');
  return knex.schema.createTable('transactions', (table) => {
    table.specificType('id', 'SERIAL').primary();
    table.integer('user_id').unsigned().references('id').inTable('users').onDelete('SET NULL');
    table.specificType('subtotal', 'NUMERIC(10,2)').notNullable();
    table.specificType('discount_amount', 'NUMERIC(10,2)').notNullable().defaultTo(0);
    table.specificType('vatable', 'NUMERIC(10,2)').notNullable();
    table.specificType('vat', 'NUMERIC(10,2)').notNullable().defaultTo(0);
    table.specificType('total', 'NUMERIC(10,2)').notNullable();
    table.specificType('status', 'transaction_status').notNullable().defaultTo('completed');
    table.timestamp('created_at').defaultTo(knex.fn.now()).notNullable();
    table.timestamp('updated_at').nullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('transactions');
  await knex.raw('DROP TYPE IF EXISTS transaction_status');
};
