import qrcode from 'qrcode';
import crypto from 'crypto';
import { config } from '../config';

interface QrCodeData {
  ticketId: string;
  name: string;
  phone: string;
}

export const generateQrCode = async (data: QrCodeData) => {
  const dataString = JSON.stringify(data);
  const hmac = crypto.createHmac('sha256', config.hmacSecretKey).update(dataString).digest('hex');
  const payload = `${Buffer.from(dataString).toString('base64')}.${hmac}`;
  return qrcode.toDataURL(payload);
};

export const verifyQrCode = (qrCode: string) => {
  const [dataString, hmac] = qrCode.split('.');
  const data = JSON.parse(Buffer.from(dataString, 'base64').toString('utf-8'));
  const expectedHmac = crypto.createHmac('sha256', config.hmacSecretKey).update(JSON.stringify(data)).digest('hex');

  if (hmac !== expectedHmac) {
    return null;
  }

  return data as QrCodeData;
};
