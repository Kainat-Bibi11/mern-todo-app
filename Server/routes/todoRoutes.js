const express = require('express')
const router = express.Router()
const addTodo = require('../controllers/addTodo')
const updateTodo = require('../controllers/updateTodo')
const getTodo = require('../controllers/getTodo')
const deleteTodo = require('../controllers/deleteTodo')

router.post('/add' , addTodo)
router.put('/update' , updateTodo)
router.get('/get' , getTodo)
router.delete('/delete',deleteTodo)

module.exports = router