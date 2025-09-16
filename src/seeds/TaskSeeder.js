/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('tasks').del()
  await knex('tasks').insert([
    // User 1 tasks
    {user_id: 1, task_name: 'Jogging', status: 'not_started'},
    {user_id: 1, task_name: 'Feed the dogs', status: 'not_started'},
    {user_id: 1, task_name: 'Read some books', status: 'not_started'},
    {user_id: 1, task_name: 'Laundry', status: 'ongoing'},
    {user_id: 1, task_name: 'Write journal', status: 'not_started'},
    {user_id: 1, task_name: 'Morning meditation', status: 'completed'},
    {user_id: 1, task_name: 'Clean bedroom', status: 'completed'},
    {user_id: 1, task_name: 'Grocery shopping', status: 'ongoing'},
    {user_id: 1, task_name: 'Water the plants', status: 'not_started'},
    {user_id: 1, task_name: 'Online course - lesson 3', status: 'ongoing'},
    {user_id: 1, task_name: 'Organize closet', status: 'completed'},

    // User 2 tasks
    {user_id: 2, task_name: 'Grocery', status: 'completed'},
    {user_id: 2, task_name: 'Clean the house', status: 'completed'},
    {user_id: 2, task_name: 'Call plumber', status: 'not_started'},
    {user_id: 2, task_name: 'Pay bills', status: 'ongoing'},
    {user_id: 2, task_name: 'Car wash', status: 'not_started'},
    {user_id: 2, task_name: 'Reply to emails', status: 'completed'},
    {user_id: 2, task_name: 'Weekly report', status: 'not_started'},
    {user_id: 2, task_name: 'Doctor appointment', status: 'ongoing'},
    {user_id: 2, task_name: 'Gym workout', status: 'completed'},
    {user_id: 2, task_name: 'Dinner with family', status: 'not_started'},
    {user_id: 2, task_name: 'Finish book', status: 'ongoing'}
  ]);
};
