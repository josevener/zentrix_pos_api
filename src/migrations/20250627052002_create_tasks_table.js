/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('tasks', table => {
    table.increments('id');
    table.integer('user_id').nullable();
    table.string('task_name').notNullable();
    table.string('status').defaultTo('not_started');
    table.timestamp('created_at').defaultTo(knex.fn.now()).notNullable();

    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
   return knex.schema.dropTable('tasks');
};