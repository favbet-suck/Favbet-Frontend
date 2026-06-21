import { useEffect, useState } from 'react';
import { Box } from '@alf/uikit';

export const IconFromCms = ({ icon, alt }: { icon: string; alt: string }) => {
  const [svgContent, setSvgContent] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const isSvg = icon?.endsWith('.svg');

  useEffect(() => {
    if (isSvg && icon) {
      fetch(icon)
        .then((response) => response.text())
        .then((data) => setSvgContent(data))
        .catch(() => setIsError(true));
    }
  }, [icon, isSvg]);

  if (!isSvg || isError) {
    return <img alt={alt} src={icon} />;
  }

  if (svgContent) {
    return <Box dangerouslySetInnerHTML={{ __html: svgContent }} />;
  }

  return null;
};
