import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { initiateSTKPush } from '../services/mpesaService';
import { generateQrCode } from '../services/qrService';
import { sendTicketEmail } from '../services/emailService';

const prisma = new PrismaClient();

export const buyTicket = async (req: Request, res: Response) => {
  const { name, email, phone, location, ticketType } = req.body;

  const amount = ticketType === 'MEMBER' ? 150 : 300;

  const user = await prisma.user.create({
    data: { name, email, phone, location },
  });

  const ticket = await prisma.ticket.create({
    data: {
      userId: user.id,
      ticketType,
      qrCode: '', // Will be generated after payment
    },
  });

  const payment = await prisma.payment.create({
    data: {
      ticketId: ticket.id,
      amount,
    },
  });

  await initiateSTKPush(amount, phone, 'Ticket Payment', ticket.id);

  res.status(201).json({ message: 'Ticket purchase initiated. Please check your phone to complete the payment.' });
};

export const mpesaCallback = async (req: Request, res: Response) => {
  const { Body } = req.body;

  if (Body.stkCallback.ResultCode === 0) {
    const ticketId = Body.stkCallback.CallbackMetadata.Item.find((item: any) => item.Name === 'TicketID').Value;
    const mpesaReceiptNumber = Body.stkCallback.CallbackMetadata.Item.find((item: any) => item.Name === 'MpesaReceiptNumber').Value;

    await prisma.payment.update({
      where: { ticketId },
      data: { status: 'PAID', mpesaReceiptNumber },
    });

    const ticket = await prisma.ticket.findUnique({ where: { id: ticketId }, include: { user: true } });

    if (ticket) {
      const qrCode = await generateQrCode({ ticketId: ticket.id, name: ticket.user.name, phone: ticket.user.phone });
      await prisma.ticket.update({ where: { id: ticketId }, data: { qrCode } });
      await sendTicketEmail(ticket.user.email, qrCode);
    }
  }

  res.status(200).json({ message: 'Callback received' });
};
