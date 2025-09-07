import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { User } from '../types';

export class AuthService {
  // تسجيل الدخول
  static async signIn(email: string, password: string): Promise<User> {
    try {
      const userCredential = await auth().signInWithEmailAndPassword(email, password);
      const userDoc = await firestore()
        .collection('users')
        .doc(userCredential.user.uid)
        .get();
      
      if (userDoc.exists) {
        return { id: userCredential.user.uid, ...userDoc.data() } as User;
      } else {
        throw new Error('بيانات المستخدم غير موجودة');
      }
    } catch (error) {
      throw error;
    }
  }

  // إنشاء حساب جديد
  static async signUp(email: string, password: string, name: string): Promise<User> {
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(email, password);
      const newUser: User = {
        id: userCredential.user.uid,
        email,
        name,
        createdAt: new Date(),
      };

      await firestore()
        .collection('users')
        .doc(userCredential.user.uid)
        .set(newUser);

      return newUser;
    } catch (error) {
      throw error;
    }
  }

  // تسجيل الخروج
  static async signOut(): Promise<void> {
    try {
      await auth().signOut();
    } catch (error) {
      throw error;
    }
  }

  // الحصول على المستخدم الحالي
  static getCurrentUser(): User | null {
    const user = auth().currentUser;
    return user ? { id: user.uid, email: user.email || '', name: user.displayName || '' } as User : null;
  }

  // تحديث البروفايل
  static async updateProfile(userId: string, updates: Partial<User>): Promise<void> {
    try {
      await firestore()
        .collection('users')
        .doc(userId)
        .update(updates);
    } catch (error) {
      throw error;
    }
  }
}

