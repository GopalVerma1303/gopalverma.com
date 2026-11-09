"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  ChevronDown,
  ChevronRight,
  Code2,
  Eye,
  EyeOff,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  RenderedNotebookCell,
  RenderedNotebookOutput,
} from "@/lib/ipynb";

interface NotebookRendererProps {
  cells: RenderedNotebookCell[];
  language?: string;
  kernelName?: string;
}

function CopyCodeButton({ code }: { code: string }) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="p-1 rounded hover:bg-muted transition-colors"
      aria-label="Copy cell code"
      title="Copy code"
    >
      {isCopied ? (
        <Check className="h-3.5 w-3.5 text-emerald-500 transition-colors" />
      ) : (
        <Copy className="h-3.5 w-3.5 text-muted-foreground/50 hover:text-muted-foreground transition-colors" />
      )}
    </button>
  );
}

function NotebookOutputView({ output }: { output: RenderedNotebookOutput }) {
  if (output.outputType === "stream") {
    const isStderr = output.streamName === "stderr";
    return (
      <div
        className={cn(
          "my-2 rounded-md border px-4 py-3 font-mono text-xs md:text-sm whitespace-pre-wrap overflow-x-auto leading-relaxed",
          isStderr
            ? "border-amber-500/30 bg-amber-500/5 text-amber-600 dark:text-amber-400"
            : "border-border/60 bg-muted/20 text-muted-foreground",
        )}
      >
        {output.text}
      </div>
    );
  }

  if (output.outputType === "error") {
    return (
      <div className="my-2 rounded-md border border-red-500/30 bg-red-500/5 px-4 py-3 font-mono text-xs md:text-sm overflow-x-auto">
        <div className="font-semibold text-red-600 dark:text-red-400 mb-1">
          {output.ename}: {output.evalue}
        </div>
        {output.traceback && (
          <pre className="text-red-500/80 dark:text-red-300/80 whitespace-pre-wrap !py-0 !bg-transparent border-0">
            {output.traceback}
          </pre>
        )}
      </div>
    );
  }

  const hasRichVisual = Boolean(
    output.imageData || output.svg || output.html || output.json,
  );

  return (
    <div className="my-2 space-y-2">
      {output.executionCount !== null &&
        output.executionCount !== undefined && (
          <div className="font-mono text-[11px] text-muted-foreground/50 select-none">
            Out [{output.executionCount}]:
          </div>
        )}

      {output.imageData && output.imageMime && (
        <div className="rounded-lg border border-border/60 bg-white dark:bg-[#121212] p-4 flex justify-center overflow-x-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:${output.imageMime};base64,${output.imageData}`}
            alt="Notebook output plot"
            className="max-w-full h-auto rounded"
          />
        </div>
      )}

      {output.svg && (
        <div
          className="rounded-lg border border-border/60 bg-white dark:bg-[#121212] p-4 flex justify-center overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: output.svg }}
        />
      )}

      {output.html && (
        <div
          className={cn(
            "my-2 w-full overflow-x-auto rounded-lg border border-border/60 bg-[#FAFBFB] dark:bg-[#121212] p-3",
            "[&_table]:w-full [&_table]:border-collapse [&_table]:text-xs md:[&_table]:text-sm",
            "[&_thead]:border-b [&_thead]:border-border",
            "[&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_th]:text-foreground",
            "[&_td]:px-3 [&_td]:py-1.5 [&_td]:border-t [&_td]:border-border/40 [&_td]:text-muted-foreground",
            "[&_tr:hover]:bg-muted/30 [&_style]:hidden",
          )}
          dangerouslySetInnerHTML={{ __html: output.html }}
        />
      )}

      {output.json && (
        <pre className="rounded-md border border-border/60 bg-muted/20 p-4 font-mono text-xs md:text-sm text-muted-foreground overflow-x-auto">
          {output.json}
        </pre>
      )}

      {!hasRichVisual && output.text && (
        <div className="rounded-md border border-border/60 bg-muted/20 px-4 py-3 font-mono text-xs md:text-sm text-muted-foreground whitespace-pre-wrap overflow-x-auto leading-relaxed">
          {output.text}
        </div>
      )}
    </div>
  );
}

