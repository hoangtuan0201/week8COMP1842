module.exports = function(app) {
    const TodoList = require('../controllers/todoListController');




    // alias routes using more conventional '/tasks' path
    app.route('/tasks')
        .get(TodoList.list_all_tasks)
        .post(TodoList.create_a_task);

    app.route('/tasks/:taskId')
        .get(TodoList.read_a_task)
        .put(TodoList.update_a_task)
        .delete(TodoList.delete_a_task);
}