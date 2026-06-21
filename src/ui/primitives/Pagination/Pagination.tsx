import clsx from "clsx";
import { useMediaQuery } from "hooks";
import { IconArrowLeft, IconArrowRight } from "icons";
import { Button } from "primitives";
import React, {
  useCallback,
  useRef,
  useState,
  useMemo,
  useEffect,
} from "react";
import "./pagination.css";

export type PaginationProps = React.ComponentPropsWithoutRef<"nav">;
export function Pagination({
  "aria-label": ariaLabel = "Page navigation",
  className,
  ...props
}: PaginationProps) {
  const classNames = clsx(className, "pagination");
  return <nav aria-label={ariaLabel} {...props} className={classNames} />;
}

const VIRTUAL_THRESHOLD = 50;
const BUFFER_ROWS = 20;

export type PaginationVirtualProps<T> = {
  items: T[];
  itemHeight: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  className?: string;
  height?: number | string;
};

export function PaginationVirtual<T>({
  items,
  itemHeight,
  renderItem,
  className,
  height = 400,
}: PaginationVirtualProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);

  const itemCount = items.length;
  const useVirtual = itemCount > VIRTUAL_THRESHOLD;

  useEffect(() => {
    if (!useVirtual && containerRef.current) {
      containerRef.current.scrollTop = 0;
      setScrollTop(0);
    }
  }, [useVirtual]);

  const handleScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      if (useVirtual) {
        setScrollTop(e.currentTarget.scrollTop);
      }
    },
    [useVirtual],
  );

  const { startIndex, endIndex, offsetY } = useMemo(() => {
    if (!useVirtual || itemCount === 0) {
      return { startIndex: 0, endIndex: itemCount, offsetY: 0 };
    }

    const viewportHeight =
      typeof height === "number" ? height : containerRef.current?.clientHeight || 400;
    const visibleCount = Math.ceil(viewportHeight / itemHeight);
    const startIdx = Math.max(
      0,
      Math.floor(scrollTop / itemHeight) - BUFFER_ROWS,
    );
    const endIdx = Math.min(
      itemCount,
      Math.floor(scrollTop / itemHeight) + visibleCount + BUFFER_ROWS,
    );
    const offset = startIdx * itemHeight;

    return { startIndex: startIdx, endIndex: endIdx, offsetY: offset };
  }, [useVirtual, itemCount, scrollTop, itemHeight, height]);

  const visibleItems = useMemo(() => {
    if (!useVirtual) {
      return items.map((item, index) => (
        <div key={index} style={{ height: itemHeight }}>
          {renderItem(item, index)}
        </div>
      ));
    }

    return items.slice(startIndex, endIndex).map((item, i) => {
      const index = startIndex + i;
      return (
        <div key={index} style={{ height: itemHeight }}>
          {renderItem(item, index)}
        </div>
      );
    });
  }, [items, useVirtual, startIndex, endIndex, itemHeight, renderItem]);

  const totalHeight = useMemo(() => {
    if (!useVirtual || itemCount === 0) return "auto";
    return itemCount * itemHeight;
  }, [useVirtual, itemCount, itemHeight]);

  const classNames = clsx("pagination-virtual", className);

  return (
    <div
      ref={containerRef}
      className={classNames}
      onScroll={handleScroll}
      style={{ height, overflowY: "auto" }}
      role="list"
      aria-label="Virtual list"
    >
      <div style={{ height: totalHeight, position: "relative" }}>
        <div style={{ transform: `translateY(${offsetY}px)` }}>
          {visibleItems}
        </div>
      </div>
    </div>
  );
}

export function PaginationPrevious({
  href = null,
  children = "Previous",
}: {
  href?: string | null;
  children?: React.ReactNode;
}) {
  return (
    <Button
      {...(href === null ? { disabled: true } : { href })}
      variant="subtle"
      aria-label="Previous page"
    >
      <IconArrowLeft />
      {children}
    </Button>
  );
}

export function PaginationNext({
  href = null,
  children = "Next",
}: {
  href?: string | null;
  children?: React.ReactNode;
}) {
  return (
    <Button
      {...(href === null ? { disabled: true } : { href })}
      variant="subtle"
      aria-label="Next page"
    >
      {children}
      <IconArrowRight />
    </Button>
  );
}

export function PaginationList({ children }: { children: React.ReactNode }) {
  const { isTabletUp } = useMediaQuery();
  return isTabletUp && <span className="pagination-list">{children}</span>;
}

export function PaginationPage({
  href,
  children,
  current = false,
}: {
  href: string;
  children: string;
  current?: boolean;
}) {
  return (
    <Button
      href={href}
      aria-label={`Page ${children}`}
      aria-current={current ? "page" : undefined}
      variant={current ? "primary" : "subtle"}
      className={clsx()}
    >
      <span className="">{children}</span>
    </Button>
  );
}

export function PaginationGap() {
  return (
    <div aria-hidden="true" className="">
      &hellip;
    </div>
  );
}
