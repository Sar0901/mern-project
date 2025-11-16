const form = require('../model/formModel')
const bcrypt = require('bcrypt')

const getFormData = async (req,res) => {
    try {
        
        const {name, age,email,password } = req.body;
        const hashedPassword = await bcrypt.hash(password,10)
        const newForm = await form.create({
            name,
            age,
            email,
            password:hashedPassword
        })
    
    
        res.send({message:"hello from backend",newForm})
    } catch (err) {
        res.send({message:"error"});
    }
}

module.exports = {getFormData}