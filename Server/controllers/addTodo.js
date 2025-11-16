const Todo = require('../models/todo')

const addTodo = async(req,res,next) => {
    const {title} = req.body;
    try {
        
        const newTodo = new Todo({
            title
        })
        await newTodo.save()
        res.status(200).json({message:'add successfully'})

    } catch (error) {
        next(error)
    }
}
module.exports = addTodo