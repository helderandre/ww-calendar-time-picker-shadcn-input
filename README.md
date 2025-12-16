# WeWeb Calendar Component

A professional, fully customizable calendar component for WeWeb.

## Features

- 📅 Monthly calendar view with side-by-side layout
- ⏰ Time slots selection panel
- 🎨 Fully customizable colors and styling
- 🌍 Multi-language support (locale-based)
- 📱 Responsive design (stacks on mobile)
- ⚡ Real-time reactivity
- 🔔 Multiple event triggers (date, range, time slot, month)
- 📊 Internal variables for NoCode workflows
- 🚫 Optional disable past dates
- 📍 Today indicator
- 🎯 Single date or date range selection
- ⏱️ Time slot booking system
- 🔄 Automatic layout adjustment

## Development

### Install dependencies
```bash
npm install
```

### Start development server
```bash
# Default port 8080
npm run serve

# Custom port
npm run serve -- port=4040
```

### Build for production
```bash
npm run build
```

## Configuration

### Settings Properties

- **Initial Date**: Set the starting date for the calendar
- **Locale**: Language/region for month and day names
- **Start Week on Monday**: Toggle between Sunday/Monday start
- **Disable Past Dates**: Prevent selection of dates before today
- **Selection Mode**: Choose between 'single' date or 'range' selection
- **Show Time Slots**: Toggle time slots panel visibility
- **Time Slots**: Array of available time slots (e.g., ["09:00", "10:00", "11:00"])
- **Time Slots Header**: Custom header text for time slots section
- **No Slots Message**: Message shown when no time slots are available

### Style Properties

- **Width/Height**: Calendar dimensions
- **Primary Color**: Main accent color
- **Background Color**: Calendar background
- **Header Background**: Header section background
- **Header Text Color**: Text color in header
- **Weekday Text Color**: Days of week text color
- **Border Color**: Calendar border color
- **Border Radius**: Corner rounding
- **Day Hover Color**: Color when hovering over days
- **Selected Date Color**: Background color for selected date
- **Selected Text Color**: Text color for selected date
- **Today Color**: Color for today's date indicator
- **Today Border Color**: Border color for today's date
- **Outside Month Color**: Text color for days outside current month

## Triggers

### On Date Select (Single Mode)
Triggered when a user clicks on a date in single selection mode.

**Event Data:**
- `date` (string): ISO date string
- `dayNumber` (number): Day of the month
- `isCurrentMonth` (boolean): Whether the date is in the current month

### On Range Start Select
Triggered when user selects the first date of a range.

**Event Data:**
- `startDate` (string): ISO date string
- `dayNumber` (number): Day of the month

### On Range Complete
Triggered when user completes a date range selection.

**Event Data:**
- `startDate` (string): Start date (ISO string)
- `endDate` (string): End date (ISO string)
- `daysDifference` (number): Number of days between dates

### On Time Slot Select
Triggered when a user selects a time slot.

**Event Data:**
- `timeSlot` (string): Selected time (e.g., "10:00")
- `date` (string): Currently selected date (ISO string)
- `dateTime` (string): Combined date and time (ISO format)

### On Month Change
Triggered when the user navigates to a different month.

**Event Data:**
- `month` (number): Month index (0-11)
- `year` (number): Year
- `date` (string): ISO date string

## Internal Variables

- **selectedDate**: Currently selected date (ISO string) - Single mode
- **selectedStartDate**: Start date of range (ISO string) - Range mode
- **selectedEndDate**: End date of range (ISO string) - Range mode
- **selectedTimeSlot**: Currently selected time slot (string)
- **currentMonth**: Current month being viewed (0-11)
- **currentMonthName**: Current month name based on locale (e.g., "January", "Janeiro", "Enero")
- **currentYear**: Current year being viewed

## Component Actions (Workflows)

### Go to Date
Navigate the calendar to a specific date.

**Parameters:**
- `date` (string, required): ISO date string (e.g., "2024-01-15" or "2024-01-15T00:00:00.000Z")

### Go to Today
Navigate the calendar to today's date.

**Parameters:** None

## Usage in WeWeb

1. Start the development server
2. Open WeWeb Editor
3. Go to Extensions > Custom Components
4. Add custom element with URL: `https://localhost:8080` (or your custom port)
5. Drag and drop the Calendar component into your page
6. Customize properties in the right panel
7. Connect triggers to workflows

## Browser Authorization

When first accessing the dev server, your browser needs to authorize the HTTPS certificate:

1. Navigate to `https://localhost:8080`
2. Click "Advanced Settings"
3. Click "Continue to localhost"

If you don't see "Advanced Settings", type `chrome://flags` in your browser, search for "Allow invalid certificates for resources loaded from localhost" and enable it.

## License

ISC
