import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { verifyQrCode } from '../services/qrService';

const prisma = new PrismaClient();

export const getAttendees = async (req: Request, res: Response) => {
  const attendees = await prisma.user.findMany({
    include: {
      tickets: {
        include: {
          payment: true,
        },
      },
    },
  });

  res.json(attendees);
};

export const checkIn = async (req: Request, res: Response) => {
  const { qrCode } = req.body;

  const data = verifyQrCode(qrCode);

  if (!data) {
    return res.status(400).json({ message: 'Invalid QR code' });
  }

  const ticket = await prisma.ticket.findUnique({ where: { id: data.ticketId } });

  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  if (ticket.isCheckedIn) {
    return res.status(400).json({ message: 'Ticket already checked in' });
  }

  await prisma.ticket.update({
    where: { id: data.ticketId },
    data: { isCheckedIn: true },
  });

  res.json({ message: 'Check-in successful' });
};
