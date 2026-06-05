const express = require('express')
const { AddService, GetAllServices, GetOneService, DeleteService, UpdateService } = require('../Controllers/Service')

const serviceRouter = express.Router()


serviceRouter.post('/AddServicer', AddService)

serviceRouter.get('/GetAllServices', GetAllServices)

serviceRouter.get('/GetOneServicer/:id', GetOneService)

serviceRouter.delete('/DeleteServicer/:id', DeleteService)

serviceRouter.put('/UpdateServicer/:id', UpdateService)


module.exports = serviceRouter