import express from 'express';
import {
    viewDataKehadiran,
    createDataKehadiran,
    updateDataKehadiran,
    deleteDataKehadiran,
    viewDataGaji
} from "../controllers/TransaksiController.js";
import { adminOnly, verifyUser } from '../middleware/AuthUser.js'

const router = express.Router();

router.get('/data_kehadiran', verifyUser, adminOnly, viewDataKehadiran);
router.post('/data_kehadiran', verifyUser, adminOnly, createDataKehadiran);
router.patch('/data_kehadiran/update/:id', verifyUser, adminOnly, updateDataKehadiran);
router.delete('/data_kehadiran/:id', verifyUser, adminOnly, deleteDataKehadiran);
router.get('/data_gaji', verifyUser, adminOnly, viewDataGaji);

export default router;