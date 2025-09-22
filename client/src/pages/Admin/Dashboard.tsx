import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import QrScanner from 'react-qr-scanner';

const AdminDashboard: React.FC = () => {
  const [attendees, setAttendees] = useState<any[]>([]);

  const fetchAttendees = async () => {
    const { data } = await api.get('/admin/attendees', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
    setAttendees(data);
  };

  useEffect(() => {
    fetchAttendees();
  }, []);

  const handleScan = async (data: any) => {
    if (data) {
      await api.post('/admin/check-in', { qrCode: data.text }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
      alert('Check-in successful');
      fetchAttendees(); // Refresh the list
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-kusda-green-800 mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-kusda-green-800 mb-4">QR Code Scanner</h2>
          <QrScanner onScan={handleScan} style={{ width: '100%' }} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-kusda-green-800 mb-4">Attendees</h2>
          <div className="bg-white shadow-md rounded my-6">
            <table className="min-w-max w-full table-auto">
              <thead>
                <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
                  <th className="py-3 px-6 text-left">Name</th>
                  <th className="py-3 px-6 text-left">Email</th>
                  <th className="py-3 px-6 text-center">Payment</th>
                  <th className="py-3 px-6 text-center">Checked In</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm font-light">
                {attendees.map((attendee) => (
                  <tr key={attendee.id} className="border-b border-gray-200 hover:bg-gray-100">
                    <td className="py-3 px-6 text-left whitespace-nowrap">{attendee.name}</td>
                    <td className="py-3 px-6 text-left">{attendee.email}</td>
                    <td className="py-3 px-6 text-center">
                      <span className={`${attendee.tickets[0]?.payment?.status === 'PAID' ? 'bg-green-200 text-green-600' : 'bg-yellow-200 text-yellow-600'} py-1 px-3 rounded-full text-xs`}>
                        {attendee.tickets[0]?.payment?.status || 'PENDING'}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-center">{attendee.tickets[0]?.isCheckedIn ? 'Yes' : 'No'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
