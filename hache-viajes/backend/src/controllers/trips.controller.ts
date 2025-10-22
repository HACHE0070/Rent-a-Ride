import { Request, Response } from 'express';
import { seedTrips } from '../models/Trip';

export const getTrips = (_req: Request, res: Response) => {
  res.json(seedTrips);
};

export const getTripById = (req: Request, res: Response) => {
  const { id } = req.params;
  const trip = seedTrips.find((t) => t.id === id);
  if (!trip) {
    return res.status(404).json({ message: 'Trip not found' });
  }
  return res.json(trip);
};
