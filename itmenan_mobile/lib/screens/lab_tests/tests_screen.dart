import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import '../../theme/app_theme.dart';

class TestsScreen extends StatefulWidget {
  const TestsScreen({super.key});

  @override
  State<TestsScreen> createState() => _TestsScreenState();
}

class _TestsScreenState extends State<TestsScreen> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppTheme.backgroundGreen,
      appBar: AppBar(
        title: const Text('التحاليل الطبية'),
        backgroundColor: AppTheme.primaryGreen,
        foregroundColor: AppTheme.white,
        elevation: 0,
      ),
      body: ListView.builder(
        padding: EdgeInsets.all(16.w),
        itemCount: 5, // Mock data count
        itemBuilder: (context, index) {
          return _buildTestCard(
            testName: _getTestName(index),
            date: _getTestDate(index),
            status: _getTestStatus(index),
            statusColor: _getStatusColor(index),
          );
        },
      ),
    );
  }

  Widget _buildTestCard({
    required String testName,
    required String date,
    required String status,
    required Color statusColor,
  }) {
    return Container(
      margin: EdgeInsets.only(bottom: 12.h),
      padding: EdgeInsets.all(16.w),
      decoration: BoxDecoration(
        color: AppTheme.white,
        borderRadius: BorderRadius.circular(12.r),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.1),
            blurRadius: 5,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: Row(
        children: [
          Container(
            width: 48.w,
            height: 48.w,
            decoration: BoxDecoration(
              color: AppTheme.primaryGreen.withOpacity(0.1),
              borderRadius: BorderRadius.circular(8.r),
            ),
            child: Icon(
              Icons.analytics,
              color: AppTheme.primaryGreen,
              size: 24.sp,
            ),
          ),
          SizedBox(width: 16.w),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  testName,
                  style: TextStyle(
                    fontSize: 16.sp,
                    fontWeight: FontWeight.w600,
                    color: AppTheme.textPrimary,
                  ),
                ),
                SizedBox(height: 4.h),
                Text(
                  date,
                  style: TextStyle(
                    fontSize: 14.sp,
                    color: AppTheme.textSecondary,
                  ),
                ),
              ],
            ),
          ),
          Container(
            padding: EdgeInsets.symmetric(horizontal: 12.w, vertical: 6.h),
            decoration: BoxDecoration(
              color: statusColor.withOpacity(0.1),
              borderRadius: BorderRadius.circular(16.r),
            ),
            child: Text(
              status,
              style: TextStyle(
                fontSize: 12.sp,
                fontWeight: FontWeight.w500,
                color: statusColor,
              ),
            ),
          ),
        ],
      ),
    );
  }

  String _getTestName(int index) {
    final names = [
      'تحليل صورة دم كاملة',
      'تحليل السكر',
      'تحليل الكوليسترول',
      'تحليل الغدة الدرقية',
      'تحليل وظائف الكبد',
    ];
    return names[index % names.length];
  }

  String _getTestDate(int index) {
    final dates = [
      '15 يناير 2024',
      '10 يناير 2024',
      '5 يناير 2024',
      '1 يناير 2024',
      '28 ديسمبر 2023',
    ];
    return dates[index % dates.length];
  }

  String _getTestStatus(int index) {
    final statuses = ['طبيعي', 'مرتفع', 'طبيعي', 'منخفض', 'طبيعي'];
    return statuses[index % statuses.length];
  }

  Color _getStatusColor(int index) {
    final colors = [
      AppTheme.successGreen,
      AppTheme.warningOrange,
      AppTheme.successGreen,
      AppTheme.errorRed,
      AppTheme.successGreen,
    ];
    return colors[index % colors.length];
  }
}
