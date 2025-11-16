const express = require('express')
const formRoute = express.Router()
const {getFormData} = require('../controllers/formController')

formRoute.post('/get-form',getFormData)

module.exports = formRoute