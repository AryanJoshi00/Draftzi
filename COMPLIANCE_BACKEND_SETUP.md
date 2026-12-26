# Compliance Calendar Backend Setup Guide

This guide will help you set up the backend for the compliance calendar feature in your Draftzi application.

## Files Created

1. **Backend Service**: `src/services/complianceService.js`
2. **React Hook**: `src/hooks/useComplianceDeadlines.js`
3. **Updated Component**: `src/components/ComplianceCalendarWithBackend.jsx`
4. **Additional Styles**: `src/styles/ComplianceCalendarBackend.css`
5. **Database Migration**: `compliance-deadlines-migration.sql`

## Setup Instructions

### 1. Database Setup

Execute the SQL migration in your Supabase dashboard:

1. Open your Supabase project dashboard
2. Go to the SQL Editor
3. Run the contents of `compliance-deadlines-migration.sql`

This will create:
- `compliance_deadlines` table with proper schema
- Row Level Security (RLS) policies
- Indexes for performance
- Helper functions for statistics and overdue management

### 2. Environment Configuration

Ensure your `.env` file has the correct Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Replace the Existing Component

You have two options:

#### Option A: Replace the existing component
Replace the content of `src/components/ComplianceCalendar.jsx` with the content from `ComplianceCalendarWithBackend.jsx`

#### Option B: Use the new component alongside the old one
1. Import the new component in your routing:
```jsx
import ComplianceCalendarWithBackend from '../components/ComplianceCalendarWithBackend';
```

2. Update your route to use the new component:
```jsx
<Route path="/compliance-calendar" element={<ComplianceCalendarWithBackend />} />
```

### 4. Add the Additional CSS

Import the additional CSS in your component:

```jsx
// Add this import to ComplianceCalendarWithBackend.jsx
import "../styles/ComplianceCalendarBackend.css";
```

Or include it in your main CSS file.

### 5. User Authentication

Ensure users are authenticated before accessing the compliance calendar. The backend service automatically:
- Filters data by authenticated user
- Enforces row-level security
- Handles user session management

## Features Included

### Backend Service (`complianceService.js`)
- ✅ **Create deadlines** - Add new compliance deadlines
- ✅ **Read deadlines** - Fetch deadlines with filtering options
- ✅ **Update deadlines** - Modify existing deadlines
- ✅ **Delete deadlines** - Remove deadlines
- ✅ **Complete deadlines** - Mark deadlines as completed
- ✅ **Get statistics** - Dashboard statistics
- ✅ **Overdue management** - Automatically mark overdue items
- ✅ **Date filtering** - Get deadlines for specific dates/ranges

### React Hook (`useComplianceDeadlines.js`)
- ✅ **State management** - Centralized state for deadlines
- ✅ **Loading states** - Handle loading and error states
- ✅ **Calendar integration** - Transform data for calendar display
- ✅ **Real-time updates** - Update UI after CRUD operations

### Enhanced UI Features
- ✅ **Statistics dashboard** - Total, pending, overdue, due this week
- ✅ **Status indicators** - Visual status for completed/overdue items
- ✅ **Action buttons** - Complete and delete deadline buttons
- ✅ **Error handling** - User-friendly error messages
- ✅ **Loading states** - Loading spinners and disabled states
- ✅ **Responsive design** - Mobile-friendly statistics bar

## Database Schema

### compliance_deadlines table
```sql
- id: UUID (Primary Key)
- user_id: UUID (Foreign Key to auth.users)
- client_id: UUID (Foreign Key to clients table, optional)
- client_name: TEXT (Client name for display)
- type: TEXT (Deadline type: Compliance, Contract, Tax, etc.)
- due_date: DATE (When the deadline is due)
- priority: TEXT (high, medium, low)
- description: TEXT (Additional details)
- status: TEXT (pending, completed, overdue)
- reminder_days: INTEGER (Days before due date to remind)
- completed_at: TIMESTAMP (When marked as completed)
- created_at: TIMESTAMP (When created)
- updated_at: TIMESTAMP (When last updated)
```

## API Reference

### complianceService Methods

```javascript
// Get all deadlines with optional filtering
await complianceService.getDeadlines({
  startDate: '2025-10-01',
  endDate: '2025-10-31',
  status: 'pending',
  priority: 'high'
});

// Create a new deadline
await complianceService.createDeadline({
  clientName: 'Acme Corp',
  type: 'Tax Filing',
  dueDate: '2025-12-31',
  priority: 'high',
  description: 'Annual tax returns'
});

// Update a deadline
await complianceService.updateDeadline(deadlineId, {
  status: 'completed'
});

// Get statistics
await complianceService.getDeadlineStats();
```

## Testing

### Sample Data
The migration includes optional sample data (commented out). Uncomment and run it after setting up authentication to test the system.

### Manual Testing
1. Sign up/log in to your application
2. Navigate to the compliance calendar
3. Add a few test deadlines
4. Verify they appear on the calendar
5. Test completing and deleting deadlines
6. Check that statistics update correctly

## Security Features

- ✅ **Row Level Security** - Users can only see their own deadlines
- ✅ **Authentication required** - All operations require valid user session
- ✅ **Input validation** - Server-side validation of all inputs
- ✅ **SQL injection protection** - Parameterized queries via Supabase

## Performance Optimizations

- ✅ **Database indexes** - Optimized queries for common operations
- ✅ **Efficient filtering** - Server-side filtering reduces data transfer
- ✅ **Caching** - React hook maintains local state cache
- ✅ **Batch operations** - Bulk update operations for overdue items

## Future Enhancements

Consider adding these features:
- 📧 **Email reminders** - Automated email notifications
- 🔄 **Recurring deadlines** - Support for repeating deadlines
- 📱 **Mobile app** - React Native companion app
- 📊 **Advanced analytics** - Detailed reporting and trends
- 🎯 **Smart suggestions** - AI-powered deadline recommendations
- 🔗 **Calendar sync** - Integration with Google Calendar, Outlook
- 📄 **Document attachments** - Link documents to deadlines

## Troubleshooting

### Common Issues

1. **"User not authenticated" error**
   - Ensure user is logged in
   - Check Supabase session management
   - Verify JWT token validity

2. **"Permission denied" error**
   - Check RLS policies are enabled
   - Verify user has correct permissions
   - Ensure user_id matches authenticated user

3. **Data not loading**
   - Check network connectivity
   - Verify Supabase configuration
   - Check browser console for errors

4. **Calendar not displaying deadlines**
   - Verify date formatting (YYYY-MM-DD)
   - Check timezone handling
   - Ensure calendar events transformation is working

### Debug Steps

1. Check browser console for errors
2. Verify Supabase connection in Network tab
3. Test API calls in Supabase dashboard
4. Check user authentication status
5. Verify database permissions and RLS policies

## Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify your Supabase configuration
3. Ensure the database migration was run successfully
4. Test the individual service methods in isolation
5. Check that your user is properly authenticated

This backend implementation provides a robust, scalable foundation for the compliance calendar feature with proper security, performance, and user experience considerations.