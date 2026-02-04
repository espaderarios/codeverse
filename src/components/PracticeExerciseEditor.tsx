"use client";

import { useMemo, useState } from "react";
import type { PracticeExercise } from "@/data/languages";

interface PracticeExerciseEditorProps {
  exercise: PracticeExercise;
  languageId: string;
}

type CheckState =
  | { status: "idle"; message: string }
  | { status: "running"; message: string }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

function normalizeOutput(lines: string[]) {
  return lines.map((line) => line.trim()).join("\n");
}

function isHtmlSnippet(code: string) {
  const trimmed = code.trim();
  return trimmed.startsWith("<") || trimmed.startsWith("<!DOCTYPE");
}

function runJavaScript(code: string) {
  const logs: string[] = [];
  const originalLog = console.log;
  const originalAlert = window.alert;
  const originalPrompt = window.prompt;
  const originalConfirm = window.confirm;

  try {
    console.log = (...args: unknown[]) => {
      logs.push(args.map((arg) => String(arg)).join(" "));
    };

    window.alert = (...args: unknown[]) => {
      logs.push(`[alert] ${args.map((arg) => String(arg)).join(" ")}`);
    };

    window.prompt = () => {
      throw new Error("prompt is not supported in this runner");
    };

    window.confirm = () => {
      throw new Error("confirm is not supported in this runner");
    };

    const runner = new Function(code);
    runner();

    return { logs, error: null as string | null };
  } catch (error) {
    return {
      logs,
      error: error instanceof Error ? error.message : String(error),
    };
  } finally {
    console.log = originalLog;
    window.alert = originalAlert;
    window.prompt = originalPrompt;
    window.confirm = originalConfirm;
  }
}

export default function PracticeExerciseEditor({
  exercise,
  languageId,
}: PracticeExerciseEditorProps) {
  const [code, setCode] = useState(exercise.starterCode);
  const [result, setResult] = useState<CheckState>({
    status: "idle",
    message: "Write your solution, then run the check.",
  });
  const [output, setOutput] = useState<string[]>([]);

  const isJavaScript = useMemo(() => languageId === "javascript", [languageId]);

  const handleReset = () => {
    setCode(exercise.starterCode);
    setResult({ status: "idle", message: "Starter code restored." });
    setOutput([]);
  };

  const handleCheck = () => {
    if (!isJavaScript) {
      setResult({
        status: "error",
        message: "Automatic checking is currently available for JavaScript only.",
      });
      return;
    }

    if (isHtmlSnippet(code) || isHtmlSnippet(exercise.solution)) {
      setResult({
        status: "error",
        message:
          "This exercise includes HTML/DOM markup and can't be auto-checked here. Run it in a browser instead.",
      });
      return;
    }

    setResult({ status: "running", message: "Checking your code..." });

    const userRun = runJavaScript(code);
    const solutionRun = runJavaScript(exercise.solution);

    if (userRun.error) {
      setOutput(userRun.logs);
      setResult({ status: "error", message: `Error: ${userRun.error}` });
      return;
    }

    if (solutionRun.error) {
      setOutput(userRun.logs);
      setResult({
        status: "success",
        message: "Your code runs without errors. (Expected output unavailable)",
      });
      return;
    }

    const userOutput = normalizeOutput(userRun.logs);
    const expectedOutput = normalizeOutput(solutionRun.logs);

    setOutput(userRun.logs);

    if (userOutput === expectedOutput) {
      setResult({ status: "success", message: "Correct output. Great job!" });
      return;
    }

    setResult({
      status: "error",
      message: "Output does not match the expected result. Review and try again.",
    });
  };

  return (
    <div className="mt-6 bg-white/70 dark:bg-gray-800/60 rounded-lg p-6 border border-blue-200 dark:border-blue-900">
      <div className="flex flex-col gap-4">
        <label className="text-sm font-medium text-gray-900 dark:text-white">
          Edit your solution
        </label>
        <textarea
          value={code}
          onChange={(event) => setCode(event.target.value)}
          className="min-h-[200px] w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 p-4 text-sm font-mono text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCheck}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Check Code
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Reset
          </button>
          <span
            className={`text-sm font-medium ${
              result.status === "success"
                ? "text-emerald-600 dark:text-emerald-400"
                : result.status === "error"
                ? "text-red-600 dark:text-red-400"
                : "text-gray-600 dark:text-gray-300"
            }`}
          >
            {result.message}
          </span>
        </div>

        {output.length > 0 && (
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
            <p className="text-xs uppercase text-gray-400 mb-2">Console output</p>
            <pre className="text-sm whitespace-pre-wrap">{output.join("\n")}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
