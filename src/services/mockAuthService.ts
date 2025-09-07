import { User } from '../types';

// خدمة مصادقة وهمية للتطوير
export class MockAuthService {
  private static currentUser: User | null = null;

  // تسجيل الدخول
  static async signIn(email: string, password: string): Promise<User> {
    // محاكاة تأخير الشبكة
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (email === 'test@example.com' && password === 'password123') {
      const user: User = {
        id: 'mock-user-1',
        email: 'test@example.com',
        name: 'مستخدم تجريبي',
        phone: '+201234567890',
        createdAt: new Date(),
      };
      this.currentUser = user;
      return user;
    }
    
    throw new Error('بيانات الدخول غير صحيحة');
  }

  // إنشاء حساب جديد
  static async signUp(email: string, password: string, name: string, phone?: string): Promise<User> {
    // محاكاة تأخير الشبكة
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user: User = {
      id: `mock-user-${Date.now()}`,
      email,
      name,
      phone,
      createdAt: new Date(),
    };
    
    this.currentUser = user;
    return user;
  }

  // تسجيل الخروج
  static async signOut(): Promise<void> {
    this.currentUser = null;
  }

  // الحصول على المستخدم الحالي
  static getCurrentUser(): User | null {
    return this.currentUser;
  }

  // تحديث البروفايل
  static async updateProfile(userId: string, updates: Partial<User>): Promise<void> {
    if (this.currentUser && this.currentUser.id === userId) {
      this.currentUser = { ...this.currentUser, ...updates };
    }
  }
}
