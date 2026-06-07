import express from 'express';
import {
    data,
    login
} from '../Controller/controller.js'

const router = express.Router()

router.post('/gamecredentials',data)
router.post('/logindetails',login)

export default router