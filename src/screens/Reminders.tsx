import { useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getCurrentUserId } from '../lib/db';
import { formatCurrency, cn } from '../lib/utils';
import { isPast, isToday, isTomorrow, differenceInDays } from 'date-fns';
import { Bell, Calendar, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AdBanner } from '../components/AdBanner';
import { askNotificationPermission } from '../lib/notifications';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';

export default function Reminders() {
  const transactions = useLiveQuery(() => db.transactions.filter(t => !t.userId || t.userId === getCurrentUserId()).toArray()) || [];
  const { t } = useTranslation();

  useEffect(() => {
    // Request permission when arriving on Reminders screen
    askNotificationPermission();
    scheduleNotifications();
  }, [transactions]);

  const scheduleNotifications = async () => {
    try {
      if (!Capacitor.isNativePlatform()) return;
      
      const perm = await LocalNotifications.checkPermissions();
      if (perm.display === 'granted') {
        const pending = await LocalNotifications.getPending();
        if (pending.notifications.length > 0) {
           await LocalNotifications.cancel(pending);
        }
        
        let counter = 1;
        for (const tx of dueTx) {
          const cust = customerMap[tx.customerId];
          if (cust && cust.netBalance > 0 && tx.dueDate) {
             const dueDate = new Date(tx.dueDate);
             if (dueDate.getTime() > new Date().getTime() || isToday(dueDate)) {
                // Schedule at 9 AM on the due date
                dueDate.setHours(9, 0, 0, 0);
                if (dueDate.getTime() > new Date().getTime()) {
                  await LocalNotifications.schedule({
                    notifications: [
                      {
                        title: `Payment Reminder: ${cust.name}`,
                        body: `You have to collect ${formatCurrency(tx.amount)} from ${cust.name} today.`,
                        id: counter++,
                        schedule: { at: dueDate },
                        sound: 'default'
                      }
                    ]
                  });
                }
             }
          }
        }
      }
    } catch (e) {
      console.log('Error scheduling local notifications', e);
    }
  };

  const customers = useLiveQuery(() => db.customers.filter(c => !c.userId || c.userId === getCurrentUserId()).toArray()) || [];
  
  const customerMap = customers.reduce((acc, c) => {
     if (c.id) acc[c.id] = c;
     return acc;
  }, {} as Record<number, any>);

  const dueTx = transactions
    .filter(tx => tx.dueDate && tx.type === 'udhaar')
    .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime());

  const upcomingReminders = dueTx.filter(tx => {
    const cust = customerMap[tx.customerId];
    return cust && cust.netBalance > 0;
  });

  return (
    <div className="flex-1 flex flex-col bg-gray-50 dark:bg-gray-950 h-full transition-colors duration-200">
      <div className="px-4 py-4 flex-shrink-0 flex justify-center items-center bg-white dark:bg-black z-40 border-b border-gray-100 dark:border-gray-900 transition-colors">
        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">{t('reminders')}</h1>
      </div>

      <div className="flex-1 overflow-y-auto w-full pb-8">
        <div className="p-4">
         <AdBanner />

         <div className="space-y-3 mt-4">
            {upcomingReminders.length === 0 ? (
               <div className="text-center py-10 text-gray-400 flex flex-col items-center">
                  <Bell size={40} className="text-gray-300 mb-3" />
                  {t('noReminders')}
               </div>
            ) : (
               upcomingReminders.map(tx => {
                 const dueDate = new Date(tx.dueDate!);
                 const past = isPast(dueDate) && !isToday(dueDate);
                 const today = isToday(dueDate);
                 const tmrw = isTomorrow(dueDate);
                 const days = Math.abs(differenceInDays(dueDate, new Date()));
                 
                 let dueText = '';
                 if (past) dueText = `${t('overdueBy')} ${days} ${t('days')}`;
                 else if (today) dueText = t('dueToday');
                 else if (tmrw) dueText = t('dueTomorrow');
                 else dueText = `${t('dueIn')} ${days} ${t('days')}`;

                 return (
                   <div key={tx.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col gap-3">
                     <div className="flex items-start justify-between">
                       <div className="flex items-center gap-3">
                          <div className={cn("w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg", past ? "bg-red-50 text-red-500" : (today ? "bg-orange-50 text-orange-500" : "bg-blue-50 text-blue-500"))}>
                             <Calendar size={20} />
                          </div>
                          <div>
                             <h3 className="font-bold text-gray-900 text-lg">{customerMap[tx.customerId]?.name || 'Unknown'}</h3>
                             <p className={cn(
                                "text-sm font-semibold mt-0.5",
                                past ? "text-red-500" : (today ? "text-orange-500" : "text-gray-500")
                             )}>
                                {dueText} 
                             </p>
                          </div>
                       </div>
                       <span className="font-bold text-red-500 text-lg">
                          {formatCurrency(tx.amount)}
                       </span>
                     </div>
                     
                     <div className="border-t border-gray-50 pt-3 flex gap-2">
                        <a href={`tel:${customerMap[tx.customerId]?.phone || ''}`} className="flex-1 flex items-center justify-center gap-2 bg-gray-50 text-gray-700 py-2.5 rounded-lg text-sm font-semibold active:bg-gray-100 transition-colors">
                           <Phone size={16} />
                           Call
                        </a>
                        <a href={`https://wa.me/${(customerMap[tx.customerId]?.phone || '').replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-[#E7FDEE] text-[#128C7E] py-2.5 rounded-lg text-sm font-bold active:opacity-80 transition-opacity">
                           WhatsApp
                        </a>
                     </div>
                   </div>
                 )
               })
            )}
         </div>
      </div>
    </div>
    </div>
  );
}
