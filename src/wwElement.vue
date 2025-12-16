<template>
  <div class="calendar-input-wrapper" :style="computedStyle">
    <!-- Hidden input for WeWeb compatibility -->
    <input 
      type="text" 
      ref="input" 
      :value="displayValue" 
      readonly 
      style="position: absolute; opacity: 0; pointer-events: none; width: 0; height: 0;"
      tabindex="-1"
    />
    
    <!-- Input Field -->
    <div class="calendar-input" @click="toggleCalendar" ref="inputRef">
      <span class="input-text" :class="{ 'is-placeholder': !displayValue }">
        {{ displayValue || (content?.placeholder || 'Select a date') }}
      </span>
      <div 
        class="input-icon" 
        v-if="iconHTML"
        v-html="iconHTML"
      ></div>
    </div>

    <!-- Calendar Dropdown -->
    <transition name="calendar-dropdown">
      <div v-if="isCalendarOpen" class="calendar-dropdown" ref="dropdownRef" :data-align="dropdownAlignment">
        <div class="calendar-layout">
          <!-- Calendar Section -->
          <div class="calendar-container" ref="calendarRef">
        <!-- Calendar Header -->
        <div class="calendar-header">
          <button 
            class="nav-button" 
            @click="previousMonth"
            :style="{ color: content?.mutedColor }"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          
          <div class="calendar-title-container">
            <h2 
              v-if="!content?.showMonthYearDropdowns" 
              class="calendar-title" 
              :style="{ color: content?.textColor }"
            >
              {{ currentMonthYear }}
            </h2>
            
            <div v-else class="dropdowns-container">
              <!-- Month Dropdown -->
              <div class="custom-dropdown" v-click-outside="closeMonthDropdown">
                <button 
                  class="dropdown-trigger"
                  @click="toggleMonthDropdown"
                  :style="{ color: content?.textColor }"
                >
                  <span class="trigger-text">{{ monthOptions[currentDate.getMonth()] }}</span>
                  <svg class="dropdown-chevron" :class="{ 'is-open': isMonthDropdownOpen }" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </button>
                
                <transition name="dropdown-fade">
                  <div v-if="isMonthDropdownOpen" class="dropdown-panel month-panel">
                    <div class="dropdown-grid month-grid">
                      <button
                        v-for="(month, index) in monthShortOptions"
                        :key="index"
                        class="grid-item"
                        :class="{ 'is-selected': currentDate.getMonth() === index }"
                        @click="selectMonth(index)"
                      >
                        {{ month }}
                      </button>
                    </div>
                  </div>
                </transition>
              </div>
              
              <!-- Year Dropdown -->
              <div class="custom-dropdown" v-click-outside="closeYearDropdown">
                <button 
                  class="dropdown-trigger"
                  @click="toggleYearDropdown"
                  :style="{ color: content?.textColor }"
                >
                  <span class="trigger-text">{{ currentDate.getFullYear() }}</span>
                  <svg class="dropdown-chevron" :class="{ 'is-open': isYearDropdownOpen }" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </button>
                
                <transition name="dropdown-fade">
                  <div v-if="isYearDropdownOpen" class="dropdown-panel year-panel">
                    <div class="dropdown-grid year-grid">
                      <button
                        v-for="year in currentYearRange"
                        :key="year"
                        class="grid-item"
                        :class="{ 'is-selected': currentDate.getFullYear() === year }"
                        @click="selectYear(year)"
                      >
                        {{ year }}
                      </button>
                    </div>
                    <div class="year-nav-footer">
                      <button class="year-nav-btn" @click="previousYearRange">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="m15 18-6-6 6-6"/>
                        </svg>
                        <span>{{ navLabels.previous }}</span>
                      </button>
                      <button class="year-nav-btn" @click="nextYearRange">
                        <span>{{ navLabels.next }}</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="m9 18 6-6-6-6"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </transition>
              </div>
            </div>
          </div>
          
          <button 
            class="nav-button" 
            @click="nextMonth"
            :style="{ color: content?.mutedColor }"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
        </div>

        <!-- Calendar Grid -->
        <div class="calendar-grid">
          <!-- Weekday Headers -->
          <div 
            v-for="day in weekDays" 
            :key="day" 
            class="weekday-header"
            :style="{ color: content?.weekdayTextColor }"
          >
            {{ day }}
          </div>

          <!-- Calendar Days -->
          <div
            v-for="(day, index) in calendarDays"
            :key="index"
            class="calendar-day"
            :class="getDayClasses(day)"
            :style="getDayStyle(day)"
            @click="handleDayClick(day)"
          >
            <span class="day-number">{{ day?.dayNumber }}</span>
          </div>
        </div>

          </div>

          <!-- Time Slots Section (Below Calendar) -->
          <div v-if="content?.showTimeSlots" class="time-slots-container">
            <div class="time-slots-header" :style="{ color: content?.textColor }">
              {{ timeSlotsHeaderText }}
            </div>
            <div class="time-slots-list">
              <button
                v-for="(slot, index) in availableTimeSlots"
                :key="index"
                class="time-slot"
                :class="{ 'is-selected': isTimeSlotSelected(slot) }"
                @click="handleTimeSlotClick(slot)"
              >
                {{ slot }}
              </button>
              <div v-if="!availableTimeSlots?.length" class="no-slots-message">
                {{ content?.noSlotsMessage || 'No time slots available' }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';

export default {
  name: 'CalendarElement',
  props: {
    uid: { type: String, required: true },
    content: { type: Object, required: true },
    /* wwEditor:start */
    wwEditorState: { type: Object, required: true },
    /* wwEditor:end */
  },
  emits: ['trigger-event'],
  setup(props, { emit }) {
    const inputRef = ref(null);
    const dropdownRef = ref(null);
    const calendarRef = ref(null);
    const currentDate = ref(new Date());
    const isCalendarOpen = ref(false);
    const dropdownAlignment = ref('left');
    
    // Icon setup
    const { getIcon } = wwLib.useIcons();
    const iconHTML = ref(null);
    
    watch(() => props.content?.inputIcon, async (newIcon) => {
      if (newIcon) {
        try {
          iconHTML.value = await getIcon(newIcon);
        } catch (error) {
          iconHTML.value = null;
        }
      } else {
        iconHTML.value = null;
      }
    }, { immediate: true });
    
    // Custom dropdown states
    const isMonthDropdownOpen = ref(false);
    const isYearDropdownOpen = ref(false);
    const yearRangeStart = ref(Math.floor(new Date().getFullYear() / 16) * 16);

    /* wwEditor:start */
    const isEditing = computed(() => props.wwEditorState?.isEditing);
    /* wwEditor:end */

    // Internal variables for NoCode users
    const { value: selectedDate, setValue: setSelectedDate } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'selectedDate',
      type: 'string',
      defaultValue: null,
    });

    const { value: selectedStartDate, setValue: setSelectedStartDate } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'selectedStartDate',
      type: 'string',
      defaultValue: null,
    });

    const { value: selectedEndDate, setValue: setSelectedEndDate } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'selectedEndDate',
      type: 'string',
      defaultValue: null,
    });

    const { value: selectedTimeSlot, setValue: setSelectedTimeSlot } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'selectedTimeSlot',
      type: 'string',
      defaultValue: null,
    });

    const { value: selectedDateTime, setValue: setSelectedDateTime } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'selectedDateTime',
      type: 'string',
      defaultValue: null,
    });

    const { value: currentMonth, setValue: setCurrentMonth } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'currentMonth',
      type: 'number',
      defaultValue: new Date().getMonth(),
    });

    const { value: currentYear, setValue: setCurrentYear } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'currentYear',
      type: 'number',
      defaultValue: new Date().getFullYear(),
    });

    const { value: currentMonthName, setValue: setCurrentMonthName } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'currentMonthName',
      type: 'string',
      defaultValue: new Date().toLocaleDateString('en-US', { month: 'long' }),
    });

    // Helper function to get month name based on locale
    const getMonthName = (date) => {
      const locale = props.content?.locale || 'en-US';
      return date.toLocaleDateString(locale, { month: 'long' });
    };

    // Watch for initialDate changes
    watch(() => props.content?.initialDate, (newValue) => {
      if (newValue) {
        const date = new Date(newValue);
        if (!isNaN(date.getTime())) {
          currentDate.value = date;
          setCurrentMonth(date.getMonth());
          setCurrentYear(date.getFullYear());
          setCurrentMonthName(getMonthName(date));
          
          // Set selected date to show in input
          const selectionMode = props.content?.selectionMode || 'single';
          if (selectionMode === 'single' && !selectedDate.value) {
            setSelectedDate(date.toISOString());
          }
        }
      }
    }, { immediate: true });

    // Watch for locale changes to update month name
    watch(() => props.content?.locale, () => {
      setCurrentMonthName(getMonthName(currentDate.value));
    });

    // Display value for input
    const displayValue = computed(() => {
      const selectionMode = props.content?.selectionMode || 'single';
      const locale = props.content?.locale || 'en-US';
      const format = props.content?.dateFormat || 'medium';
      const showTimeSlots = props.content?.showTimeSlots;
      
      const formatOptions = {
        short: { year: 'numeric', month: 'numeric', day: 'numeric' },
        medium: { year: 'numeric', month: 'short', day: 'numeric' },
        long: { year: 'numeric', month: 'long', day: 'numeric' },
        full: { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' },
      };
      
      if (selectionMode === 'single' && selectedDate.value) {
        const date = new Date(selectedDate.value);
        const dateStr = date.toLocaleDateString(locale, formatOptions[format]);
        
        // If time slots are enabled and a time is selected, show date + time
        if (showTimeSlots && selectedTimeSlot.value) {
          return `${dateStr} - ${selectedTimeSlot.value}`;
        }
        
        return dateStr;
      } else if (selectionMode === 'range' && selectedStartDate.value && selectedEndDate.value) {
        const start = new Date(selectedStartDate.value);
        const end = new Date(selectedEndDate.value);
        return `${start.toLocaleDateString(locale, formatOptions[format])} - ${end.toLocaleDateString(locale, formatOptions[format])}`;
      }
      
      return '';
    });

    // Calculate dropdown alignment
    const calculateAlignment = () => {
      const align = props.content?.dropdownAlign || 'auto';
      
      if (align !== 'auto') {
        dropdownAlignment.value = align;
        return;
      }
      
      // Auto detect best position
      if (!inputRef.value) {
        dropdownAlignment.value = 'left';
        return;
      }
      
      const inputRect = inputRef.value.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const dropdownWidth = parseInt(props.content?.width || '340');
      
      // Check if there's space on the right
      const spaceRight = viewportWidth - inputRect.left;
      // Check if there's space on the left
      const spaceLeft = inputRect.right;
      
      // If dropdown fits on left alignment
      if (spaceRight >= dropdownWidth) {
        dropdownAlignment.value = 'left';
      }
      // If dropdown fits on right alignment
      else if (spaceLeft >= dropdownWidth) {
        dropdownAlignment.value = 'right';
      }
      // Center if neither fits well
      else {
        dropdownAlignment.value = 'center';
      }
    };

    // Toggle calendar dropdown
    const toggleCalendar = () => {
      isCalendarOpen.value = !isCalendarOpen.value;
      if (isCalendarOpen.value) {
        isMonthDropdownOpen.value = false;
        isYearDropdownOpen.value = false;
        // Calculate alignment when opening
        setTimeout(() => calculateAlignment(), 10);
      }
    };

    // Close calendar dropdown
    const closeCalendar = () => {
      isCalendarOpen.value = false;
      isMonthDropdownOpen.value = false;
      isYearDropdownOpen.value = false;
    };

    // Computed styles
    const computedStyle = computed(() => {
      const borderColor = props.content?.borderColor || '#e4e4e7'
      const primaryColor = props.content?.primaryColor || '#18181b'
      const boxShadow = props.content?.boxShadow || '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)'
      
      return {
        // Input dimensions
        '--input-width': props.content?.inputWidth || '100%',
        '--input-height': props.content?.inputHeight || '40px',
        '--input-font-size': props.content?.inputFontSize || '14px',
        '--input-font-weight': props.content?.inputFontWeight || '400',
        '--input-border-radius': props.content?.inputBorderRadius || '6px',
        '--input-shadow': props.content?.inputShadow || 'none',
        '--placeholder-color': props.content?.placeholderColor || '#a1a1aa',
        '--input-icon-size': props.content?.inputIconSize || '18px',
        '--input-icon-color': props.content?.inputIconColor || '#71717a',
        '--dropdown-alignment': dropdownAlignment.value,
        
        // Layout
        '--calendar-width': props.content?.width || '340px',
        '--calendar-height': props.content?.height || 'auto',
        '--header-height': props.content?.headerHeight || 'auto',
        '--calendar-padding': props.content?.padding || '16px',
        
        // Design Tokens (Core Colors)
        '--primary-color': primaryColor,
        '--text-color': props.content?.textColor || '#18181b',
        '--muted-color': props.content?.mutedColor || '#71717a',
        '--background-color': props.content?.backgroundColor || '#ffffff',
        '--hover-color': props.content?.hoverColor || '#f4f4f5',
        '--border-color': borderColor,
        '--disabled-color': props.content?.disabledColor || '#a1a1aa',
        
        // Shadow
        '--box-shadow': boxShadow,
        
        // Derived colors (use tokens)
        '--header-background': props.content?.headerBackground || 'transparent',
        '--header-text-color': props.content?.textColor || '#18181b',
        '--weekday-text-color': props.content?.mutedColor || '#71717a',
        '--day-text-color': props.content?.textColor || '#18181b',
        '--dropdown-item-color': props.content?.textColor || '#18181b',
        '--day-hover-color': props.content?.hoverColor || '#f4f4f5',
        '--selected-color': primaryColor,
        '--selected-text-color': props.content?.backgroundColor || '#ffffff',
        '--today-color': primaryColor,
        '--outside-month-color': props.content?.disabledColor || '#a1a1aa',
        
        // Typography
        '--header-font-size': props.content?.headerFontSize || '14px',
        '--header-font-weight': props.content?.headerFontWeight || '500',
        '--weekday-font-size': props.content?.weekdayFontSize || '11px',
        '--weekday-font-weight': props.content?.weekdayFontWeight || '400',
        '--day-font-size': props.content?.dayFontSize || '14px',
        '--day-font-weight': props.content?.dayFontWeight || '400',
        '--timeslot-header-font-size': props.content?.timeslotHeaderFontSize || '14px',
        '--timeslot-header-font-weight': props.content?.timeslotHeaderFontWeight || '500',
        '--timeslot-font-size': props.content?.timeslotFontSize || '13px',
        '--timeslot-font-weight': props.content?.timeslotFontWeight || '400',
        
        // Border properties (using OnOff toggles with borderColor token)
        '--container-border': props.content?.showContainerBorder !== false ? `1px solid ${borderColor}` : 'none',
        '--container-border-radius': props.content?.containerBorderRadius || '12px',
        '--header-border-bottom': props.content?.headerBorderBottom ? `1px solid ${borderColor}` : 'none',
        '--day-border-radius': props.content?.dayBorderRadius || '6px',
        '--today-border': props.content?.showTodayBorder ? `2px solid ${primaryColor}` : 'none',
        '--today-border-radius': props.content?.todayBorderRadius || '6px',
        '--timeslots-border-left': props.content?.showTimeslotsBorderLeft ? `1px solid ${borderColor}` : 'none',
        '--timeslots-border-top': props.content?.showTimeslotsBorderTop ? `1px solid ${borderColor}` : 'none',
        '--timeslot-border': props.content?.showTimeslotBorder !== false ? `1px solid ${borderColor}` : 'none',
        '--timeslot-border-radius': props.content?.timeslotBorderRadius || '6px',
      }
    });

    // Weekday names
    const weekDays = computed(() => {
      const locale = props.content?.locale || 'en-US';
      const startDay = props.content?.startWeekOnMonday ? 1 : 0;
      
      const days = [];
      const date = new Date(2024, 0, startDay); // Start from a Sunday or Monday
      
      for (let i = 0; i < 7; i++) {
        days.push(date.toLocaleDateString(locale, { weekday: 'short' }));
        date.setDate(date.getDate() + 1);
      }
      
      return days;
    });

    // Current month and year display
    const currentMonthYear = computed(() => {
      const locale = props.content?.locale || 'en-US';
      return currentDate.value.toLocaleDateString(locale, { 
        month: 'long', 
        year: 'numeric' 
      });
    });

    // Month options for dropdown
    const monthOptions = computed(() => {
      const locale = props.content?.locale || 'en-US';
      const months = [];
      for (let i = 0; i < 12; i++) {
        const date = new Date(2024, i, 1);
        months.push(date.toLocaleDateString(locale, { month: 'long' }));
      }
      return months;
    });
    
    // Month short options for grid dropdown
    const monthShortOptions = computed(() => {
      const locale = props.content?.locale || 'en-US';
      const months = [];
      for (let i = 0; i < 12; i++) {
        const date = new Date(2024, i, 1);
        months.push(date.toLocaleDateString(locale, { month: 'short' }));
      }
      return months;
    });

    // Year range for grid dropdown
    const currentYearRange = computed(() => {
      const years = [];
      for (let i = 0; i < 16; i++) {
        years.push(yearRangeStart.value + i);
      }
      return years;
    });
    
    // Navigation labels based on locale
    const navLabels = computed(() => {
      const locale = props.content?.locale || 'en-US';
      const translations = {
        'en-US': { previous: 'Previous', next: 'Next' },
        'pt-BR': { previous: 'Anterior', next: 'Próximo' },
        'es-ES': { previous: 'Anterior', next: 'Siguiente' },
        'fr-FR': { previous: 'Précédent', next: 'Suivant' },
        'de-DE': { previous: 'Zurück', next: 'Weiter' },
        'it-IT': { previous: 'Precedente', next: 'Successivo' },
      };
      return translations[locale] || translations['en-US'];
    });
    
    const currentYearRangeStart = computed(() => yearRangeStart.value);
    const currentYearRangeEnd = computed(() => yearRangeStart.value + 15);

    // Custom dropdown methods
    const toggleMonthDropdown = () => {
      isMonthDropdownOpen.value = !isMonthDropdownOpen.value;
      if (isMonthDropdownOpen.value) {
        isYearDropdownOpen.value = false;
      }
    };
    
    const closeMonthDropdown = () => {
      isMonthDropdownOpen.value = false;
    };
    
    const toggleYearDropdown = () => {
      isYearDropdownOpen.value = !isYearDropdownOpen.value;
      if (isYearDropdownOpen.value) {
        isMonthDropdownOpen.value = false;
        const currentYear = currentDate.value.getFullYear();
        yearRangeStart.value = Math.floor(currentYear / 16) * 16;
      }
    };
    
    const closeYearDropdown = () => {
      isYearDropdownOpen.value = false;
    };
    
    const selectMonth = (monthIndex) => {
      currentDate.value = new Date(
        currentDate.value.getFullYear(),
        monthIndex,
        1
      );
      setCurrentMonth(monthIndex);
      setCurrentYear(currentDate.value.getFullYear());
      setCurrentMonthName(getMonthName(currentDate.value));
      isMonthDropdownOpen.value = false;
      
      emit('trigger-event', {
        name: 'month-change',
        event: {
          month: monthIndex,
          year: currentDate.value.getFullYear(),
          date: currentDate.value.toISOString(),
        },
      });
    };
    
    const selectYear = (year) => {
      currentDate.value = new Date(
        year,
        currentDate.value.getMonth(),
        1
      );
      setCurrentMonth(currentDate.value.getMonth());
      setCurrentYear(year);
      setCurrentMonthName(getMonthName(currentDate.value));
      isYearDropdownOpen.value = false;
      
      emit('trigger-event', {
        name: 'month-change',
        event: {
          month: currentDate.value.getMonth(),
          year: year,
          date: currentDate.value.toISOString(),
        },
      });
    };
    
    const previousYearRange = () => {
      yearRangeStart.value -= 16;
    };
    
    const nextYearRange = () => {
      yearRangeStart.value += 16;
    };

    // Generate calendar days
    const calendarDays = computed(() => {
      const year = currentDate.value.getFullYear();
      const month = currentDate.value.getMonth();
      const startDay = props.content?.startWeekOnMonday ? 1 : 0;
      
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      
      const firstDayOfWeek = firstDay.getDay();
      const lastDateOfMonth = lastDay.getDate();
      
      const days = [];
      
      // Calculate previous month days
      let startOffset = firstDayOfWeek - startDay;
      if (startOffset < 0) startOffset += 7;
      
      const prevMonthLastDay = new Date(year, month, 0).getDate();
      for (let i = startOffset - 1; i >= 0; i--) {
        days.push({
          dayNumber: prevMonthLastDay - i,
          isCurrentMonth: false,
          isPreviousMonth: true,
          isNextMonth: false,
          date: new Date(year, month - 1, prevMonthLastDay - i),
        });
      }
      
      // Current month days
      for (let day = 1; day <= lastDateOfMonth; day++) {
        days.push({
          dayNumber: day,
          isCurrentMonth: true,
          isPreviousMonth: false,
          isNextMonth: false,
          date: new Date(year, month, day),
        });
      }
      
      // Next month days to fill the grid (only fill to complete the last week)
      const totalDays = days.length;
      const remainingDays = totalDays % 7 === 0 ? 0 : 7 - (totalDays % 7);
      for (let day = 1; day <= remainingDays; day++) {
        days.push({
          dayNumber: day,
          isCurrentMonth: false,
          isPreviousMonth: false,
          isNextMonth: true,
          date: new Date(year, month + 1, day),
        });
      }
      
      return days;
    });

    // Check if date is today
    const isToday = (date) => {
      const today = new Date();
      return date?.getDate() === today.getDate() &&
             date?.getMonth() === today.getMonth() &&
             date?.getFullYear() === today.getFullYear();
    };

    // Check if date is selected
    const isSelected = (date) => {
      const selectionMode = props.content?.selectionMode || 'single';
      
      if (selectionMode === 'single') {
        if (!selectedDate.value) return false;
        const selected = new Date(selectedDate.value);
        return date?.getDate() === selected.getDate() &&
               date?.getMonth() === selected.getMonth() &&
               date?.getFullYear() === selected.getFullYear();
      } else if (selectionMode === 'range') {
        if (selectedStartDate.value && selectedEndDate.value) {
          const start = new Date(selectedStartDate.value);
          const end = new Date(selectedEndDate.value);
          const current = date;
          return current >= start && current <= end;
        } else if (selectedStartDate.value) {
          const start = new Date(selectedStartDate.value);
          return date?.getDate() === start.getDate() &&
                 date?.getMonth() === start.getMonth() &&
                 date?.getFullYear() === start.getFullYear();
        }
      }
      return false;
    };

    // Get day classes
    const getDayClasses = (day) => {
      const classes = {
        'is-today': isToday(day?.date),
        'is-selected': isSelected(day?.date),
        'is-outside-month': !day?.isCurrentMonth,
        'is-disabled': props.content?.disablePastDates && day?.date < new Date(),
      };
      
      // Add range-specific classes
      if (props.content?.selectionMode === 'range' && selectedStartDate.value) {
        const start = new Date(selectedStartDate.value);
        const isStart = day?.date?.getTime() === start.getTime();
        
        if (selectedEndDate.value) {
          const end = new Date(selectedEndDate.value);
          const isEnd = day?.date?.getTime() === end.getTime();
          classes['is-range-start'] = isStart;
          classes['is-range-end'] = isEnd;
          classes['is-in-range'] = day?.date > start && day?.date < end;
        } else {
          classes['is-range-start'] = isStart;
        }
      }
      
      return classes;
    };

    // Get day styles
    const getDayStyle = (day) => {
      const styles = {};
      
      if (!day?.isCurrentMonth) {
        styles.color = 'var(--outside-month-color)';
      }
      
      return styles;
    };

    // Navigation methods
    const previousMonth = () => {
      currentDate.value = new Date(
        currentDate.value.getFullYear(),
        currentDate.value.getMonth() - 1,
        1
      );
      setCurrentMonth(currentDate.value.getMonth());
      setCurrentYear(currentDate.value.getFullYear());
      setCurrentMonthName(getMonthName(currentDate.value));
      
      emit('trigger-event', {
        name: 'month-change',
        event: {
          month: currentDate.value.getMonth(),
          year: currentDate.value.getFullYear(),
          date: currentDate.value.toISOString(),
        },
      });
    };

    const nextMonth = () => {
      currentDate.value = new Date(
        currentDate.value.getFullYear(),
        currentDate.value.getMonth() + 1,
        1
      );
      setCurrentMonth(currentDate.value.getMonth());
      setCurrentYear(currentDate.value.getFullYear());
      setCurrentMonthName(getMonthName(currentDate.value));
      
      emit('trigger-event', {
        name: 'month-change',
        event: {
          month: currentDate.value.getMonth(),
          year: currentDate.value.getFullYear(),
          date: currentDate.value.toISOString(),
        },
      });
    };

    // Handle day click
    const handleDayClick = (day) => {
      if (!day?.date) return;
      
      // Check if past dates are disabled
      if (props.content?.disablePastDates && day.date < new Date()) {
        return;
      }
      
      const selectionMode = props.content?.selectionMode || 'single';
      
      if (selectionMode === 'single') {
        setSelectedDate(day.date.toISOString());
        
        // Reset time slot when selecting a new date
        if (props.content?.showTimeSlots) {
          setSelectedTimeSlot(null);
          setSelectedDateTime(null);
        }
        
        emit('trigger-event', {
          name: 'date-select',
          event: {
            date: day.date.toISOString(),
            selectedDateTime: selectedDateTime.value,
            dayNumber: day.dayNumber,
            isCurrentMonth: day.isCurrentMonth,
          },
        });
        
        // Only close calendar if time slots are not shown
        if (!props.content?.showTimeSlots) {
          setTimeout(() => closeCalendar(), 150);
        }
      } else if (selectionMode === 'range') {
        if (!selectedStartDate.value || selectedEndDate.value) {
          // Start new range selection
          setSelectedStartDate(day.date.toISOString());
          setSelectedEndDate(null);
          setSelectedDate(day.date.toISOString());
          
          emit('trigger-event', {
            name: 'range-start-select',
            event: {
              startDate: day.date.toISOString(),
              dayNumber: day.dayNumber,
            },
          });
        } else {
          // Complete range selection
          const start = new Date(selectedStartDate.value);
          if (day.date < start) {
            // If selected date is before start, swap them
            setSelectedEndDate(selectedStartDate.value);
            setSelectedStartDate(day.date.toISOString());
          } else {
            setSelectedEndDate(day.date.toISOString());
          }
          
          const finalStart = day.date < start ? day.date.toISOString() : selectedStartDate.value;
          const finalEnd = day.date < start ? selectedStartDate.value : day.date.toISOString();
          
          emit('trigger-event', {
            name: 'range-complete',
            event: {
              startDate: finalStart,
              endDate: finalEnd,
              daysDifference: Math.ceil((new Date(finalEnd) - new Date(finalStart)) / (1000 * 60 * 60 * 24)),
            },
          });
        }
      }
    };

    // Time slots functionality
    const availableTimeSlots = computed(() => {
      return props.content?.timeSlots || [];
    });

    const timeSlotsHeaderText = computed(() => {
      if (selectedDate.value) {
        const date = new Date(selectedDate.value);
        const locale = props.content?.locale || 'en-US';
        return date.toLocaleDateString(locale, { weekday: 'long', month: 'long', day: 'numeric' });
      }
      return props.content?.timeSlotsHeader || 'Select a date';
    });

    const isTimeSlotSelected = (slot) => {
      return selectedTimeSlot.value === slot;
    };

    const handleTimeSlotClick = (slot) => {
      setSelectedTimeSlot(slot);
      
      // Create complete ISO datetime
      let dateTimeISO = null;
      if (selectedDate.value) {
        const dateStr = selectedDate.value.split('T')[0];
        dateTimeISO = `${dateStr}T${slot}:00.000Z`;
        setSelectedDateTime(dateTimeISO);
      }
      
      emit('trigger-event', {
        name: 'time-slot-select',
        event: {
          timeSlot: slot,
          date: selectedDate.value,
          dateTime: dateTimeISO,
        },
      });
      
      // Close calendar after selecting time slot
      setTimeout(() => closeCalendar(), 150);
    };
    
    // Click outside directive for closing dropdowns
    const vClickOutside = {
      mounted(el, binding) {
        el.clickOutsideEvent = (event) => {
          if (!(el === event.target || el.contains(event.target))) {
            binding.value();
          }
        };
        document.addEventListener('click', el.clickOutsideEvent);
      },
      unmounted(el) {
        document.removeEventListener('click', el.clickOutsideEvent);
      }
    };

    // Close calendar when clicking outside
    const handleClickOutside = (event) => {
      if (dropdownRef.value && inputRef.value) {
        const isClickInsideDropdown = dropdownRef.value.contains(event.target);
        const isClickInsideInput = inputRef.value.contains(event.target);
        
        if (!isClickInsideDropdown && !isClickInsideInput && isCalendarOpen.value) {
          closeCalendar();
        }
      }
    };

    // Setup click outside listener
    onMounted(() => {
      document.addEventListener('click', handleClickOutside);
    });

    onUnmounted(() => {
      document.removeEventListener('click', handleClickOutside);
    });

    // Reset time slot when showTimeSlots is disabled
    watch(() => props.content?.showTimeSlots, (newValue) => {
      if (!newValue) {
        setSelectedTimeSlot(null);
        setSelectedDateTime(null);
      }
    });

    // Watch for property changes that affect rendering
    watch(
      () => [
        props.content?.locale,
        props.content?.startWeekOnMonday,
        props.content?.showMonthYearDropdowns,
        props.content?.primaryColor,
        props.content?.backgroundColor,
        props.content?.headerBackground,
        props.content?.disablePastDates,
        props.content?.selectionMode,
        props.content?.showTimeSlots,
        props.content?.timeSlots,
        props.content?.headerHeight,
        props.content?.headerFontSize,
        props.content?.headerFontWeight,
        props.content?.weekdayFontSize,
        props.content?.weekdayFontWeight,
        props.content?.dayFontSize,
        props.content?.dayFontWeight,
        props.content?.timeslotHeaderFontSize,
        props.content?.timeslotHeaderFontWeight,
        props.content?.timeslotFontSize,
        props.content?.timeslotFontWeight,
        props.content?.containerBorder,
        props.content?.containerBorderRadius,
        props.content?.headerBorderBottom,
        props.content?.dayBorderRadius,
        props.content?.todayBorder,
        props.content?.todayBorderRadius,
        props.content?.timeslotsBorderLeft,
        props.content?.timeslotsBorderTop,
        props.content?.timeslotBorder,
        props.content?.timeslotBorderRadius,
      ],
      () => {
        // Styles are reactive via computed properties
      },
      { deep: true }
    );

    // Reset range selection when mode changes
    watch(() => props.content?.selectionMode, (newMode) => {
      if (newMode === 'single') {
        setSelectedStartDate(null);
        setSelectedEndDate(null);
      } else if (newMode === 'range') {
        setSelectedDate(null);
      }
      setSelectedTimeSlot(null);
      setSelectedDateTime(null);
    });

    // ==========================================
    // Component Actions (for workflows)
    // ==========================================
    
    // Action: Go to a specific date
    const goToDate = (dateString) => {
      if (!dateString) return;
      
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        console.warn('[Calendar] Invalid date string provided:', dateString);
        return;
      }
      
      currentDate.value = date;
      setCurrentMonth(date.getMonth());
      setCurrentYear(date.getFullYear());
      setCurrentMonthName(getMonthName(date));
      
      emit('trigger-event', {
        name: 'month-change',
        event: {
          month: date.getMonth(),
          year: date.getFullYear(),
          date: date.toISOString(),
        },
      });
    };

    // Action: Go to today
    const goToToday = () => {
      const today = new Date();
      currentDate.value = today;
      setCurrentMonth(today.getMonth());
      setCurrentYear(today.getFullYear());
      setCurrentMonthName(getMonthName(today));
      
      emit('trigger-event', {
        name: 'month-change',
        event: {
          month: today.getMonth(),
          year: today.getFullYear(),
          date: today.toISOString(),
        },
      });
    };

    return {
      inputRef,
      dropdownRef,
      calendarRef,
      currentDate,
      currentMonthYear,
      weekDays,
      calendarDays,
      monthOptions,
      monthShortOptions,
      navLabels,
      computedStyle,
      displayValue,
      iconHTML,
      isCalendarOpen,
      dropdownAlignment,
      toggleCalendar,
      closeCalendar,
      getDayClasses,
      getDayStyle,
      previousMonth,
      nextMonth,
      handleDayClick,
      // Custom dropdowns
      isMonthDropdownOpen,
      isYearDropdownOpen,
      toggleMonthDropdown,
      closeMonthDropdown,
      toggleYearDropdown,
      closeYearDropdown,
      selectMonth,
      selectYear,
      currentYearRange,
      currentYearRangeStart,
      currentYearRangeEnd,
      previousYearRange,
      nextYearRange,
      vClickOutside,
      availableTimeSlots,
      timeSlotsHeaderText,
      isTimeSlotSelected,
      handleTimeSlotClick,
      // Component Actions
      goToDate,
      goToToday,
      /* wwEditor:start */
      isEditing,
      /* wwEditor:end */
    };
  },
};
</script>

