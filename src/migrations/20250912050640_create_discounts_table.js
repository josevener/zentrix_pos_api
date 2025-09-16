/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.raw("CREATE TYPE discount_type AS ENUM ('percent', 'fixed')");
  return knex.schema.createTable("discounts", (table) => {
    table.specificType("id", "SERIAL").primary();
    table
      .integer("transaction_id")
      .unsigned()
      .references("id")
      .inTable("transactions")
      .onDelete("CASCADE");
    table.specificType("type", "discount_type").notNullable();
    table.specificType("value", "NUMERIC(10,2)").notNullable();
    table.text("description").nullable();
    table.timestamp("created_at").defaultTo(knex.fn.now()).notNullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTableIfExists("discounts");
  await knex.raw("DROP TYPE IF EXISTS discount_type");
};
