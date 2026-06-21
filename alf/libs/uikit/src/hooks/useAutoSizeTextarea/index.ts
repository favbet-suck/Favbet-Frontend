import { useCallback, useLayoutEffect, useRef } from 'react';
import { debounce } from 'lodash-es';
import { TextAreaProps } from '../../components/Textarea';
import { useCombinedRefs } from '../useCombinedRefs';

export const useAutoSizeTextarea = ({
  inputRef,
  placeholder,
  value
}: TextAreaProps) => {
  const frameRef = useRef(-1);
  const heightRef = useRef<number | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const hiddenTextareaRef = useRef<HTMLTextAreaElement>(null);

  const combinedRef = useCombinedRefs(
    ...(inputRef ? [inputRef, textareaRef] : [textareaRef])
  );

  const calculateTextareaStyles = useCallback(() => {
    const textarea = textareaRef.current;
    const hiddenTextarea = hiddenTextareaRef.current;

    if (!textarea || !hiddenTextarea) {
      return undefined;
    }

    const computedStyle = window.getComputedStyle(textarea);

    hiddenTextarea.style.width = computedStyle.width;
    hiddenTextarea.value = textarea.value || placeholder || 'x';

    if (hiddenTextarea.value.slice(-1) === '\n') {
      // Certain fonts which overflow the line height will cause the textarea
      // to report a different scrollHeight depending on whether the last line
      // is empty. Make it non-empty to avoid this issue.
      hiddenTextarea.value += ' ';
    }

    const innerHeight = hiddenTextarea.scrollHeight;

    // Measure height of a textarea with a single row
    hiddenTextarea.value = 'x';
    const singleRowHeight = hiddenTextarea.scrollHeight;

    // The height of the outer content
    let outerHeight = innerHeight;

    outerHeight = Math.max(outerHeight, singleRowHeight);

    const overflowing = Math.abs(outerHeight - innerHeight) <= 1;

    return { outerHeightStyle: outerHeight, overflowing };
  }, [placeholder]);

  const syncHeight = useCallback(() => {
    const textarea = textareaRef.current;
    const textareaStyles = calculateTextareaStyles();

    if (!textarea || !textareaStyles) {
      return;
    }

    const { outerHeightStyle } = textareaStyles;

    if (outerHeightStyle != null && heightRef.current !== outerHeightStyle) {
      heightRef.current = outerHeightStyle;
      textarea.style.height = `${outerHeightStyle}px`;
    }
    textarea.style.overflow = textareaStyles.overflowing ? 'hidden' : 'auto';
  }, [calculateTextareaStyles]);

  const didHeightChange = useCallback(() => {
    const textarea = textareaRef.current;
    const textareaStyles = calculateTextareaStyles();

    if (!textarea || !textareaStyles) {
      return false;
    }
    const { outerHeightStyle } = textareaStyles;

    return heightRef.current != null && heightRef.current !== outerHeightStyle;
  }, [calculateTextareaStyles]);

  useLayoutEffect(() => {
    const debouncedHandleResize = debounce(syncHeight);
    const textarea = textareaRef?.current;

    if (!textarea) {
      return undefined;
    }

    window.addEventListener('resize', debouncedHandleResize);

    let resizeObserver: ResizeObserver;

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (didHeightChange()) {
          // avoid "ResizeObserver loop completed with undelivered notifications" error
          // by temporarily unobserving the textarea element while manipulating the height
          // and reobserving one frame later
          resizeObserver.unobserve(textarea);
          cancelAnimationFrame(frameRef.current);
          syncHeight();
          frameRef.current = requestAnimationFrame(() => {
            resizeObserver.observe(textarea);
          });
        }
      });
      resizeObserver.observe(textarea);
    }

    return () => {
      debouncedHandleResize.cancel();
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('resize', debouncedHandleResize);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [calculateTextareaStyles, syncHeight, didHeightChange]);

  useLayoutEffect(() => {
    syncHeight();
  }, [syncHeight, value]);

  return {
    combinedRef,
    hiddenTextareaRef,
    handleChange: syncHeight
  };
};
