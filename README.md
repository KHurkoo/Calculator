# Calculator

# Advanced Scientific Calculator

A modern, feature-rich scientific calculator built with Angular and TypeScript. This application provides both standard and scientific calculation modes with persistent history, custom variables, memory functions, and a responsive dark/light theme.



## Features

### Core Functionality
- **Standard Mode**: Basic arithmetic operations (+, −, ×, ÷, %)
- **Scientific Mode**: Advanced functions (trigonometry, logarithms, square root)
- **Live Preview**: Real-time calculation preview as you type
- **Memory Functions**: MS (Memory Save), MR (Memory Recall)
- **Custom Variables**: Create and save custom variables (A, B, C, X, etc.)
- **Persistent History**: All calculations automatically saved with timestamps
- **Error Handling**: Graceful error messages for invalid expressions

### User Interface
- **Dark/Light Theme Toggle**: Seamless theme switching with persistent preference
- **Responsive Design**: Mobile, tablet, and desktop optimized layouts
- **History Panel**: Slide-out panel showing calculation history and custom variables
- **Mode Switching**: Toggle between standard and scientific modes
- **Angle Mode**: Switch between degrees and radians for trigonometric functions
- **Keyboard Support**: Full keyboard integration for efficient input

### Mathematical Capabilities
- Trigonometric functions: sin, cos, tan, sin⁻¹, cos⁻¹, tan⁻¹
- Logarithmic functions: log (base 10), ln (natural log)
- Power operations: x², x³, x^n
- Square root and factorial
- Constants: π (pi), e (Euler's number)
- Percentage calculations
- Degree/Radian mode toggle

## Project Structure

```
src/
├── services/
│   ├── calculator.service.ts        # Core state management
│   ├── calculator.types.ts          # Type definitions and enums
│   ├── expression-evaluator.service.ts  # Expression parsing and evaluation
│   ├── history.service.ts           # Calculation history management
│   ├── variables.service.ts         # Custom variables management
│   └── keyboard-handler.service.ts  # Keyboard event handling
├── components/
│   ├── app.component.ts             # Main application component
│   ├── display.component.ts         # Calculator display panel
│   ├── keypad.component.ts          # Buttons and input controls
│   └── history-panel.component.ts   # History and variables panel
├── app.config.ts                    # Angular application configuration
└── main.ts                          # Application entry point
```

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
- Angular CLI (v17 or higher)


```

## Usage

### Basic Calculations
1. Click number buttons or use keyboard to enter values
2. Select an operation (+, −, ×, ÷)
3. Enter the second operand
4. Click `=` or press Enter to calculate
5. Result appears in the display

### Using Scientific Functions
1. Toggle "SCIENTIFIC" mode to access advanced functions
2. Available functions:
   - `sin`, `cos`, `tan`: Trigonometric functions
   - `sin⁻¹`, `cos⁻¹`, `tan⁻¹`: Inverse trigonometric functions
   - `log`: Base-10 logarithm
   - `ln`: Natural logarithm
   - `√`: Square root
   - `π`: Pi constant
   - `e`: Euler's number

### Memory Operations
- **MS (Memory Save)**: Saves the current display value to memory
- **MR (Memory Recall)**: Appends the memory value to the current expression

### Custom Variables
1. Click "HIST" to open the history panel
2. Scroll to "Custom Variables" section
3. Click "+ New" to create a variable named 'X'
4. Enter a numeric value when prompted
5. Use variables in calculations (e.g., `X + 5`)

### History Management
- All calculations are automatically saved
- Click any history item to load its result
- Click "Save as Variable" to create a variable from a result
- Click "Clear History" to remove all history entries

### Theme Management
- Click the moon/sun icon in the top-right to toggle dark/light mode
- Your theme preference is saved automatically

## Services

### CalculatorService
Core state management using Angular signals for reactive state updates.

**Key Methods:**
```typescript
append(val: string): void
clear(): void
backspace(): void
toggleTheme(): void
toggleMode(): void
toggleAngleMode(): void
toggleHistory(): void
saveToMemory(): void
recallMemory(): void
showTemporaryMessage(msg: string): void
```

**Readonly Signals:**
- `display$`: Current display value
- `previousExpression$`: Previous calculation
- `previewResult$`: Live preview result
- `isDarkMode$`: Theme state
- `isScientific$`: Calculation mode
- `isDegree$`: Angle mode
- `showHistory$`: History panel visibility
- `errorMessage$`: Error notifications
- `memory$`: Stored memory value

### ExpressionEvaluatorService
Handles mathematical expression parsing and evaluation with security considerations.

**Key Methods:**
```typescript
evaluate(expr: string, isDegree: boolean, variables: Variable[]): string
```

**Features:**
- Safe expression evaluation using Function constructor
- Automatic constant substitution (π, e)
- Variable interpolation
- Degree/radian conversion for trigonometric functions
- Percentage calculations
- Proper number formatting

### HistoryService
Manages calculation history with persistent storage.

**Key Methods:**
```typescript
addItem(expression: string, result: string, category?: string): void
removeItem(index: number): void
clear(): void
```

**Persistence:**
- Automatically saves to `localStorage` as `calculator_history`
- Maintains up to 100 recent calculations
- Includes timestamps for each calculation

### VariablesService
Manages custom variables with persistent storage.

**Key Methods:**
```typescript
addVariable(name: string, value: string, description?: string): void
deleteVariable(name: string): void
getVariable(name: string): Variable | undefined
```

**Features:**
- Pre-configured constants (G = 9.81 for gravity)
- User-defined variables with descriptions
- Automatic persistence to `localStorage`
- Case-sensitive variable names

### KeyboardHandlerService
Encapsulates keyboard event handling.

**Key Methods:**
```typescript
handleKeydown(event: KeyboardEvent): void
```

## File Documentation

### calculator.types.ts
Defines TypeScript interfaces and enums for type safety across the application.

**Exported Types:**
- `HistoryItem`: Calculation with expression, result, and metadata
- `Variable`: Named constant with value and description
- `CalculatorState`: Application state snapshot
- `AngleMode`: Enum for DEG/RAD modes
- `TrigFunction`: Enum for trigonometric functions

### calculator.service.ts
Central state management hub using Angular signals for reactive updates.

### expression-evaluator.service.ts
Pure business logic for expression parsing and mathematical evaluation, independent of UI.

### history.service.ts
Specialized service for history management with automatic localStorage synchronization.

### variables.service.ts
Specialized service for custom variable management with persistence.

### keyboard-handler.service.ts
Centralized keyboard event handling with support for number input, operators, and control keys.

## API Reference

### CalculatorService

#### `append(val: string): void`
Appends a value to the current display. If display is '0', replaces it instead.
```typescript
this.calcService.append('5'); // Appends 5 to display
```

#### `clear(): void`
Clears display, previous expression, and preview result.
```typescript
this.calcService.clear();
```

#### `backspace(): void`
Removes the last character from the display.
```typescript
this.calcService.backspace();
```

#### `toggleTheme(): void`
Toggles between dark and light mode.
```typescript
this.calcService.toggleTheme();
```

#### `toggleMode(): void`
Toggles between standard and scientific modes.
```typescript
this.calcService.toggleMode();
```

#### `toggleAngleMode(): void`
Toggles between degrees and radians.
```typescript
this.calcService.toggleAngleMode();
```

### ExpressionEvaluatorService

#### `evaluate(expr: string, isDegree: boolean, variables: Variable[]): string`
Evaluates a mathematical expression and returns the result as a string.

**Parameters:**
- `expr`: Mathematical expression (e.g., "2+2*3")
- `isDegree`: Boolean for angle mode
- `variables`: Array of custom variables

**Returns:** Formatted result string

**Example:**
```typescript
const result = this.evaluator.evaluate('sin(90)', true, []);
// Returns: "1" (in degree mode)
```

### HistoryService

#### `addItem(expression: string, result: string, category?: string): void`
Adds a calculation to history.

```typescript
this.historyService.addItem('2+2', '4', 'standard');
```

#### `clear(): void`
Clears all history and syncs to storage.
```typescript
this.historyService.clear();
```

### VariablesService

#### `addVariable(name: string, value: string, description?: string): void`
Creates or updates a custom variable.

```typescript
this.variablesService.addVariable('X', '100', 'My custom value');
```

#### `deleteVariable(name: string): void`
Deletes a custom variable.

```typescript
this.variablesService.deleteVariable('X');
```

#### `getVariable(name: string): Variable | undefined`
Retrieves a variable by name.

```typescript
const myVar = this.variablesService.getVariable('G');
```

## Configuration

### LocalStorage Keys
The application uses the following localStorage keys:
- `calculator_history`: Stores calculation history (JSON array)
- `calculator_variables`: Stores custom variables (JSON array)

### Theme Preference
Theme preference is stored in Angular signal state and persists during the session.

### History Limit
Maximum of 100 calculations stored in history. Older entries are automatically removed.

### Variable Names
- Reserved names: None (user can create any variable)
- Pre-configured: G (gravity = 9.81)
- Maximum length: No limit (recommended: 1-10 characters)

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0-9` | Input numbers |
| `+`, `−`, `*`, `/` | Arithmetic operations |
| `.` | Decimal point |
| `^` | Power operation |
| `%` | Percentage |
| `(`, `)` | Parentheses |
| `Enter` | Calculate result |
| `Backspace` | Delete last character |
| `Escape` | Clear all (AC) |











### Issues
Please report bugs and request features via GitHub Issues.

## Changelog

### v2.0.0 (Current)
- Refactored into multi-file service-based architecture
- Added persistent history with timestamps
- Improved variable management system
- Enhanced error handling
- Added keyboard support
- Implemented degree/radian toggle

### v1.0.0
- Initial single-file implementation
- Basic and scientific calculator modes
- Dark/light theme support

## Performance Optimization

- Angular signals for efficient change detection
- Lazy-loaded history and variables panels
- Debounced preview calculation
- LocalStorage caching for persistence
- Minimal re-renders using reactive signals

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Known Limitations

- Nested parentheses in complex expressions may have limitations
- Very large numbers use scientific notation
- Maximum history size: 100 items
- Expression length should be reasonable (under 1000 characters)

## Security Considerations

- All expressions evaluated with "use strict" mode
- No arbitrary code execution beyond mathematical operations
- Input sanitization for variable names


## License

This project is licensed under the MIT License - see the LICENSE file for details.



## Roadmap

- [ ] Expression history with detailed analysis
- [ ] Calculation presets for common operations
- [ ] Export calculations as PDF/CSV
- [ ] Graphing functionality for functions
- [ ] Offline mode with service workers
- [ ] Mobile app version
- [ ] Calculation sharing feature
- [ ] Unit conversion tools
- [ ] Matrix operations
- [ ] Statistics functions

## Credits

Kishnav Hurkoo

Developed with Angular, TypeScript, and Tailwind CSS.

---

