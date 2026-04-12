import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "../i18n/TranslationProvider";

function RoleTypewriter() {
  const { direction, t } = useTranslation();
  const roles = t('main.roles') as string[];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [measuredVisibleWidth, setMeasuredVisibleWidth] = useState(0);
  const measurementSvgRef = useRef<SVGTextElement | null>(null);
  const measurementHtmlRef = useRef<HTMLSpanElement | null>(null);
  const clipPathId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const isRtl = direction === 'rtl';

  const currentRole = roles[roleIndex] || "";
  const visibleText = currentRole.slice(0, charIndex);

  useLayoutEffect(() => {
    try {
      if (isRtl) {
        const width = measurementHtmlRef.current?.getBoundingClientRect().width ?? 0;
        setMeasuredVisibleWidth(Number.isFinite(width) ? width : 0);
        return;
      }

      const width = measurementSvgRef.current?.getComputedTextLength() ?? 0;
      setMeasuredVisibleWidth(Number.isFinite(width) ? width : 0);
    } catch {
      setMeasuredVisibleWidth(0);
    }
  }, [direction, isRtl, visibleText]);

  useEffect(() => {
    setRoleIndex(0);
    setCharIndex(0);
    setIsDeleting(false);
  }, [roles]);

  useEffect(() => {
    if (!roles.length || !currentRole) {
      return;
    }

    const isComplete = charIndex === currentRole.length;
    const isEmpty = charIndex === 0;
    let delay = 95;

    if (!isDeleting && isComplete) {
      delay = 1400;
    } else if (isDeleting) {
      delay = 45;
    }

    const timeout = window.setTimeout(() => {
      if (!isDeleting && !isComplete) {
        setCharIndex((value) => value + 1);
        return;
      }

      if (!isDeleting && isComplete) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && !isEmpty) {
        setCharIndex((value) => value - 1);
        return;
      }

      setIsDeleting(false);
      setCharIndex(0);
      setRoleIndex((value) => (value + 1) % roles.length);
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [charIndex, currentRole, isDeleting, roles.length]);

  const svgWidth = 640;
  const textPadding = 20;
  const fallbackWidth = visibleText.length * (isRtl ? 18 : 16);
  const textWidth = measuredVisibleWidth || fallbackWidth;
  const caretOffset = isRtl ? 6 : 2;
  const textX = isRtl ? svgWidth - textPadding : textPadding;
  const caretX = isRtl
    ? Math.max(textPadding, textX - textWidth - caretOffset)
    : Math.min(textX + textWidth - caretOffset, svgWidth - 36);
  const clipX = isRtl ? Math.max(textPadding, textX - textWidth - 6) : textPadding;
  const clipWidth = Math.max(0, textWidth + 14);

  const roleLabel = useMemo(() => roles.join(", "), [roles]);

  if (isRtl) {
    return (
      <div className="role-typewriter role-typewriter-rtl" aria-label={roleLabel}>
        <div className="role-typewriter-rtl-shell">
          <span
            className="role-typewriter-rtl-text"
            style={{ width: `${textWidth + 10}px` }}
          >
            {currentRole}
          </span>
          <span className="role-typewriter-rtl-caret">_</span>
        </div>
        <span
          ref={measurementHtmlRef}
          className="typewriter-text typewriter-text-measure role-typewriter-measure"
          dir="rtl"
        >
          {visibleText}
        </span>
      </div>
    );
  }

  return (
    <div className="role-typewriter" aria-label={roleLabel}>
      <svg viewBox={`0 0 ${svgWidth} 92`} role="img" aria-hidden="true">
        <defs>
          <linearGradient id="roleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#b7a7ff" />
          </linearGradient>
          <clipPath id={clipPathId}>
            <rect x={clipX} y="18" width={clipWidth} height="52" rx="8" />
          </clipPath>
        </defs>
        <rect x="1" y="1" width={svgWidth - 2} height="90" rx="22" className="typewriter-shell" />
        <text
          x={textX}
          y="58"
          className="typewriter-text"
          textAnchor={isRtl ? 'end' : 'start'}
          direction={direction}
          unicodeBidi="plaintext"
          clipPath={isRtl ? `url(#${clipPathId})` : undefined}
        >
          {isRtl ? currentRole : visibleText}
        </text>
        <text x={caretX} y="58" className="typewriter-caret-text">
          _
        </text>
        <text
          ref={measurementSvgRef}
          x={-9999}
          y={-9999}
          className="typewriter-text typewriter-text-measure"
          textAnchor={isRtl ? 'end' : 'start'}
          direction={direction}
          unicodeBidi="plaintext"
        >
          {visibleText}
        </text>
      </svg>
    </div>
  );
}

export default RoleTypewriter;
