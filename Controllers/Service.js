const Service = require("../Models/Service")

exports.AddService =async(req, res)=>{
    try {


               const nouveau = new Service(req.body)

        await nouveau.save()

        res.status(200).send({msg : "Service added", nouveau})
    } catch (error) {
       res.status(500).send('Could not add service') 
    }
}

exports.GetAllServices=async(req, res)=>{
    try {
        const services = await Service.find()

        res.status(200).send({msg :'List des services', services})
    } catch (error) {
        res.status(500).send('Could not get services')
    }
}

exports.GetOneService= async (req, res)=>{
    try {
        const {id} = req.params

        const service = await Service.findById(id)

        res.status(200).send({msg : "Service details", service})
    } catch (error) {
        res.status(500).send('Could not get service')
    }
}

exports.DeleteService= async(req, res)=>{
    try {
        const {id} = req.params

        await Service.findByIdAndDelete(id)

        res.status(200).send('Service deleted')
    } catch (error) {
        res.status(500).send('Could not delete service')
    }
}

exports.UpdateService = async(req, res)=>{
    try {
        const {id} = req.params

        await Service.findByIdAndUpdate(id, {$set : req.body})

        res.status(200).send('Service updated')
    } catch (error) {
        res.status(500).send('Could not update Service')
    }
}