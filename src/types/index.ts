export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female';
  createdAt: Date;
}

export interface LabTest {
  id: string;
  userId: string;
  testName: string;
  testDate: Date;
  results: LabResult[];
  notes?: string;
  labName?: string;
  doctorName?: string;
  imageUri?: string; // رابط الصورة
}

export interface LabResult {
  parameter: string;
  value: string | number;
  unit: string;
  normalRange: string;
  status: 'normal' | 'high' | 'low' | 'critical';
}

export interface ComparisonData {
  test1: LabTest;
  test2: LabTest;
  differences: ParameterDifference[];
}

export interface ParameterDifference {
  parameter: string;
  value1: string | number;
  value2: string | number;
  change: 'increased' | 'decreased' | 'same';
  percentageChange?: number;
}
