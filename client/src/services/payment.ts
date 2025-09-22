import api from './api';

interface TicketData {
  name: string;
  email: string;
  phone: string;
  location: string;
  ticketType: string;
}

export const buyTicket = async (data: TicketData) => {
  return api.post('/tickets', data);
};