function CodeCellView({
  cell,
  globalShowCode,
}: {
  cell: RenderedNotebookCell;
  globalShowCode: boolean;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const showCode = globalShowCode && !isCollapsed;

  return (
    <div className="my-6 group">
      {/* Code Cell Container */}
      <div className="rounded-lg border border-border overflow-hidden dark:bg-[#121212] bg-[#FAFBFB]">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-3.5 py-1.5 border-b border-border/60 bg-muted/30 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsCollapsed((prev) => !prev)}
              className="flex items-center gap-1.5 font-mono text-muted-foreground/70 hover:text-foreground transition-colors"
              title={showCode ? "Collapse code cell" : "Expand code cell"}
            >
              {showCode ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" />
              )}
              <span>
                In [
                {cell.executionCount !== null &&
                cell.executionCount !== undefined
                  ? cell.executionCount
                  : " "}
                ]:
              </span>
            </button>
            <span className="text-[11px] font-mono text-muted-foreground/40 lowercase">
              {cell.language}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <CopyCodeButton code={cell.rawSource} />
          </div>
        </div>

        {/* Highlighted Code Body */}
        {showCode && (
          <div
            className={cn(
              "notebook-code-body overflow-x-auto text-sm",
              "[&_pre]:!my-0 [&_pre]:!border-0 [&_pre]:!rounded-none [&_pre]:!py-3.5 [&_pre]:!bg-transparent",
              "[&_code]:!text-xs md:[&_code]:!text-sm [&_code]:before:!content-none [&_code]:after:!content-none",
            )}
            dangerouslySetInnerHTML={{ __html: cell.renderedHtml }}
          />
        )}
      </div>

      {/* Outputs */}
      {cell.outputs && cell.outputs.length > 0 && (
        <div className="mt-2 pl-2 md:pl-3 border-l-2 border-border/50 space-y-2">
          {cell.outputs.map((output, idx) => (
            <NotebookOutputView key={idx} output={output} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function NotebookRenderer({
  cells,
  language = "python",
  kernelName = "Python 3",
}: NotebookRendererProps) {
  const [showAllCode, setShowAllCode] = useState(true);

  const codeCellsCount = cells.filter((c) => c.cellType === "code").length;
  const markdownCellsCount = cells.filter(
    (c) => c.cellType === "markdown",
  ).length;

  return (
    <div className="space-y-4">
      {/* Notebook Meta Bar */}
      {/* <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-border/60 text-xs text-muted-foreground/70">
        <div className="flex items-center gap-3 font-mono">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border border-border bg-muted/30 text-foreground/80">
            <Terminal className="h-3 w-3" />
            {kernelName}
          </span>
          <span>
            {markdownCellsCount} markdown &middot; {codeCellsCount} code{" "}
            {codeCellsCount === 1 ? "cell" : "cells"}
          </span>
        </div>

        {codeCellsCount > 0 && (
          <button
            onClick={() => setShowAllCode((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border/70 hover:border-border bg-muted/20 hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors font-mono text-xs"
          >
            {showAllCode ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                <span>Hide code</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                <span>Show code</span>
              </>
            )}
          </button>
        )}
      </div> */}

      {/* Notebook Cells */}
      {cells.map((cell) => {
        if (cell.cellType === "markdown") {
          return (
            <div
              key={cell.id}
              className={cn(
                "notebook-markdown",
                "[&_h1]:mt-12 [&_h1]:scroll-m-20 [&_h1]:text-2xl [&_h1]:font-extrabold [&_h1]:tracking-tight [&_h1:first-child]:mt-0 [&_h1]:text-foreground",
                "[&_h2]:mt-10 [&_h2]:scroll-m-20 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2:first-child]:mt-0 [&_h2]:text-foreground",
                "[&_h3]:mt-8 [&_h3]:scroll-m-20 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:tracking-tight [&_h3:first-child]:mt-0 [&_h3]:text-foreground",
                "[&_h4]:mt-6 [&_h4]:scroll-m-20 [&_h4]:text-base [&_h4]:font-semibold [&_h4]:tracking-tight [&_h4]:text-foreground",
                "[&_p]:leading-7 [&_p]:text-muted-foreground [&_p:not(:first-child)]:mt-5",
                "[&_strong]:font-bold [&_strong]:text-foreground",
                "[&_em]:text-muted-foreground/80",
                "[&_a]:border-b [&_a]:no-underline [&_a]:text-foreground [&_a]:pb-[1px] [&_a]:transition-all [&_a]:duration-500 hover:[&_a]:border-current",
                "[&_ul]:my-5 [&_ul]:ml-6 [&_ul]:list-disc",
                "[&_ol]:my-5 [&_ol]:ml-6 [&_ol]:list-decimal",
                "[&_li]:text-muted-foreground [&_li:not(:first-child)]:mt-2.5",
                "[&_blockquote]:mt-6 [&_blockquote]:border-l-4 [&_blockquote]:pl-6 [&_blockquote_*]:text-muted-foreground/60",
                "[&_hr]:my-8 [&_hr]:h-px [&_hr]:w-[50px] [&_hr]:mx-auto [&_hr]:border-0 [&_hr]:bg-border",
                "[&_table]:my-6 [&_table]:w-full [&_table]:border-collapse",
                "[&_tr]:border-b last:[&_tr]:border-none",
                "[&_th]:px-4 [&_th]:py-2 [&_th]:border-b [&_th]:text-sm [&_th]:text-foreground [&_th]:text-left [&_th]:font-bold",
                "[&_td]:px-4 [&_td]:py-2 [&_td]:text-left [&_td]:text-sm [&_td]:text-muted-foreground",
                "[&_pre]:my-5 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:py-4 [&_pre]:px-0 dark:[&_pre]:bg-[#121212] [&_pre]:bg-[#FAFBFB]",
                "[&_.katex-display]:my-6 [&_.katex-display]:overflow-x-auto [&_.katex-display]:py-1",
              )}
              dangerouslySetInnerHTML={{ __html: cell.renderedHtml }}
            />
          );
        }

        if (cell.cellType === "code") {
          return (
            <CodeCellView
              key={cell.id}
              cell={cell}
              globalShowCode={showAllCode}
            />
          );
        }

        return (
          <div
            key={cell.id}
            className="my-4 rounded-md border border-border/60 p-4 font-mono text-xs text-muted-foreground whitespace-pre-wrap"
            dangerouslySetInnerHTML={{ __html: cell.renderedHtml }}
          />
        );
      })}
    </div>
  );
}

