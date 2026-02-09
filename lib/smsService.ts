import { SMSNotification } from './types';

class MockSMSService {
  private notifications: SMSNotification[] = [];
  private listeners: Array<() => void> = [];

  subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach(l => l());
  }

  async sendSMS(params: {
    parentId: string;
    parentName: string;
    parentPhone: string;
    studentName: string;
    className: string;
    date: string;
  }): Promise<SMSNotification> {
    // Simulate network delay (100-300ms)
    await new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 200));

    const formattedDate = new Date(params.date).toLocaleDateString('en-ZA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const message =
      `ParentPing Alert: Dear ${params.parentName}, this is to inform you that ` +
      `${params.studentName} (${params.className}) was marked absent on ${formattedDate}. ` +
      `Please contact the school office if you have any questions.`;

    // Simulate a small chance of failure (5%)
    const succeeded = Math.random() > 0.05;

    const notification: SMSNotification = {
      id: `sms-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      parentId: params.parentId,
      parentName: params.parentName,
      parentPhone: params.parentPhone,
      studentName: params.studentName,
      className: params.className,
      message,
      sentAt: new Date().toISOString(),
      status: succeeded ? 'sent' : 'failed',
    };

    this.notifications.push(notification);
    this.notifyListeners();

    if (succeeded) {
      console.log(`[SMS SENT] To: ${params.parentPhone} (${params.parentName})`);
    } else {
      console.warn(`[SMS FAILED] To: ${params.parentPhone} (${params.parentName})`);
    }
    console.log(`[SMS] Message: ${message}`);

    return notification;
  }

  getNotifications(): SMSNotification[] {
    return [...this.notifications].reverse();
  }

  getNotificationCount(): number {
    return this.notifications.length;
  }

  getSentCount(): number {
    return this.notifications.filter(n => n.status === 'sent').length;
  }

  getFailedCount(): number {
    return this.notifications.filter(n => n.status === 'failed').length;
  }

  clearNotifications(): void {
    this.notifications = [];
    this.notifyListeners();
  }
}

export const smsService = new MockSMSService();
