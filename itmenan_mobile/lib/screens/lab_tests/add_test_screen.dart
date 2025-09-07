import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import '../../theme/app_theme.dart';

class AddTestScreen extends StatefulWidget {
  const AddTestScreen({super.key});

  @override
  State<AddTestScreen> createState() => _AddTestScreenState();
}

class _AddTestScreenState extends State<AddTestScreen> {
  final _formKey = GlobalKey<FormState>();
  final _testNameController = TextEditingController();
  final _labNameController = TextEditingController();
  final _doctorNameController = TextEditingController();
  final _notesController = TextEditingController();
  
  DateTime _selectedDate = DateTime.now();
  String _selectedTestType = '';

  @override
  void dispose() {
    _testNameController.dispose();
    _labNameController.dispose();
    _doctorNameController.dispose();
    _notesController.dispose();
    super.dispose();
  }

  Future<void> _selectDate() async {
    final DateTime? picked = await showDatePicker(
      context: context,
      initialDate: _selectedDate,
      firstDate: DateTime(2020),
      lastDate: DateTime.now(),
    );
    if (picked != null && picked != _selectedDate) {
      setState(() {
        _selectedDate = picked;
      });
    }
  }

  void _submitForm() {
    if (_formKey.currentState!.validate()) {
      // TODO: Implement form submission
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('تم حفظ التحليل بنجاح'),
          backgroundColor: AppTheme.successGreen,
        ),
      );
      Navigator.of(context).pop();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('إضافة تحليل جديد'),
        backgroundColor: AppTheme.primaryGreen,
        foregroundColor: AppTheme.white,
      ),
      body: SingleChildScrollView(
        padding: EdgeInsets.all(16.w),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              // Test Type Selection
              DropdownButtonFormField<String>(
                value: _selectedTestType.isEmpty ? null : _selectedTestType,
                decoration: const InputDecoration(
                  labelText: 'نوع التحليل',
                  prefixIcon: Icon(Icons.analytics, color: AppTheme.primaryGreen),
                ),
                items: const [
                  DropdownMenuItem(value: 'cbc', child: Text('تحليل صورة دم كاملة')),
                  DropdownMenuItem(value: 'sugar', child: Text('تحليل السكر')),
                  DropdownMenuItem(value: 'cholesterol', child: Text('تحليل الكوليسترول')),
                  DropdownMenuItem(value: 'thyroid', child: Text('تحليل الغدة الدرقية')),
                ],
                onChanged: (value) {
                  setState(() {
                    _selectedTestType = value ?? '';
                  });
                },
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return 'يرجى اختيار نوع التحليل';
                  }
                  return null;
                },
              ),
              
              SizedBox(height: 16.h),
              
              // Test Name
              TextFormField(
                controller: _testNameController,
                decoration: const InputDecoration(
                  labelText: 'اسم التحليل',
                  prefixIcon: Icon(Icons.medical_services, color: AppTheme.primaryGreen),
                ),
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return 'يرجى إدخال اسم التحليل';
                  }
                  return null;
                },
              ),
              
              SizedBox(height: 16.h),
              
              // Test Date
              InkWell(
                onTap: _selectDate,
                child: InputDecorator(
                  decoration: const InputDecoration(
                    labelText: 'تاريخ التحليل',
                    prefixIcon: Icon(Icons.calendar_today, color: AppTheme.primaryGreen),
                  ),
                  child: Text(
                    '${_selectedDate.day}/${_selectedDate.month}/${_selectedDate.year}',
                    style: TextStyle(fontSize: 16.sp),
                  ),
                ),
              ),
              
              SizedBox(height: 16.h),
              
              // Lab Name
              TextFormField(
                controller: _labNameController,
                decoration: const InputDecoration(
                  labelText: 'اسم المختبر',
                  prefixIcon: Icon(Icons.business, color: AppTheme.primaryGreen),
                ),
              ),
              
              SizedBox(height: 16.h),
              
              // Doctor Name
              TextFormField(
                controller: _doctorNameController,
                decoration: const InputDecoration(
                  labelText: 'اسم الطبيب',
                  prefixIcon: Icon(Icons.person, color: AppTheme.primaryGreen),
                ),
              ),
              
              SizedBox(height: 16.h),
              
              // Notes
              TextFormField(
                controller: _notesController,
                maxLines: 3,
                decoration: const InputDecoration(
                  labelText: 'ملاحظات',
                  prefixIcon: Icon(Icons.note, color: AppTheme.primaryGreen),
                  alignLabelWithHint: true,
                ),
              ),
              
              SizedBox(height: 32.h),
              
              // Submit Button
              ElevatedButton(
                onPressed: _submitForm,
                style: ElevatedButton.styleFrom(
                  padding: EdgeInsets.symmetric(vertical: 16.h),
                ),
                child: Text(
                  'حفظ التحليل',
                  style: TextStyle(
                    fontSize: 16.sp,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
