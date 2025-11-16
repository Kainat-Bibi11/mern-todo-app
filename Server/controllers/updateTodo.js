const Todo = require('../models/todo')

const updateTodo = async (req, res, next) => {
    const todoId = req.query.todoId
    const { title } = req.body
    try {
        const findTodo = await Todo.findById(todoId)
        if (!findTodo) {
            const error = new Error('invalid todo id');
            error.statusCode = 400;
            throw error;
        }
        findTodo.title = title
        await findTodo.save()
        res.status(200).json({ message: 'todo updated' })
    } catch (error) {
        next(error)
    }
}
module.exports = updateTodo