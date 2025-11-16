const Todo = require('../models/todo')

const getTodo = async(req,res,next) => {
    try {
        const todo = await Todo.find()
        res.status(200).json({message:'success' , todo})
    } catch (error) {
        next(error)
    }
}
module.exports = getTodo