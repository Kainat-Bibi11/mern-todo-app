const Todo = require('../models/todo')

const deleteTodo = async(req,res,next) => {
    const todoId = req.query.todoId
try {
    const findTodo = await Todo.findById(todoId);
    if(!findTodo){
        const error = new Error('invalid todo id')
        error.statusCode = 400;
        throw error;
    }
    await Todo.findByIdAndDelete(todoId)
    
    res.status(200).json({message:"successfully deleted"})
} catch (error) {
    next(error)
}
}
module.exports = deleteTodo