<style lang="scss" scoped>
// ============================================
// SHADCN-INSPIRED CALENDAR INPUT COMPONENT STYLES
// ============================================

// CSS Variables for theming
.calendar-input-wrapper {
  width: var(--input-width);
  position: relative;
}

// ============================================
// INPUT STYLES
// ============================================
.calendar-input {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: var(--input-height);
  padding: 0 12px;
  background: var(--background-color);
  border: 1px solid var(--border-color);
  border-radius: var(--input-border-radius);
  box-shadow: var(--input-shadow);
  cursor: pointer;
  transition: all 0.15s ease;
  outline: none;
  
  &:focus-within {
    border-color: var(--primary-color);
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }
}

.input-text {
  flex: 1;
  font-size: var(--input-font-size);
  font-weight: var(--input-font-weight);
  color: var(--text-color);
  user-select: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  
  &.is-placeholder {
    color: var(--placeholder-color);
  }
}

.input-icon {
  flex-shrink: 0;
  width: var(--input-icon-size);
  height: var(--input-icon-size);
  color: var(--input-icon-color);
  fill: currentColor;
  margin-left: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  :deep(svg) {
    width: 100%;
    height: 100%;
    fill: currentColor;
  }
}

// ============================================
// CALENDAR DROPDOWN
// ============================================
.calendar-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  z-index: 1000;
  background: var(--background-color);
  border: 1px solid var(--border-color);
  border-radius: var(--container-border-radius, 12px);
  box-shadow: var(--box-shadow);
  min-width: min(100%, var(--calendar-width));
  width: max-content;
  max-width: 90vw;
  overflow: hidden;
  
  // Dynamic alignment based on prop
  left: 0;
  transform: translateX(0);
  
  &[data-align="left"] {
    left: 0;
    transform: translateX(0);
  }
  
  &[data-align="right"] {
    left: auto;
    right: 0;
    transform: translateX(0);
  }
  
  &[data-align="center"] {
    left: 50%;
    transform: translateX(-50%);
  }
}

