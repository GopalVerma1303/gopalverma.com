"use client";

import React, { useState, useEffect } from "react";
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
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type {
  RenderedNotebookCell,
  RenderedNotebookOutput,
} from "@/lib/ipynb";

interface NotebookRendererProps {
  cells: RenderedNotebookCell[];
  language?: string;
  kernelName?: string;
  defaultShowCode?: boolean;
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
          "my-2 rounded-md border px-4 py-3 font-mono text-xs md:text-sm whitespace-pre-wrap overflow-x-auto leading-relaxed [color-scheme:light]",
          isStderr
            ? "border-amber-300 bg-amber-50 text-amber-700"
            : "border-[#e5e5e5] bg-[#FAFBFB] text-[#616161]",
        )}
      >
        {output.text}
      </div>
    );
  }

  if (output.outputType === "error") {
    return (
      <div className="my-2 rounded-md border border-red-200 bg-red-50 px-4 py-3 font-mono text-xs md:text-sm overflow-x-auto [color-scheme:light]">
        <div className="font-semibold text-red-600 mb-1">
          {output.ename}: {output.evalue}
        </div>
        {output.traceback && (
          <pre className="text-red-500/90 whitespace-pre-wrap !py-0 !bg-transparent border-0">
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
    <div className="my-2 space-y-2 [color-scheme:light]">
      {output.executionCount !== null &&
        output.executionCount !== undefined && (
          <div className="font-mono text-[11px] text-muted-foreground/50 select-none">
            Out [{output.executionCount}]:
          </div>
        )}

      {output.imageData && output.imageMime && (
        <div className="rounded-lg border border-[#e5e5e5] bg-white p-4 flex justify-center overflow-x-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:${output.imageMime};base64,${output.imageData}`}
            alt="Notebook output plot"
            loading="lazy"
            decoding="async"
            className="max-w-full h-auto rounded"
          />
        </div>
      )}

      {output.svg && (
        <div
          className="rounded-lg border border-[#e5e5e5] bg-white p-4 flex justify-center overflow-x-auto text-[#050505]"
          dangerouslySetInnerHTML={{ __html: output.svg }}
        />
      )}

      {output.html && (
        <div
          className={cn(
            "my-2 w-full overflow-x-auto rounded-lg border border-[#e5e5e5] bg-[#FAFBFB] text-[#050505] p-3",
            "[&_table]:w-full [&_table]:border-collapse [&_table]:text-xs md:[&_table]:text-sm",
            "[&_thead]:border-b [&_thead]:border-[#e5e5e5]",
            "[&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_th]:text-[#050505]",
            "[&_td]:px-3 [&_td]:py-1.5 [&_td]:border-t [&_td]:border-[#e5e5e5] [&_td]:text-[#616161]",
            "[&_tr:hover]:bg-black/[0.03] [&_style]:hidden",
          )}
          dangerouslySetInnerHTML={{ __html: output.html }}
        />
      )}

      {output.json && (
        <pre className="rounded-md border border-[#e5e5e5] bg-[#FAFBFB] p-4 font-mono text-xs md:text-sm text-[#616161] overflow-x-auto">
          {output.json}
        </pre>
      )}

      {!hasRichVisual && output.text && (
        <div className="rounded-md border border-[#e5e5e5] bg-[#FAFBFB] px-4 py-3 font-mono text-xs md:text-sm text-[#616161] whitespace-pre-wrap overflow-x-auto leading-relaxed">
          {output.text}
        </div>
      )}
    </div>
  );
}

function CodeCellView({
  cell,
  showCode,
  onToggle,
}: {
  cell: RenderedNotebookCell;
  showCode: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="my-6 group">
      {/* Code Cell Container */}
      <div className="rounded-lg border border-border overflow-hidden dark:bg-[#121212] bg-[#FAFBFB]">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-3.5 py-1.5 border-b border-border/60 bg-muted/30 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={onToggle}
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
        <div className="mt-2 space-y-2">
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
  defaultShowCode = false,
}: NotebookRendererProps) {
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(() =>
    defaultShowCode
      ? new Set()
      : new Set(cells.filter((c) => c.cellType === "code").map((c) => c.id)),
  );
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 300;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const codeCells = cells.filter((c) => c.cellType === "code");
  const anyCodeOpen = codeCells.some((c) => !collapsedIds.has(c.id));

  const toggleAllCode = () => {
    if (anyCodeOpen) {
      setCollapsedIds(new Set(codeCells.map((c) => c.id)));
    } else {
      setCollapsedIds(new Set());
    }
  };

  const toggleCell = (id: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <>
      {codeCells.length > 0 && (
        <button
          onClick={toggleAllCode}
          className={cn(
            buttonVariants({ variant: "secondary", size: "icon" }),
            "fixed right-4 z-50 transition-all duration-300",
            isScrolled ? "bottom-16" : "bottom-4",
          )}
          aria-label={anyCodeOpen ? "Hide code" : "Show code"}
          title={anyCodeOpen ? "Hide code" : "Show code"}
        >
          {anyCodeOpen ? (
            <EyeOff className="h-5 w-5" />
          ) : (
            <Eye className="h-5 w-5" />
          )}
        </button>
      )}

      <div className="slide-enter-content">
        {/* Notebook Cells */}
      {cells.map((cell, idx) => {
        if (cell.cellType === "markdown") {
          return (
            <div
              key={cell.id}
              onClick={(e) => {
                const target = (e.target as HTMLElement).closest(
                  "a.heading-anchor",
                ) as HTMLAnchorElement | null;
                if (target) {
                  e.preventDefault();
                  const href = target.getAttribute("href");
                  const id = href?.replace(/^#/, "");
                  if (id) {
                    const element = document.getElementById(id);
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                      window.history.pushState(null, "", `#${id}`);
                    }
                  }
                }
              }}
              className={cn(
                "notebook-markdown",
                idx === 0 && "[&>*:first-child]:mt-0",
                "[&_h1]:mt-12 [&_h1]:scroll-m-20 [&_h1]:text-2xl [&_h1]:font-extrabold [&_h1]:tracking-tight [&_h1]:text-foreground [&_h1]:relative",
                "[&_h2]:mt-10 [&_h2]:scroll-m-20 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h2]:relative",
                "[&_h3]:mt-8 [&_h3]:scroll-m-20 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:tracking-tight [&_h3]:text-foreground [&_h3]:relative",
                "[&_h4]:mt-6 [&_h4]:scroll-m-20 [&_h4]:text-base [&_h4]:font-semibold [&_h4]:tracking-tight [&_h4]:text-foreground [&_h4]:relative",
                "[&_h5]:mt-4 [&_h5]:scroll-m-20 [&_h5]:text-sm [&_h5]:font-semibold [&_h5]:tracking-tight [&_h5]:text-foreground [&_h5]:relative",
                "[&_h6]:mt-4 [&_h6]:scroll-m-20 [&_h6]:text-sm [&_h6]:font-medium [&_h6]:tracking-tight [&_h6]:text-muted-foreground [&_h6]:relative",
                "[&_.heading-anchor]:text-muted-foreground [&_.heading-anchor]:opacity-0 [&_.heading-anchor]:transition-opacity [&_.heading-anchor]:no-underline [&_.heading-anchor]:ml-2",
                "[&_h1:hover_.heading-anchor]:opacity-100 [&_h2:hover_.heading-anchor]:opacity-100 [&_h3:hover_.heading-anchor]:opacity-100 [&_h4:hover_.heading-anchor]:opacity-100 [&_h5:hover_.heading-anchor]:opacity-100 [&_h6:hover_.heading-anchor]:opacity-100",
                "[&_h1:active_.heading-anchor]:opacity-100 [&_h2:active_.heading-anchor]:opacity-100 [&_h3:active_.heading-anchor]:opacity-100 [&_h4:active_.heading-anchor]:opacity-100 [&_h5:active_.heading-anchor]:opacity-100 [&_h6:active_.heading-anchor]:opacity-100",
                "[&_a:not(.heading-anchor)]:border-b [&_a:not(.heading-anchor)]:no-underline [&_a:not(.heading-anchor)]:text-foreground [&_a:not(.heading-anchor)]:pb-[1px] [&_a:not(.heading-anchor)]:transition-all [&_a:not(.heading-anchor)]:duration-500 [&_a:not(.heading-anchor)]:ease-in-out hover:[&_a:not(.heading-anchor)]:border-current",
                "[&_p]:leading-7 [&_p]:text-muted-foreground [&_p]:mt-6",
                "[&_strong]:font-bold [&_strong]:text-foreground",
                "[&_em]:text-muted-foreground/70",
                "[&_del]:text-muted-foreground/40",
                "[&_br]:my-6",
                "[&_ul]:my-6 [&_ul]:ml-6 [&_ul]:list-disc",
                "[&_ol]:my-6 [&_ol]:ml-6 [&_ol]:list-decimal",
                "[&_li]:text-muted-foreground [&_li:not(:first-child)]:mt-3",
                "[&_blockquote]:mt-6 [&_blockquote]:border-l-4 [&_blockquote]:pl-6 [&_blockquote>*]:text-muted-foreground/60",
                "[&_img]:rounded-md [&_img]:border",
                "[&_hr]:my-8 [&_hr]:h-px [&_hr]:w-[50px] [&_hr]:mx-auto [&_hr]:border-0 [&_hr]:bg-border",
                "[&_table]:my-6 [&_table]:w-full [&_table]:border-collapse",
                "[&_tr]:m-0 [&_tr]:border-b last:[&_tr]:border-none [&_tr]:p-0",
                "[&_th]:px-4 [&_th]:py-2 [&_th]:border-b [&_th]:text-sm [&_th]:text-foreground [&_th]:text-left [&_th]:font-bold [&_th[align=center]]:text-center [&_th[align=right]]:text-right",
                "[&_td]:px-4 [&_td]:py-2 [&_td]:text-left [&_td]:text-sm [&_td]:text-muted-foreground [&_td[align=center]]:text-center [&_td[align=right]]:text-right",
                "[&_pre]:mb-4 [&_pre]:mt-6 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:py-4 [&_pre]:px-0 dark:[&_pre]:bg-[#121212] [&_pre]:bg-[#FAFBFB]",
                "[&_:not(pre)>code]:relative [&_:not(pre)>code]:text-foreground [&_:not(pre)>code]:rounded [&_:not(pre)>code]:text-sm",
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
              showCode={!collapsedIds.has(cell.id)}
              onToggle={() => toggleCell(cell.id)}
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
    </>
  );
}

