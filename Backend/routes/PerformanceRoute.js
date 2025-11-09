import express from 'express';
import { verifyUser, adminOnly } from '../middleware/AuthUser.js';
import {
  employeeOfMonth,
  performanceSummary,
  performanceTop,
  insightsSalaryDistribution,
  insightsAttendanceTrend,
  employeePerformance,
  listAnnouncements,
  workHoursSummary,
  leavesByDepartment
} from '../controllers/PerformanceController.js';

const router = express.Router();

router.get('/api/employee-of-month', verifyUser, employeeOfMonth);
router.get('/api/performance/summary', verifyUser, adminOnly, performanceSummary);
router.get('/api/performance/top', verifyUser, adminOnly, performanceTop);
router.get('/api/insights/salary-distribution', verifyUser, adminOnly, insightsSalaryDistribution);
router.get('/api/insights/attendance-trend', verifyUser, adminOnly, insightsAttendanceTrend);
router.get('/api/employees/:id/performance', verifyUser, employeePerformance);
router.get('/api/announcements', verifyUser, listAnnouncements);
router.get('/api/performance/work-hours/summary', verifyUser, adminOnly, workHoursSummary);
router.get('/api/performance/leaves-by-department', verifyUser, adminOnly, leavesByDepartment);

export default router;
