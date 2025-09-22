import axios from 'axios';
import { config } from '../config';
import logger from '../utils/logger';

const getMpesaToken = async () => {
  const auth = Buffer.from(`${config.mpesa.consumerKey}:${config.mpesa.consumerSecret}`).toString('base64');
  try {
    const response = await axios.get('https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials', {
      headers: { Authorization: `Basic ${auth}` },
    });
    return response.data.access_token;
  } catch (error) {
    logger.error('Failed to get M-Pesa token', error);
    throw new Error('Failed to get M-Pesa token');
  }
};

export const initiateSTKPush = async (amount: number, phone: string, accountReference: string, transactionDesc: string) => {
  try {
    const token = await getMpesaToken();
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, -3);
    const password = Buffer.from(`${config.mpesa.businessShortCode}${config.mpesa.passkey}${timestamp}`).toString('base64');

    await axios.post(
      'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
      {
        BusinessShortCode: config.mpesa.businessShortCode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: amount,
        PartyA: phone,
        PartyB: config.mpesa.businessShortCode,
        PhoneNumber: phone,
        CallBackURL: config.mpesa.callbackUrl,
        AccountReference: accountReference,
        TransactionDesc: transactionDesc,
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
  } catch (error) {
    logger.error('Failed to initiate STK push', error);
    throw new Error('Failed to initiate STK push');
  }
};
