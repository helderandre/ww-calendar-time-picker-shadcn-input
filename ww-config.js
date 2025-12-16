export default {
  editor: {
    label: {
      en: 'Calendar',
      pt: 'Calendário',
    },
    icon: 'calendar',
    bubble: {
      icon: 'calendar',
    },
  },
  triggerEvents: [
    {
      name: 'date-select',
      label: { en: 'On date select', pt: 'Ao selecionar data' },
      event: {
        date: '',
        selectedDateTime: '',
        dayNumber: 0,
        isCurrentMonth: true,
      },
      default: true,
    },
    {
      name: 'range-start-select',
      label: { en: 'On range start select', pt: 'Ao selecionar início do período' },
      event: {
        startDate: '',
        dayNumber: 0,
      },
    },
    {
      name: 'range-complete',
      label: { en: 'On range complete', pt: 'Ao completar período' },
      event: {
        startDate: '',
        endDate: '',
        daysDifference: 0,
      },
    },
    {
      name: 'time-slot-select',
      label: { en: 'On time slot select', pt: 'Ao selecionar horário' },
      event: {
        timeSlot: '',
        date: '',
        dateTime: '',
      },
    },
    {
      name: 'month-change',
      label: { en: 'On month change', pt: 'Ao mudar de mês' },
      event: {
        month: 0,
        year: 0,
        date: '',
      },
    },
  ],
  actions: [
    {
      label: { en: 'Go to date', pt: 'Ir para data' },
      action: 'goToDate',
      args: [
        {
          name: 'date',
          type: 'string',
          required: true,
          /* wwEditor:start */
          bindingValidation: {
            type: 'string',
            tooltip: 'ISO date string (e.g., "2024-01-15" or "2024-01-15T00:00:00.000Z")',
          },
          /* wwEditor:end */
        },
      ],
    },
    {
      label: { en: 'Go to today', pt: 'Ir para hoje' },
      action: 'goToToday',
      args: [],
    },
  ],
  properties: {
    // ═══════════════════════════════════════════════════════════════
    // INPUT PROPERTIES
    // ═══════════════════════════════════════════════════════════════
    placeholder: {
      label: {
        en: 'Placeholder',
        pt: 'Placeholder',
      },
      type: 'Text',
      section: 'settings',
      bindable: true,
      defaultValue: 'Select a date',
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Placeholder text shown in the input',
      },
      propertyHelp: {
        en: 'Text shown in the input when no date is selected',
        pt: 'Texto exibido no input quando nenhuma data está selecionada',
      },
      /* wwEditor:end */
    },
    dateFormat: {
      label: {
        en: 'Date Format',
        pt: 'Formato de Data',
      },
      type: 'TextSelect',
      section: 'settings',
      options: {
        options: [
          { value: 'short', label: 'Short (12/31/2024)' },
          { value: 'medium', label: 'Medium (Dec 31, 2024)' },
          { value: 'long', label: 'Long (December 31, 2024)' },
          { value: 'full', label: 'Full (Tuesday, December 31, 2024)' },
        ],
      },
      defaultValue: 'medium',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Valid values: short | medium | long | full',
      },
      propertyHelp: {
        en: 'Format for displaying the selected date in the input',
        pt: 'Formato para exibir a data selecionada no input',
      },
      /* wwEditor:end */
    },
    inputWidth: {
      label: {
        en: 'Input Width',
        pt: 'Largura do Input',
      },
      type: 'Length',
      section: 'settings',
      defaultValue: '100%',
      bindable: true,
    },
    dropdownAlign: {
      label: {
        en: 'Dropdown Alignment',
        pt: 'Alinhamento do Dropdown',
      },
      type: 'TextSelect',
      section: 'settings',
      options: {
        options: [
          { value: 'auto', label: 'Auto' },
          { value: 'left', label: 'Left' },
          { value: 'center', label: 'Center' },
          { value: 'right', label: 'Right' },
        ],
      },
      defaultValue: 'auto',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Valid values: auto | left | center | right',
      },
      propertyHelp: {
        en: 'Alignment of the calendar dropdown. Auto detects best position.',
        pt: 'Alinhamento do dropdown do calendário. Auto detecta a melhor posição.',
      },
      /* wwEditor:end */
    },
    initialDate: {
      label: {
        en: 'Initial Date',
        pt: 'Data Inicial',
      },
      type: 'Text',
      section: 'settings',
      bindable: true,
      defaultValue: new Date().toISOString(),
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'ISO date string (e.g., "2024-01-15T00:00:00.000Z")',
      },
      propertyHelp: {
        en: 'Set the initial date to display in the calendar (ISO format)',
        pt: 'Define a data inicial para exibir no calendário (formato ISO)',
      },
      /* wwEditor:end */
    },
    locale: {
      label: {
        en: 'Locale',
        pt: 'Idioma',
      },
      type: 'TextSelect',
      section: 'settings',
      options: {
        options: [
          { value: 'en-US', label: 'English (US)' },
          { value: 'pt-BR', label: 'Português (BR)' },
          { value: 'es-ES', label: 'Español' },
          { value: 'fr-FR', label: 'Français' },
          { value: 'de-DE', label: 'Deutsch' },
          { value: 'it-IT', label: 'Italiano' },
        ],
      },
      defaultValue: 'en-US',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Valid locale code (e.g., en-US, pt-BR)',
      },
      /* wwEditor:end */
    },
    startWeekOnMonday: {
      label: {
        en: 'Start Week on Monday',
        pt: 'Começar Semana na Segunda',
      },
      type: 'OnOff',
      section: 'settings',
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'boolean',
        tooltip: 'Start week on Monday instead of Sunday',
      },
      /* wwEditor:end */
    },
    showMonthYearDropdowns: {
      label: {
        en: 'Show Month/Year Dropdowns',
        pt: 'Mostrar Dropdowns de Mês/Ano',
      },
      type: 'OnOff',
      section: 'settings',
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'boolean',
        tooltip: 'Show dropdowns to select month and year directly',
      },
      propertyHelp: {
        en: 'Replace the month/year title with dropdown selectors',
        pt: 'Substitui o título mês/ano por seletores dropdown',
      },
      /* wwEditor:end */
    },
    disablePastDates: {
      label: {
        en: 'Disable Past Dates',
        pt: 'Desabilitar Datas Passadas',
      },
      type: 'OnOff',
      section: 'settings',
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'boolean',
        tooltip: 'Prevent selection of dates before today',
      },
      /* wwEditor:end */
    },
    selectionMode: {
      label: {
        en: 'Selection Mode',
        pt: 'Modo de Seleção',
      },
      type: 'TextSelect',
      section: 'settings',
      options: {
        options: [
          { value: 'single', label: 'Single Date' },
          { value: 'range', label: 'Date Range' },
        ],
      },
      defaultValue: 'single',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Valid values: single | range',
      },
      propertyHelp: {
        en: 'Choose between single date selection or date range selection',
        pt: 'Escolha entre seleção de data única ou período de datas',
      },
      /* wwEditor:end */
    },
    showTimeSlots: {
      label: {
        en: 'Show Time Slots',
        pt: 'Mostrar Horários',
      },
      type: 'OnOff',
      section: 'settings',
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'boolean',
        tooltip: 'Show or hide time slots panel',
      },
      /* wwEditor:end */
    },
    timeSlots: {
      label: {
        en: 'Time Slots',
        pt: 'Horários Disponíveis',
      },
      type: 'Array',
      section: 'settings',
      bindable: true,
      defaultValue: ['09:00', '09:15', '09:30', '09:45', '10:00', '10:15', '10:30', '10:45', '11:00'],
      options: {
        expandable: true,
        getItemLabel(item, index) {
          return item || `Slot ${index + 1}`;
        },
        item: {
          type: 'Text',
          defaultValue: '12:00',
        },
      },
      /* wwEditor:start */
      bindingValidation: {
        type: 'array',
        tooltip: 'Array of time slots (e.g., ["09:00", "10:00", "11:00"])',
      },
      propertyHelp: {
        en: 'List of available time slots to display',
        pt: 'Lista de horários disponíveis para exibir',
      },
      /* wwEditor:end */
      hidden: (content) => !content?.showTimeSlots,
    },
    timeSlotsHeader: {
      label: {
        en: 'Time Slots Header',
        pt: 'Cabeçalho dos Horários',
      },
      type: 'Text',
      section: 'settings',
      bindable: true,
      defaultValue: 'Select a date',
      hidden: (content) => !content?.showTimeSlots,
    },
    noSlotsMessage: {
      label: {
        en: 'No Slots Message',
        pt: 'Mensagem Sem Horários',
      },
      type: 'Text',
      section: 'settings',
      bindable: true,
      defaultValue: 'No time slots available',
      hidden: (content) => !content?.showTimeSlots,
    },
    
    // ═══════════════════════════════════════════════════════════════
    // DESIGN TOKENS - Core colors (change here to update everywhere)
    // ═══════════════════════════════════════════════════════════════
    primaryColor: {
      label: {
        en: 'Primary Color',
        pt: 'Cor Primária',
      },
      type: 'Color',
      section: 'style',
      defaultValue: '#18181b',
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Main accent color used for selections, today indicator, and interactive elements',
        pt: 'Cor principal usada para seleções, indicador de hoje e elementos interativos',
      },
      /* wwEditor:end */
    },
    textColor: {
      label: {
        en: 'Text Color',
        pt: 'Cor do Texto',
      },
      type: 'Color',
      section: 'style',
      defaultValue: '#18181b',
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Main text color used for headers, days, and dropdown items',
        pt: 'Cor principal do texto usada para cabeçalhos, dias e itens do dropdown',
      },
      /* wwEditor:end */
    },
    mutedColor: {
      label: {
        en: 'Muted Color',
        pt: 'Cor Secundária',
      },
      type: 'Color',
      section: 'style',
      defaultValue: '#71717a',
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Secondary color for weekday labels and less prominent text',
        pt: 'Cor secundária para labels de dias da semana e texto menos proeminente',
      },
      /* wwEditor:end */
    },
    backgroundColor: {
      label: {
        en: 'Background Color',
        pt: 'Cor de Fundo',
      },
      type: 'Color',
      section: 'style',
      defaultValue: '#ffffff',
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Background color for the calendar container and dropdowns',
        pt: 'Cor de fundo para o container do calendário e dropdowns',
      },
      /* wwEditor:end */
    },
    hoverColor: {
      label: {
        en: 'Hover Color',
        pt: 'Cor de Hover',
      },
      type: 'Color',
      section: 'style',
      defaultValue: '#f4f4f5',
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Background color when hovering over days and interactive elements',
        pt: 'Cor de fundo ao passar o mouse sobre dias e elementos interativos',
      },
      /* wwEditor:end */
    },
    borderColor: {
      label: {
        en: 'Border Color',
        pt: 'Cor da Borda',
      },
      type: 'Color',
      section: 'style',
      defaultValue: '#e4e4e7',
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Color used for all borders (container, time slots, etc.)',
        pt: 'Cor usada para todas as bordas (container, horários, etc.)',
      },
      /* wwEditor:end */
    },
    disabledColor: {
      label: {
        en: 'Disabled/Outside Color',
        pt: 'Cor Desabilitado/Fora',
      },
      type: 'Color',
      section: 'style',
      defaultValue: '#a1a1aa',
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Color for disabled dates and days outside current month',
        pt: 'Cor para datas desabilitadas e dias fora do mês atual',
      },
      /* wwEditor:end */
    },
    
    // ═══════════════════════════════════════════════════════════════
    // INPUT STYLES
    // ═══════════════════════════════════════════════════════════════
    inputHeight: {
      label: {
        en: 'Input Height',
        pt: 'Altura do Input',
      },
      type: 'Length',
      section: 'style',
      defaultValue: '40px',
      bindable: true,
    },
    inputFontSize: {
      label: {
        en: 'Input Font Size',
        pt: 'Tamanho da Fonte do Input',
      },
      type: 'Length',
      section: 'style',
      defaultValue: '14px',
      bindable: true,
    },
    inputBorderRadius: {
      label: {
        en: 'Input Border Radius',
        pt: 'Raio da Borda do Input',
      },
      type: 'Length',
      section: 'style',
      defaultValue: '6px',
      bindable: true,
    },
    inputFontWeight: {
      label: {
        en: 'Input Font Weight',
        pt: 'Peso da Fonte do Input',
      },
      type: 'TextSelect',
      section: 'style',
      options: {
        options: [
          { value: '300', label: 'Light (300)' },
          { value: '400', label: 'Regular (400)' },
          { value: '500', label: 'Medium (500)' },
          { value: '600', label: 'Semibold (600)' },
          { value: '700', label: 'Bold (700)' },
          { value: '800', label: 'Extra Bold (800)' },
        ],
      },
      defaultValue: '400',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Valid values: 300 | 400 | 500 | 600 | 700 | 800',
      },
      /* wwEditor:end */
    },
    placeholderColor: {
      label: {
        en: 'Placeholder Color',
        pt: 'Cor do Placeholder',
      },
      type: 'Color',
      section: 'style',
      defaultValue: '#a1a1aa',
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Color for the placeholder text in the input',
        pt: 'Cor do texto do placeholder no input',
      },
      /* wwEditor:end */
    },
    inputShadow: {
      label: {
        en: 'Input Shadow',
        pt: 'Sombra do Input',
      },
      type: 'TextSelect',
      section: 'style',
      options: {
        options: [
          { value: 'none', label: 'None' },
          { value: '0 1px 2px 0 rgb(0 0 0 / 0.05)', label: 'Small' },
          { value: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)', label: 'Medium' },
          { value: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)', label: 'Large' },
          { value: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)', label: 'Extra Large' },
        ],
      },
      defaultValue: 'none',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'CSS box-shadow value',
      },
      propertyHelp: {
        en: 'Shadow applied to the input field',
        pt: 'Sombra aplicada ao campo de input',
      },
      /* wwEditor:end */
    },
    // ═══════════════════════════════════════════════════════════════
    // INPUT ICON
    // ═══════════════════════════════════════════════════════════════
    inputIcon: {
      label: {
        en: 'Input Icon',
        pt: 'Ícone do Input',
      },
      type: 'SystemIcon',
      section: 'style',
      bindable: true,
      defaultValue: 'lucide/calendar',
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Icon code (e.g., "lucide/calendar", "phosphor-regular/calendar")',
      },
      propertyHelp: {
        en: 'Icon displayed in the input field. Use format: iconSet/icon-name',
        pt: 'Ícone exibido no campo de input. Use formato: iconSet/icon-name',
      },
      /* wwEditor:end */
    },
    inputIconSize: {
      label: {
        en: 'Icon Size',
        pt: 'Tamanho do Ícone',
      },
      type: 'Length',
      section: 'style',
      defaultValue: '18px',
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Size of the input icon',
        pt: 'Tamanho do ícone do input',
      },
      /* wwEditor:end */
    },
    inputIconColor: {
      label: {
        en: 'Icon Color',
        pt: 'Cor do Ícone',
      },
      type: 'Color',
      section: 'style',
      defaultValue: '#71717a',
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Color of the input icon',
        pt: 'Cor do ícone do input',
      },
      /* wwEditor:end */
    },
    // ═══════════════════════════════════════════════════════════════
    // LAYOUT - Dimensions
    // ═════════════════════════════════════════════════════════════════
    width: {
      label: {
        en: 'Calendar Width',
        pt: 'Largura do Calendário',
      },
      type: 'Length',
      section: 'style',
      defaultValue: '340px',
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Width of the calendar dropdown',
        pt: 'Largura do dropdown do calendário',
      },
      /* wwEditor:end */
    },
    height: {
      label: {
        en: 'Calendar Height',
        pt: 'Altura do Calendário',
      },
      type: 'Length',
      section: 'style',
      defaultValue: 'auto',
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Height of the calendar dropdown',
        pt: 'Altura do dropdown do calendário',
      },
      /* wwEditor:end */
    },
    headerHeight: {
      label: {
        en: 'Header Height',
        pt: 'Altura do Cabeçalho',
      },
      type: 'Length',
      section: 'style',
      defaultValue: 'auto',
      bindable: true,
    },
    headerBackground: {
      label: {
        en: 'Header Background',
        pt: 'Fundo do Cabeçalho',
      },
      type: 'Color',
      section: 'style',
      defaultValue: 'transparent',
      bindable: true,
    },
    boxShadow: {
      label: {
        en: 'Box Shadow',
        pt: 'Sombra',
      },
      type: 'TextSelect',
      section: 'style',
      options: {
        options: [
          { value: 'none', label: 'None' },
          { value: '0 1px 2px 0 rgb(0 0 0 / 0.05)', label: 'Small' },
          { value: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)', label: 'Medium' },
          { value: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)', label: 'Large' },
          { value: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)', label: 'Extra Large' },
          { value: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)', label: '2XL' },
          { value: '0 25px 50px -12px rgb(0 0 0 / 0.25)', label: '3XL' },
        ],
      },
      defaultValue: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'CSS box-shadow value',
      },
      propertyHelp: {
        en: 'Shadow applied to the calendar container and dropdowns',
        pt: 'Sombra aplicada ao container do calendário e dropdowns',
      },
      /* wwEditor:end */
    },
    padding: {
      label: {
        en: 'Padding',
        pt: 'Espaçamento Interno',
      },
      type: 'Length',
      section: 'style',
      defaultValue: '16px',
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Internal spacing of the calendar container',
        pt: 'Espaçamento interno do container do calendário',
      },
      /* wwEditor:end */
    },
    
    // ═══════════════════════════════════════════════════════════════
    // BORDERS - Uses borderColor from Design Tokens
    // ═══════════════════════════════════════════════════════════════
    showContainerBorder: {
      label: {
        en: 'Show Container Border',
        pt: 'Mostrar Borda do Container',
      },
      type: 'OnOff',
      section: 'borders',
      defaultValue: true,
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Toggle container border on/off (uses Border Color from Design Tokens)',
        pt: 'Ativar/desativar borda do container (usa a Cor da Borda dos Design Tokens)',
      },
      /* wwEditor:end */
    },
    containerBorderRadius: {
      label: {
        en: 'Container Border Radius',
        pt: 'Raio da Borda do Container',
      },
      type: 'Length',
      section: 'borders',
      defaultValue: '12px',
      bindable: true,
    },
    headerBorderBottom: {
      label: {
        en: 'Header Border Bottom',
        pt: 'Borda Inferior do Cabeçalho',
      },
      type: 'OnOff',
      section: 'borders',
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Toggle header border (uses Border Color from Design Tokens)',
        pt: 'Ativar/desativar borda do cabeçalho (usa a Cor da Borda dos Design Tokens)',
      },
      /* wwEditor:end */
    },
    dayBorderRadius: {
      label: {
        en: 'Day Border Radius',
        pt: 'Raio da Borda dos Dias',
      },
      type: 'Length',
      section: 'borders',
      defaultValue: '6px',
      bindable: true,
    },
    showTodayBorder: {
      label: {
        en: 'Show Today Border',
        pt: 'Mostrar Borda do Dia Atual',
      },
      type: 'OnOff',
      section: 'borders',
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Show border around today (uses Primary Color)',
        pt: 'Mostrar borda ao redor de hoje (usa a Cor Primária)',
      },
      /* wwEditor:end */
    },
    todayBorderRadius: {
      label: {
        en: 'Today Border Radius',
        pt: 'Raio da Borda do Dia Atual',
      },
      type: 'Length',
      section: 'borders',
      defaultValue: '6px',
      bindable: true,
      hidden: (content) => !content?.showTodayBorder,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Use "50%" for circle or specific value like "8px"',
        pt: 'Use "50%" para círculo ou valor específico como "8px"',
      },
      /* wwEditor:end */
    },
    showTimeslotsBorderLeft: {
      label: {
        en: 'Show Separator Border',
        pt: 'Mostrar Borda Separadora',
      },
      type: 'OnOff',
      section: 'borders',
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Show left border separating calendar from time slots (desktop)',
        pt: 'Mostrar borda esquerda separando calendário dos horários (desktop)',
      },
      /* wwEditor:end */
      hidden: (content) => !content?.showTimeSlots,
    },
    showTimeslotsBorderTop: {
      label: {
        en: 'Show Mobile Separator',
        pt: 'Mostrar Separador Mobile',
      },
      type: 'OnOff',
      section: 'borders',
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Show top border separating calendar from time slots (mobile)',
        pt: 'Mostrar borda superior separando calendário dos horários (mobile)',
      },
      /* wwEditor:end */
      hidden: (content) => !content?.showTimeSlots,
    },
    showTimeslotBorder: {
      label: {
        en: 'Show Time Slot Border',
        pt: 'Mostrar Borda dos Horários',
      },
      type: 'OnOff',
      section: 'borders',
      defaultValue: true,
      bindable: true,
      /* wwEditor:start */
      propertyHelp: {
        en: 'Show border around time slot buttons',
        pt: 'Mostrar borda ao redor dos botões de horário',
      },
      /* wwEditor:end */
      hidden: (content) => !content?.showTimeSlots,
    },
    timeslotBorderRadius: {
      label: {
        en: 'Time Slot Border Radius',
        pt: 'Raio da Borda dos Botões de Horário',
      },
      type: 'Length',
      section: 'borders',
      defaultValue: '6px',
      bindable: true,
      hidden: (content) => !content?.showTimeSlots,
    },
    
    // ═══════════════════════════════════════════════════════════════
    // TYPOGRAPHY
    // ═══════════════════════════════════════════════════════════════
    headerFontSize: {
      label: {
        en: 'Header Font Size',
        pt: 'Tamanho da Fonte do Cabeçalho',
      },
      type: 'Length',
      section: 'typography',
      defaultValue: '14px',
      bindable: true,
    },
    headerFontWeight: {
      label: {
        en: 'Header Font Weight',
        pt: 'Peso da Fonte do Cabeçalho',
      },
      type: 'TextSelect',
      section: 'typography',
      options: {
        options: [
          { value: '300', label: 'Light (300)' },
          { value: '400', label: 'Regular (400)' },
          { value: '500', label: 'Medium (500)' },
          { value: '600', label: 'Semibold (600)' },
          { value: '700', label: 'Bold (700)' },
          { value: '800', label: 'Extra Bold (800)' },
        ],
      },
      defaultValue: '500',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Valid values: 300 | 400 | 500 | 600 | 700 | 800',
      },
      /* wwEditor:end */
    },
    weekdayFontSize: {
      label: {
        en: 'Weekday Font Size',
        pt: 'Tamanho da Fonte dos Dias da Semana',
      },
      type: 'Length',
      section: 'typography',
      defaultValue: '11px',
      bindable: true,
    },
    weekdayFontWeight: {
      label: {
        en: 'Weekday Font Weight',
        pt: 'Peso da Fonte dos Dias da Semana',
      },
      type: 'TextSelect',
      section: 'typography',
      options: {
        options: [
          { value: '300', label: 'Light (300)' },
          { value: '400', label: 'Regular (400)' },
          { value: '500', label: 'Medium (500)' },
          { value: '600', label: 'Semibold (600)' },
          { value: '700', label: 'Bold (700)' },
          { value: '800', label: 'Extra Bold (800)' },
        ],
      },
      defaultValue: '400',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Valid values: 300 | 400 | 500 | 600 | 700 | 800',
      },
      /* wwEditor:end */
    },
    dayFontSize: {
      label: {
        en: 'Day Font Size',
        pt: 'Tamanho da Fonte dos Dias',
      },
      type: 'Length',
      section: 'typography',
      defaultValue: '14px',
      bindable: true,
    },
    dayFontWeight: {
      label: {
        en: 'Day Font Weight',
        pt: 'Peso da Fonte dos Dias',
      },
      type: 'TextSelect',
      section: 'typography',
      options: {
        options: [
          { value: '300', label: 'Light (300)' },
          { value: '400', label: 'Regular (400)' },
          { value: '500', label: 'Medium (500)' },
          { value: '600', label: 'Semibold (600)' },
          { value: '700', label: 'Bold (700)' },
          { value: '800', label: 'Extra Bold (800)' },
        ],
      },
      defaultValue: '400',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Valid values: 300 | 400 | 500 | 600 | 700 | 800',
      },
      /* wwEditor:end */
    },
    timeslotHeaderFontSize: {
      label: {
        en: 'Time Slot Header Font Size',
        pt: 'Tamanho da Fonte do Cabeçalho de Horários',
      },
      type: 'Length',
      section: 'typography',
      defaultValue: '14px',
      bindable: true,
      hidden: (content) => !content?.showTimeSlots,
    },
    timeslotHeaderFontWeight: {
      label: {
        en: 'Time Slot Header Font Weight',
        pt: 'Peso da Fonte do Cabeçalho de Horários',
      },
      type: 'TextSelect',
      section: 'typography',
      options: {
        options: [
          { value: '300', label: 'Light (300)' },
          { value: '400', label: 'Regular (400)' },
          { value: '500', label: 'Medium (500)' },
          { value: '600', label: 'Semibold (600)' },
          { value: '700', label: 'Bold (700)' },
          { value: '800', label: 'Extra Bold (800)' },
        ],
      },
      defaultValue: '500',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Valid values: 300 | 400 | 500 | 600 | 700 | 800',
      },
      /* wwEditor:end */
      hidden: (content) => !content?.showTimeSlots,
    },
    timeslotFontSize: {
      label: {
        en: 'Time Slot Font Size',
        pt: 'Tamanho da Fonte dos Horários',
      },
      type: 'Length',
      section: 'typography',
      defaultValue: '13px',
      bindable: true,
      hidden: (content) => !content?.showTimeSlots,
    },
    timeslotFontWeight: {
      label: {
        en: 'Time Slot Font Weight',
        pt: 'Peso da Fonte dos Horários',
      },
      type: 'TextSelect',
      section: 'typography',
      options: {
        options: [
          { value: '300', label: 'Light (300)' },
          { value: '400', label: 'Regular (400)' },
          { value: '500', label: 'Medium (500)' },
          { value: '600', label: 'Semibold (600)' },
          { value: '700', label: 'Bold (700)' },
          { value: '800', label: 'Extra Bold (800)' },
        ],
      },
      defaultValue: '400',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Valid values: 300 | 400 | 500 | 600 | 700 | 800',
      },
      /* wwEditor:end */
      hidden: (content) => !content?.showTimeSlots,
    },
  },
};
