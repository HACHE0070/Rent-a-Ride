import { Router } from 'express';
import { getTripById, getTrips } from '../controllers/trips.controller';

const router = Router();

router.get('/', getTrips);
router.get('/:id', getTripById);

export default router;