// Dropdown Animation
.calendar-dropdown-enter-active,
.calendar-dropdown-leave-active {
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.calendar-dropdown-enter-from {
  opacity: 0;
  
  &[data-align="left"] {
    transform: translateY(-8px) scale(0.96);
  }
  
  &[data-align="right"] {
    transform: translateY(-8px) scale(0.96);
  }
  
  &[data-align="center"] {
    transform: translateX(-50%) translateY(-8px) scale(0.96);
  }
}

.calendar-dropdown-leave-to {
  opacity: 0;
  
  &[data-align="left"] {
    transform: translateY(-4px) scale(0.98);
  }
  
  &[data-align="right"] {
    transform: translateY(-4px) scale(0.98);
  }
  
  &[data-align="center"] {
    transform: translateX(-50%) translateY(-4px) scale(0.98);
  }
}

.calendar-wrapper {
  --radius: 0.5rem;
  --radius-sm: 0.375rem;
  --radius-lg: 0.75rem;
  
  // Shadows
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  
  // Ring for focus states
  --ring-color: var(--primary-color);
  --ring-offset: 2px;
  
  // Muted colors (using design tokens)
  --muted: var(--hover-color, #f4f4f5);
  --muted-foreground: var(--muted-color, #71717a);
  --accent: var(--hover-color, #f4f4f5);
  --accent-foreground: var(--text-color, #18181b);
  
  --radius: 0.5rem;
  --radius-sm: 0.375rem;
  --radius-lg: 0.75rem;
  
  // Shadows
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  
  // Ring for focus states
  --ring-color: var(--primary-color);
  --ring-offset: 2px;
  
  // Muted colors (using design tokens)
  --muted: var(--hover-color, #f4f4f5);
  --muted-foreground: var(--muted-color, #71717a);
  --accent: var(--hover-color, #f4f4f5);
  --accent-foreground: var(--text-color, #18181b);
}

// Main Layout
.calendar-layout {
  display: flex;
  flex-direction: column;
  gap: 0;
  width: var(--calendar-width);
  max-width: 90vw;
  background: var(--background-color);
  padding: var(--calendar-padding, 16px);
}

.calendar-container {
  width: 100%;
  min-width: 280px;
}

// ============================================
// HEADER STYLES
// ============================================
.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 8px 16px 8px;
  background: transparent;
  border-bottom: var(--header-border-bottom, none);
  height: var(--header-height);
  position: relative;
}

.calendar-title-container {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.calendar-title {
  margin: 0;
  font-size: var(--header-font-size, 14px);
  font-weight: var(--header-font-weight, 500);
  color: var(--header-text-color, #18181b);
  text-align: center;
  letter-spacing: -0.01em;
}

.dropdowns-container {
  display: flex;
  gap: 2px;
  align-items: center;
}

// ============================================
// NAV BUTTONS (shadcn ghost button style)
// ============================================
.nav-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: var(--day-border-radius, 6px);
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  transition: all 0.15s ease;
  outline: none;
  
  svg {
    width: 16px;
    height: 16px;
    stroke-width: 2;
  }
  
  &:hover {
    background: var(--accent);
    color: var(--accent-foreground);
  }
  
  &:focus-visible {
    outline: 2px solid var(--ring-color);
    outline-offset: var(--ring-offset);
  }
  
  &:active {
    transform: scale(0.95);
  }
}

// ============================================
// CUSTOM DROPDOWN (clean text style)
// ============================================
.custom-dropdown {
  position: static;
}

.dropdown-trigger {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 4px 8px;
  font-size: var(--header-font-size, 14px);
  font-weight: var(--header-font-weight, 500);
  font-family: inherit;
  border: none;
  border-radius: var(--day-border-radius, 6px);
  background: transparent;
  color: inherit;
  cursor: pointer;
  transition: all 0.15s ease;
  outline: none;
  white-space: nowrap;
  
  .trigger-text {
    transition: opacity 0.15s ease;
  }
  
  &:hover {
    background: var(--accent);
    
    .dropdown-chevron {
      opacity: 0.8;
    }
  }
  
  &:focus-visible {
    outline: 2px solid var(--ring-color);
    outline-offset: var(--ring-offset);
  }
}

.dropdown-chevron {
  width: 12px;
  height: 12px;
  transition: transform 0.2s ease, opacity 0.15s ease;
  flex-shrink: 0;
  opacity: 0.4;
  margin-top: 1px;
  
  &.is-open {
    transform: rotate(180deg);
    opacity: 0.8;
  }
}

.dropdown-panel {
  position: absolute;
  top: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  background: var(--background-color);
  border: 1px solid var(--border-color);
  border-radius: var(--container-border-radius, 12px);
  z-index: 1000;
  overflow: hidden;
  box-shadow: var(--box-shadow);
}

.month-panel {
  min-width: 200px;
}

.year-panel {
  min-width: 240px;
}

.dropdown-grid {
  padding: 8px;
  display: grid;
  gap: 2px;
}

.month-grid {
  grid-template-columns: repeat(3, 1fr);
}

.year-grid {
  grid-template-columns: repeat(4, 1fr);
}

.grid-item {
  padding: 8px 10px;
  font-size: 13px;
  font-weight: 400;
  border: none;
  border-radius: var(--day-border-radius, 6px);
  background: transparent;
  color: var(--dropdown-item-color, #18181b);
  cursor: pointer;
  transition: all 0.15s ease;
  text-align: center;
  outline: none;
  
  &:hover {
    background: var(--accent);
    color: var(--accent-foreground);
  }
  
  &:focus-visible {
    outline: 2px solid var(--ring-color);
    outline-offset: -2px;
  }
  
  &.is-selected {
    background: var(--primary-color);
    color: white;
    font-weight: 500;
    
    &:hover {
      background: var(--primary-color);
      opacity: 0.9;
    }
  }
}

// Year Navigation Footer
.year-nav-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px;
  border-top: 1px solid var(--border-color);
  gap: 8px;
}

.year-nav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 500;
  border: none;
  border-radius: var(--day-border-radius, 6px);
  background: transparent;
  color: var(--text-color);
  cursor: pointer;
  transition: all 0.15s ease;
  
  svg {
    width: 12px;
    height: 12px;
  }
  
  &:hover {
    background: var(--accent);
    color: var(--accent-foreground);
  }
  
  &:focus-visible {
    outline: 2px solid var(--ring-color);
    outline-offset: var(--ring-offset);
  }
  
  &:active {
    transform: scale(0.97);
  }
}

// Dropdown Animation
.dropdown-fade-enter-active,
.dropdown-fade-leave-active {
  transition: all 0.15s cubic-bezier(0.16, 1, 0.3, 1);
}

.dropdown-fade-enter-from {
  opacity: 0;
  transform: translateX(-50%) translateY(-4px);
}

.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-4px);
}

// ============================================
// CALENDAR GRID
// ============================================
.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0;
  padding: 0;
}

.weekday-header {
  text-align: center;
  font-weight: var(--weekday-font-weight, 400);
  font-size: var(--weekday-font-size, 11px);
  text-transform: uppercase;
  color: var(--weekday-text-color, var(--muted-foreground));
  padding: 8px 0;
  letter-spacing: 0.05em;
}

.calendar-day {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  border-radius: var(--day-border-radius, 6px);
  transition: all 0.15s ease;
  margin: 1px;
  
  &:hover:not(.is-disabled):not(.is-selected):not(.is-range-start):not(.is-range-end) {
    background: var(--day-hover-color, var(--accent));
  }
  
  &:focus-visible {
    outline: 2px solid var(--ring-color);
    outline-offset: -2px;
    z-index: 10;
  }
  
  &.is-today:not(.is-selected):not(.is-range-start):not(.is-range-end) {
    background: var(--day-hover-color, var(--accent));
    
    .day-number {
      color: var(--today-color, var(--primary-color));
      font-weight: 600;
    }
  }
  
  &.is-selected {
    background: var(--primary-color);
    
    .day-number {
      color: var(--selected-text-color);
      font-weight: 500;
    }
    
    &:hover {
      background: var(--primary-color);
      opacity: 0.9;
    }
  }
  
  &.is-range-start,
  &.is-range-end {
    background: var(--primary-color);
    
    .day-number {
      color: var(--selected-text-color);
      font-weight: 500;
    }
  }
  
  &.is-range-start {
    border-radius: var(--day-border-radius, 6px) 0 0 var(--day-border-radius, 6px);
    margin-right: 0;
  }
  
  &.is-range-end {
    border-radius: 0 var(--day-border-radius, 6px) var(--day-border-radius, 6px) 0;
    margin-left: 0;
  }
  
  &.is-in-range {
    background: color-mix(in srgb, var(--primary-color) 15%, transparent);
    border-radius: 0;
    margin-left: 0;
    margin-right: 0;
    
    .day-number {
      color: var(--primary-color);
      font-weight: 500;
    }
  }
  
  &.is-outside-month {
    .day-number {
      color: var(--outside-month-color, var(--disabled-color));
    }
    
    &:hover {
      background: transparent;
    }
  }
  
  &.is-disabled {
    cursor: not-allowed;
    
    .day-number {
      color: var(--disabled-color);
      opacity: 0.5;
    }
    
    &:hover {
      background: transparent;
    }
  }
}

.day-number {
  font-size: var(--day-font-size, 14px);
  font-weight: var(--day-font-weight, 400);
  color: var(--day-text-color, #18181b);
  user-select: none;
  line-height: 1;
}

// ============================================
// TIME SLOTS (shadcn style) - Below Calendar
// ============================================
.time-slots-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--border-color);
  padding-top: 16px;
  margin-top: 16px;
}

.time-slots-header {
  font-size: var(--timeslot-header-font-size, 14px);
  font-weight: var(--timeslot-header-font-weight, 500);
  margin-bottom: 12px;
  color: var(--text-color, #18181b);
  letter-spacing: -0.01em;
}

.time-slots-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  max-height: 200px;
  overflow-y: auto;
  padding-right: 4px;
  padding-bottom: 4px;
  
  // Custom scrollbar (shadcn style)
  &::-webkit-scrollbar {
    width: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  
  &::-webkit-scrollbar-thumb {
    background: var(--border-color);
    border-radius: 4px;
    border: 2px solid transparent;
    background-clip: padding-box;
    
    &:hover {
      background: var(--muted-foreground);
      background-clip: padding-box;
    }
  }
}

.time-slot {
  padding: 8px 12px;
  background: transparent;
  border: var(--timeslot-border);
  border-radius: var(--timeslot-border-radius, var(--radius-sm));
  font-size: var(--timeslot-font-size, 13px);
  font-weight: var(--timeslot-font-weight, 400);
  color: var(--text-color);
  cursor: pointer;
  transition: all 0.15s ease;
  text-align: center;
  outline: none;
  font-variant-numeric: tabular-nums;
  
  &:hover:not(.is-selected) {
    background: var(--accent);
    border-color: var(--border-color);
  }
  
  &:focus-visible {
    outline: 2px solid var(--ring-color);
    outline-offset: var(--ring-offset);
  }
  
  &.is-selected {
    background: var(--primary-color);
    border-color: var(--primary-color);
    color: var(--selected-text-color);
    font-weight: 500;
    
    &:hover {
      opacity: 0.9;
    }
  }
  
  &:active {
    transform: scale(0.97);
  }
}

.no-slots-message {
  grid-column: 1 / -1;
  padding: 24px 16px;
  text-align: center;
  color: var(--muted-foreground);
  font-size: 13px;
}

// ============================================
// RESPONSIVE DESIGN
// ============================================
@media (max-width: 768px) {
  .calendar-dropdown {
    max-width: 95vw;
  }
  .calendar-layout {
    padding: 12px;
  }
  
  .calendar-header {
    padding: 4px 4px 12px 4px;
  }
  
  .calendar-title {
    font-size: 13px;
  }
  
  .dropdowns-container {
    gap: 6px;
  }
  
  .dropdown-trigger {
    padding: 5px 10px;
    font-size: 13px;
  }
  
  .month-panel {
    min-width: 200px;
  }
  
  .year-panel {
    min-width: 240px;
  }
  
  .grid-item {
    padding: 7px 8px;
    font-size: 12px;
  }
  
  .nav-button {
    width: 28px;
    height: 28px;
    
    svg {
      width: 14px;
      height: 14px;
    }
  }
  
  .weekday-header {
    font-size: 10px;
    padding: 6px 0;
  }
  
  .day-number {
    font-size: 13px;
  }
  
  .time-slots-list {
    grid-template-columns: repeat(3, 1fr);
    max-height: 180px;
  }
  
  .time-slot {
    padding: 7px 10px;
    font-size: 12px;
  }
}

@media (max-width: 480px) {
  .calendar-layout {
    padding: 10px;
    gap: 16px;
  }
  
  .dropdowns-container {
    gap: 4px;
  }
  
  .dropdown-trigger {
    padding: 4px 8px;
    font-size: 12px;
    gap: 4px;
  }
  
  .dropdown-chevron {
    width: 10px;
    height: 10px;
  }
  
  .month-panel {
    min-width: 180px;
  }
  
  .year-panel {
    min-width: 220px;
  }
  
  .dropdown-grid {
    padding: 6px;
    gap: 3px;
  }
  
  .grid-item {
    padding: 6px;
    font-size: 11px;
  }
  
  .year-nav-footer {
    padding: 6px;
  }
  
  .year-nav-btn {
    padding: 4px 8px;
    font-size: 11px;
    
    svg {
      width: 10px;
      height: 10px;
    }
  }
  
  .calendar-day {
    margin: 0;
  }
  
  .day-number {
    font-size: 12px;
  }
  
  .weekday-header {
    font-size: 9px;
  }
  
  .time-slots-container {
    padding-top: 12px;
    margin-top: 12px;
  }
  
  .time-slots-header {
    font-size: 13px;
    margin-bottom: 10px;
  }
  
  .time-slots-list {
    grid-template-columns: repeat(2, 1fr);
    gap: 4px;
    max-height: 160px;
  }
  
  .time-slot {
    padding: 6px 8px;
    font-size: 11px;
  }
}
</style>
