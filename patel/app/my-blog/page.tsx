"use client";

import { useState } from "react";

const buttonClass =
  "flex h-14 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-xl font-medium text-slate-800 transition hover:bg-slate-100";

const operatorClass =
  "flex h-14 items-center justify-center rounded-xl bg-slate-800 text-xl font-semibold text-white transition hover:bg-slate-700";

export default function MyBlogPage() {
  const [display, setDisplay] = useState("0");
  const [firstValue, setFirstValue] = useState<string | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecondValue, setWaitingForSecondValue] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForSecondValue) {
      setDisplay(digit);
      setWaitingForSecondValue(false);
      return;
    }

    setDisplay((current) => (current === "0" ? digit : current + digit));
  };

  const inputDecimal = () => {
    if (waitingForSecondValue) {
      setDisplay("0.");
      setWaitingForSecondValue(false);
      return;
    }

    if (!display.includes(".")) {
      setDisplay((current) => (current === "0" ? "0." : current + "."));
    }
  };

  const clearDisplay = () => {
    setDisplay("0");
    setFirstValue(null);
    setOperator(null);
    setWaitingForSecondValue(false);
  };

  const calculate = (first: number, second: number, currentOperator: string) => {
    switch (currentOperator) {
      case "+":
        return first + second;
      case "-":
        return first - second;
      case "*":
        return first * second;
      case "/":
        return second === 0 ? "Error" : first / second;
      default:
        return second;
    }
  };

  const handleOperator = (nextOperator: string) => {
    const inputValue = Number(display);

    if (firstValue === null) {
      setFirstValue(display);
      setOperator(nextOperator);
      setWaitingForSecondValue(true);
      return;
    }

    const result = calculate(Number(firstValue), inputValue, operator!);
    setDisplay(String(result));
    setFirstValue(String(result));
    setOperator(nextOperator);
    setWaitingForSecondValue(true);
  };

  const handleEquals = () => {
    if (firstValue === null || operator === null) {
      return;
    }

    const result = calculate(Number(firstValue), Number(display), operator);
    setDisplay(String(result));
    setFirstValue(null);
    setOperator(null);
    setWaitingForSecondValue(false);
  };

  const toggleSign = () => {
    setDisplay((current) => (current === "0" ? "0" : String(Number(current) * -1)));
  };

  const handlePercent = () => {
    setDisplay(String(Number(display) / 100));
  };

  const calcButtons = [
    { label: "C", action: clearDisplay, className: `${buttonClass} border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100` },
    { label: "±", action: toggleSign, className: buttonClass },
    { label: "%", action: handlePercent, className: buttonClass },
    { label: "÷", action: () => handleOperator("/"), className: operatorClass },
    { label: "7", action: () => inputDigit("7"), className: buttonClass },
    { label: "8", action: () => inputDigit("8"), className: buttonClass },
    { label: "9", action: () => inputDigit("9"), className: buttonClass },
    { label: "×", action: () => handleOperator("*"), className: operatorClass },
    { label: "4", action: () => inputDigit("4"), className: buttonClass },
    { label: "5", action: () => inputDigit("5"), className: buttonClass },
    { label: "6", action: () => inputDigit("6"), className: buttonClass },
    { label: "−", action: () => handleOperator("-"), className: operatorClass },
    { label: "1", action: () => inputDigit("1"), className: buttonClass },
    { label: "2", action: () => inputDigit("2"), className: buttonClass },
    { label: "3", action: () => inputDigit("3"), className: buttonClass },
    { label: "+", action: () => handleOperator("+"), className: operatorClass },
    { label: "0", action: () => inputDigit("0"), className: "col-span-2 flex h-14 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-xl font-medium text-slate-800 transition hover:bg-slate-100" },
    { label: ".", action: inputDecimal, className: buttonClass },
    { label: "=", action: handleEquals, className: "flex h-14 items-center justify-center rounded-xl bg-emerald-600 text-xl font-semibold text-white transition hover:bg-emerald-700" },
  ];

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <section className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200">
        <h1 className="mb-4 text-center text-xl font-semibold text-slate-800">
          Calculator
        </h1>

        <div className="mb-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-right">
          <p className="text-4xl font-semibold tracking-tight text-slate-900">
            {display}
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {calcButtons.map((button) => (
            <button
              key={button.label}
              onClick={button.action}
              className={button.className}
            >
              {button.label}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
