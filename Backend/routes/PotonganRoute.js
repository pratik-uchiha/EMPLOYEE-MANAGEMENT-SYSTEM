import express from 'express';
import {
    viewPotonganGaji,
    createPotonganGaji,
    updatePotonganGaji,
    deletePotonganGaji
} from "../controllers/TransaksiController.js";
import { adminOnly, verifyUser } from '../middleware/AuthUser.js'

const router = express.Router();

router.get('/potongan_gaji', verifyUser, adminOnly, viewPotonganGaji);
router.post('/potongan_gaji', verifyUser, adminOnly, createPotonganGaji);
router.patch('/potongan_gaji/:id', verifyUser, adminOnly, updatePotonganGaji);
router.delete('/potongan_gaji/:id', verifyUser, adminOnly, deletePotonganGaji);

export default router;
