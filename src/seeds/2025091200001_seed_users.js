const bcrypt = require('bcrypt');

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('users').del();

  // Hash passwords
  const hashedPassword = await bcrypt.hash('12345678', 10);

  // Insert users with hashed passwords
  return knex('users').insert([
    { name: 'Jane Doe', email: 'janedoe@gmail.com', password: hashedPassword },
    { name: 'John Doe', email: 'johndoe@gmail.com', password: hashedPassword },
  ]);
};
