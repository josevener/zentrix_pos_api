/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('task_logs', (table) => {
    table.increments('id');
    table.integer('task_id').unsigned().notNullable();
    table.string('old_text_task').notNullable();
    table.string('new_text_task').notNullable();
    table.integer('user_id').unsigned().notNullable();
    table.enum('action', ['update', 'delete', 'create']).notNullable().defaultTo('update');
    table.timestamp('created_at').defaultTo(knex.fn.now()).notNullable();
    
    table.foreign('task_id').references('id').inTable('tasks').onDelete('CASCADE');
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
})
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('task_logs');
};
