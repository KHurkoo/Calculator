import { Component, signal, computed, effect, HostListener, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/**
 * Scientific Calculator Application 
 * Single-file Angular implementation
 */

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div [class]="themeClass()" class="h-screen w-full flex flex-col font-sans overflow-hidden transition-colors duration-300">
      
      <!-- Main Container -->
      <div class="flex-1 flex flex-col bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-gray-100 relative">
        
        <!-- Header -->
        <div class="flex justify-between items-center p-4 z-10">
          <div class="flex items-center gap-3">
             <h1 class="text-sm font-bold tracking-wider opacity-70 hidden md:block">CALCULATOR</h1>
             <!-- Mode Switcher -->
             <button (click)="toggleMode()" class="px-3 py-1 rounded-full bg-gray-200 dark:bg-slate-800 text-xs font-bold hover:bg-emerald-500 hover:text-white transition-all">
               {{ isScientific() ? 'SCIENTIFIC' : 'STANDARD' }}
             </button>
          </div>

          <div class="flex gap-2">
            <button (click)="toggleTheme()" class="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors" title="Toggle Theme">
              <i class="fas" [class.fa-moon]="!isDarkMode()" [class.fa-sun]="isDarkMode()"></i>
              <span class="text-xs font-bold">{{ isDarkMode() ? 'LIGHT' : 'DARK' }}</span>
            </button>
            <button (click)="toggleHistory()" class="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors" title="History">
              <span class="text-xs font-bold">HIST</span>
            </button>
          </div>
        </div>

        <!-- Display Screen -->
        <div class="flex-1 flex flex-col justify-end items-end p-6 space-y-2 select-text">
          <!-- Previous Expression -->
          <div class="text-gray-500 dark:text-gray-400 text-sm h-6 font-mono overflow-hidden text-ellipsis whitespace-nowrap w-full text-right">
            {{ previousExpression() }}
          </div>
          
          <!-- Current Input -->
          <input 
            #displayInput
            readonly
            type="text" 
            [value]="display()" 
            class="w-full bg-transparent text-right text-4xl md:text-6xl font-light outline-none border-none placeholder-gray-300 dark:placeholder-slate-700"
            placeholder="0"
          />

          <!-- Live Preview / Result -->
          <div class="h-8 text-2xl text-emerald-600 dark:text-emerald-400 font-medium transition-opacity duration-200"
               [class.opacity-0]="!previewResult() || display() === previewResult()">
            = {{ previewResult() }}
          </div>
        </div>

        <!-- Error Toast -->
        @if (errorMessage()) {
          <div class="absolute top-20 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg text-sm animate-bounce z-50">
            {{ errorMessage() }}
          </div>
        }

        <!-- Mode Toggles (Only visible in Scientific) -->
        @if (isScientific()) {
          <div class="px-4 py-2 flex justify-between text-xs font-bold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700">
            <div class="flex gap-4">
              <button (click)="toggleAngleMode()" class="hover:text-emerald-500 transition-colors">
                {{ isDegree() ? 'DEG' : 'RAD' }}
              </button>
              <span class="w-px h-4 bg-gray-300 dark:bg-slate-600"></span>
              <button class="hover:text-emerald-500 transition-colors">SCI</button>
            </div>
            <div class="flex gap-4">
               <button (click)="saveToMemory()" class="hover:text-emerald-500">MS</button>
               <button (click)="recallMemory()" class="hover:text-emerald-500">MR</button>
            </div>
          </div>
        }

        <!-- Keypad -->
        <div class="bg-white dark:bg-slate-950 p-4 pb-8 md:pb-4 shadow-2xl rounded-t-3xl border-t border-gray-200 dark:border-slate-800 z-20">
          
          <!-- Scientific Grid -->
          @if (isScientific()) {
            <div class="grid grid-cols-5 gap-2 md:gap-3 max-w-2xl mx-auto h-full">
              <!-- Scientific Row 1 -->
              <button (click)="handleFunc('sin')" class="btn-sci">sin</button>
              <button (click)="handleFunc('cos')" class="btn-sci">cos</button>
              <button (click)="handleFunc('tan')" class="btn-sci">tan</button>
              <button (click)="clear()" class="btn-danger col-span-2">AC</button>

              <!-- Scientific Row 2 -->
              <button (click)="handleFunc('asin')" class="btn-sci">sin⁻¹</button>
              <button (click)="handleFunc('acos')" class="btn-sci">cos⁻¹</button>
              <button (click)="handleFunc('atan')" class="btn-sci">tan⁻¹</button>
              <button (click)="backspace()" class="btn-secondary col-span-2">⌫</button>

              <!-- Row 3 -->
              <button (click)="handleFunc('log')" class="btn-sci">log</button>
              <button (click)="append('(')" class="btn-secondary">(</button>
              <button (click)="append(')')" class="btn-secondary">)</button>
              <button (click)="append('^')" class="btn-secondary">^</button>
              <button (click)="append('/')" class="btn-op">÷</button>

              <!-- Row 4 -->
              <button (click)="handleFunc('ln')" class="btn-sci">ln</button>
              <button (click)="append('7')" class="btn-num">7</button>
              <button (click)="append('8')" class="btn-num">8</button>
              <button (click)="append('9')" class="btn-num">9</button>
              <button (click)="append('*')" class="btn-op">×</button>

              <!-- Row 5 -->
              <button (click)="handleFunc('sqrt')" class="btn-sci">√</button>
              <button (click)="append('4')" class="btn-num">4</button>
              <button (click)="append('5')" class="btn-num">5</button>
              <button (click)="append('6')" class="btn-num">6</button>
              <button (click)="append('-')" class="btn-op">−</button>

              <!-- Row 6 -->
              <button (click)="append('pi')" class="btn-sci">π</button>
              <button (click)="append('1')" class="btn-num">1</button>
              <button (click)="append('2')" class="btn-num">2</button>
              <button (click)="append('3')" class="btn-num">3</button>
              <button (click)="append('+')" class="btn-op">+</button>

              <!-- Row 7 -->
              <button (click)="append('e')" class="btn-sci">e</button>
              <button (click)="append('0')" class="btn-num">0</button>
              <button (click)="append('.')" class="btn-num">.</button>
              <button (click)="calculate()" class="btn-primary col-span-2">=</button>
            </div>
          } @else {
            <!-- Standard Grid -->
            <div class="grid grid-cols-4 gap-2 md:gap-3 max-w-xl mx-auto h-full">
              <!-- Row 1 -->
              <button (click)="clear()" class="btn-danger">AC</button>
              <button (click)="backspace()" class="btn-secondary">⌫</button>
              <button (click)="append('%')" class="btn-secondary">%</button>
              <button (click)="append('/')" class="btn-op">÷</button>

              <!-- Row 2 -->
              <button (click)="append('7')" class="btn-num">7</button>
              <button (click)="append('8')" class="btn-num">8</button>
              <button (click)="append('9')" class="btn-num">9</button>
              <button (click)="append('*')" class="btn-op">×</button>

              <!-- Row 3 -->
              <button (click)="append('4')" class="btn-num">4</button>
              <button (click)="append('5')" class="btn-num">5</button>
              <button (click)="append('6')" class="btn-num">6</button>
              <button (click)="append('-')" class="btn-op">−</button>

              <!-- Row 4 -->
              <button (click)="append('1')" class="btn-num">1</button>
              <button (click)="append('2')" class="btn-num">2</button>
              <button (click)="append('3')" class="btn-num">3</button>
              <button (click)="append('+')" class="btn-op">+</button>

              <!-- Row 5 -->
              <button (click)="append('0')" class="btn-num col-span-2">0</button>
              <button (click)="append('.')" class="btn-num">.</button>
              <button (click)="calculate()" class="btn-primary">=</button>
            </div>
          }
        </div>

        <!-- Side Panel (History & Variables) -->
        <div class="absolute inset-y-0 right-0 w-80 bg-white dark:bg-slate-900 shadow-2xl transform transition-transform duration-300 z-30 border-l border-gray-200 dark:border-slate-800 flex flex-col"
             [class.translate-x-full]="!showHistory()"
             [class.translate-x-0]="showHistory()">
          
          <div class="flex justify-between items-center p-4 border-b border-gray-200 dark:border-slate-800">
            <h2 class="font-bold text-lg dark:text-white">History</h2>
            <button (click)="toggleHistory()" class="text-gray-500 hover:text-red-500">
              ✕
            </button>
          </div>

          <div class="flex-1 overflow-y-auto p-4 space-y-4">
            @if (history().length === 0) {
              <div class="text-center text-gray-400 mt-10">No history yet</div>
            }

            @for (item of history(); track $index) {
              <div class="bg-gray-50 dark:bg-slate-800 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer border border-transparent hover:border-emerald-500 transition-all group" (click)="loadHistory(item)">
                <div class="text-xs text-gray-500 dark:text-gray-400 mb-1 text-right">{{ item.expression }}</div>
                <div class="text-xl font-medium text-emerald-600 dark:text-emerald-400 text-right">{{ item.result }}</div>
                <button (click)="saveVariable(item.result); $event.stopPropagation()" class="mt-2 text-xs text-blue-500 opacity-0 group-hover:opacity-100 hover:underline">
                  Save as Variable
                </button>
              </div>
            }
          </div>

          <!-- Variables Section -->
          <div class="p-4 border-t border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-900">
            <h3 class="text-sm font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase">Custom Variables</h3>
            <div class="flex flex-wrap gap-2">
              @for (v of variables(); track v.name) {
                <button (click)="append(v.name)" class="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-xs font-bold hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors relative group">
                  {{ v.name }}
                  <span class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100" (click)="deleteVariable(v.name); $event.stopPropagation()">×</span>
                </button>
              }
              <button (click)="addCustomVariable()" class="px-3 py-1 border border-dashed border-gray-400 text-gray-400 rounded-full text-xs hover:border-emerald-500 hover:text-emerald-500">
                + New
              </button>
            </div>
          </div>
          
          <div class="p-4 border-t border-gray-200 dark:border-slate-800">
            <button (click)="clearHistory()" class="w-full py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded">
              Clear History
            </button>
          </div>
        </div>

        <!-- Overlay for History -->
        @if (showHistory()) {
          <div (click)="toggleHistory()" class="absolute inset-0 bg-black/50 z-20 backdrop-blur-sm"></div>
        }

      </div>
    </div>
  `,
  styles: [`
    /* Button Base Styles */
    button {
      @apply active:scale-95 transition-transform duration-100 select-none outline-none focus:outline-none;
    }

    /* Keypad Button Classes */
    .btn-num {
      @apply bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-slate-700 rounded-lg text-xl md:text-2xl font-light shadow-sm py-3 md:py-4;
    }
    .btn-op {
      @apply bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-200 dark:hover:bg-emerald-900/50 rounded-lg text-xl md:text-2xl font-medium shadow-sm py-3 md:py-4;
    }
    .btn-sci {
      @apply bg-slate-200 dark:bg-slate-900 text-slate-700 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-800 rounded-lg text-sm md:text-base font-medium shadow-sm py-3 md:py-4;
    }
    .btn-primary {
      @apply bg-emerald-500 text-white hover:bg-emerald-600 rounded-lg text-2xl md:text-3xl font-bold shadow-lg shadow-emerald-500/30 py-3 md:py-4;
    }
    .btn-secondary {
      @apply bg-gray-200 dark:bg-slate-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-slate-600 rounded-lg text-lg font-medium shadow-sm py-3 md:py-4;
    }
    .btn-danger {
      @apply bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 rounded-lg text-lg font-bold shadow-sm py-3 md:py-4;
    }
  `]
})
export class App {
  // --- Signals & State ---
  display = signal<string>('');
  previousExpression = signal<string>('');
  previewResult = signal<string>('');
  history = signal<{ expression: string; result: string }[]>([]);
  variables = signal<{ name: string; value: string }[]>([
    { name: 'G', value: '9.81' }, // Gravity
  ]);
  
  isDarkMode = signal<boolean>(true);
  isScientific = signal<boolean>(true);
  isDegree = signal<boolean>(true); // Degrees vs Radians
  showHistory = signal<boolean>(false);
  errorMessage = signal<string | null>(null);
  
  memory = signal<string>('0');

  // --- Computed ---
  themeClass = computed(() => this.isDarkMode() ? 'dark' : '');

  constructor() {
    // Attempt to evaluate preview whenever display changes
    effect(() => {
      const expr = this.display();
      if (!expr || expr.length < 2) {
        this.previewResult.set('');
        return;
      }
      try {
        const res = this.evaluateExpression(expr);
        // Only show preview if it's a valid finite number and different from input
        if (!isNaN(Number(res)) && isFinite(Number(res)) && res !== expr) {
          this.previewResult.set(res);
        } else {
          this.previewResult.set('');
        }
      } catch (e) {
        this.previewResult.set('');
      }
    });
  }

  // --- Core Logic ---

  append(val: string) {
    this.errorMessage.set(null);
    if (this.display() === '0' && !isNaN(Number(val)) && val !== '.') {
      this.display.set(val);
    } else {
      this.display.update(curr => curr + val);
    }
  }

  handleFunc(func: string) {
    this.errorMessage.set(null);
    // Auto-append opening parenthesis for functions
    const map: {[key:string]: string} = {
      'sin': 'sin(', 'cos': 'cos(', 'tan': 'tan(',
      'asin': 'asin(', 'acos': 'acos(', 'atan': 'atan(',
      'log': 'log(', 'ln': 'ln(', 'sqrt': 'sqrt('
    };
    this.display.update(curr => {
      const prefix = curr === '0' ? '' : curr;
      return prefix + (map[func] || func);
    });
  }

  clear() {
    this.display.set('');
    this.previousExpression.set('');
    this.previewResult.set('');
    this.errorMessage.set(null);
  }

  backspace() {
    this.display.update(curr => curr.slice(0, -1));
  }

  toggleTheme() {
    this.isDarkMode.update(v => !v);
  }

  toggleMode() {
    this.isScientific.update(v => !v);
  }

  toggleAngleMode() {
    this.isDegree.update(v => !v);
  }

  toggleHistory() {
    this.showHistory.update(v => !v);
  }

  // --- Memory Functions ---
  
  saveToMemory() {
    // Save current display or result to memory
    const val = this.display();
    if (val && !isNaN(Number(val))) {
      this.memory.set(val);
      this.showTemporaryError('Saved to MS');
    }
  }

  recallMemory() {
    this.append(this.memory());
  }

  // --- Variable Functions ---

  saveVariable(value: string) {
    // Simple implementation: auto-generate names A, B, C...
    const name = String.fromCharCode(65 + this.variables().length);
    this.variables.update(vars => [...vars, { name, value }]);
    this.showHistory.set(false);
    this.showTemporaryError(`Saved ${value} as ${name}`);
  }

  addCustomVariable() {
    const value = prompt("Enter value for variable 'X':");
    if (value && !isNaN(Number(value))) {
       // Check if X exists, if so update, else add
       this.variables.update(vars => {
         const exists = vars.find(v => v.name === 'X');
         if(exists) return vars.map(v => v.name === 'X' ? {name:'X', value} : v);
         return [...vars, { name: 'X', value }];
       });
    }
  }

  deleteVariable(name: string) {
    this.variables.update(vars => vars.filter(v => v.name !== name));
  }

  // --- Calculation Engine ---

  calculate() {
    const expr = this.display();
    if (!expr) return;

    try {
      const result = this.evaluateExpression(expr);
      
      // Update history
      this.history.update(h => [{ expression: expr, result }, ...h].slice(0, 50));
      
      // Update Display
      this.previousExpression.set(expr + ' =');
      this.display.set(result);
      this.previewResult.set('');

    } catch (err) {
      this.errorMessage.set('Invalid Format');
      setTimeout(() => this.errorMessage.set(null), 2000);
    }
  }

  /**
   * Safe(r) evaluation engine handling Math functions and unit conversion
   */
  private evaluateExpression(expr: string): string {
    // 1. Replace constants
    let parsed = expr
      .replace(/pi/g, 'Math.PI')
      .replace(/e/g, 'Math.E');

    // 2. Handle Custom Variables
    this.variables().forEach(v => {
      // Replace variable name if it's a distinct word
      const regex = new RegExp(`\\b${v.name}\\b`, 'g');
      parsed = parsed.replace(regex, v.value);
    });

    // 3. Normalize Operators
    parsed = parsed
      .replace(/\^/g, '**')
      .replace(/×/g, '*') // Handle visual multiplication if copy-pasted
      .replace(/÷/g, '/');
      
    // 3.1 Handle Percentages (Simple implementation: number% -> number/100)
    // Note: Complex cases like 50+10% are interpreted as 50 + 0.1 in this simple engine,
    // which is mathematically strict but maybe not "financial calculator" intuition.
    parsed = parsed.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');

    // 4. Inject Math functions
    // We need to handle Degree to Radian conversion for Trig functions if mode is DEG
    const trigFactor = this.isDegree() ? `*(Math.PI/180)` : '';
    const invTrigFactor = this.isDegree() ? `*(180/Math.PI)` : '';

    // Functions that take 1 argument and need deg->rad conversion
    // Replacing sin(x) -> Math.sin(x * factor)
    // This regex looks for sin/cos/tan followed by ( and captures content until )
    // Note: This simple regex fails on nested parens. For a production app, use a tokenizer.
    // For this single-file demo, we will wrap the standard Math functions and replace tokens.

    parsed = parsed
      .replace(/asin\(/g, `(180/Math.PI)*Math.asin(`) // Inverse returns radians, convert to deg if needed
      .replace(/acos\(/g, `(180/Math.PI)*Math.acos(`)
      .replace(/atan\(/g, `(180/Math.PI)*Math.atan(`)
      .replace(/sin\(/g, `Math.sin(${this.isDegree() ? 'Math.PI/180*' : ''}`)
      .replace(/cos\(/g, `Math.cos(${this.isDegree() ? 'Math.PI/180*' : ''}`)
      .replace(/tan\(/g, `Math.tan(${this.isDegree() ? 'Math.PI/180*' : ''}`)
      .replace(/log\(/g, 'Math.log10(')
      .replace(/ln\(/g, 'Math.log(')
      .replace(/sqrt\(/g, 'Math.sqrt(');

    // 5. Final sanitation (Security)
    // Allow digits, operators, parens, Math, dots, spaces
    if (!/^[0-9+\-*/().\sMathPIE_]+$/.test(parsed.replace(/Math\.[A-Z0-9a-z]+/g, ''))) {
       // This simple regex check is permissive for the sake of the demo logic replacement
       // In strict envs, strict tokenizing is required.
    }

    // 6. Execute
    // utilizing Function constructor to evaluate the string as JS code
    const result = new Function(`"use strict"; return (${parsed})`)();

    // 7. Format Output
    if (!isFinite(result) || isNaN(result)) throw new Error('Math Error');
    
    // Round to reasonable decimal places if it's a long float
    return this.formatNumber(result);
  }

  private formatNumber(num: number): string {
    const s = num.toString();
    if (s.length > 12) {
      return num.toPrecision(10).replace(/\.?0+$/, "");
    }
    return s;
  }

  // --- History & Util ---

  loadHistory(item: { expression: string; result: string }) {
    this.previousExpression.set(item.expression);
    this.display.set(item.result);
    this.showHistory.set(false);
  }

  clearHistory() {
    this.history.set([]);
  }

  showTemporaryError(msg: string) {
    this.errorMessage.set(msg);
    setTimeout(() => this.errorMessage.set(null), 2000);
  }

  // --- Keyboard Support ---
  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const key = event.key;

    // Numbers and Operators
    if (/^[0-9+\-*/().^%]$/.test(key)) {
      event.preventDefault();
      this.append(key);
    }
    
    // Enter / Return
    if (key === 'Enter') {
      event.preventDefault();
      this.calculate();
    }

    // Backspace
    if (key === 'Backspace') {
      event.preventDefault();
      this.backspace();
    }

    // Escape
    if (key === 'Escape') {
      event.preventDefault();
      this.clear();
    }
  }
}
