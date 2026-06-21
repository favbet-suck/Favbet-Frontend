import { ChangeEvent, FC, useEffect, useRef, useState } from 'react';
import { uniq } from 'lodash-es';
import { Icon } from '@namespace/icons2';
import { AText } from '../AText';
import { Box } from '../Box';
import { fileSizeFormat } from './utils/fileSizeFormat';
import isOverSize from './utils/isOverSize';

import styles from './index.module.css';

interface ClassNames {
  containerClass?: string;
  filesListClass?: string;
  filesListItemClass?: string;
  uploadDocsButtonClass?: string;
}

interface UploadFileProps {
  label?: string;
  overSizeLabel?: string;
  accept?: string[];
  name: string;
  isMultiple?: boolean;
  filesList?: File[];
  onChange: (files: File[]) => void;
  setWrongFiles?: (files: string[]) => void;
  onMaxSize?: (isOverSize: boolean) => void;
  maxCount?: number;
  onMaxCountExceed?: () => void;
  maxSize?: number;
  classNames?: ClassNames;
  wrongFormatText?: string;
  showFilesList?: boolean;
  showUploadButton?: boolean;
  uploadIcon?: string;
  uploadButtonColor?: string;
}

export const UploadFile: FC<UploadFileProps> = ({
  label = '',
  overSizeLabel = '',
  accept = [],
  name,
  isMultiple = true,
  filesList = [],
  onChange,
  setWrongFiles = () => {},
  onMaxSize = () => {},
  maxCount = 1,
  onMaxCountExceed = () => {},
  maxSize = 7000000,
  classNames: {
    containerClass = '',
    filesListClass = '',
    filesListItemClass = '',
    uploadDocsButtonClass = ''
  } = {},
  wrongFormatText = '',
  showFilesList = true,
  showUploadButton = true,
  uploadIcon = 'icons/general/action/upload',
  uploadButtonColor = 'btn_quaternary_color_1'
}) => {
  const [overSize, setOverSize] = useState(false);
  const [wrongFormatFiles, setWrongFormatFiles] = useState<string[]>([]);
  const formRef = useRef<HTMLFormElement>(null);

  const checkSize = (files: File[]) => {
    const oversize: boolean = isOverSize(files, maxSize);
    setOverSize(oversize);
    onMaxSize(oversize);
  };

  const onFileSelect = ({ target }: ChangeEvent<HTMLInputElement>) => {
    if (filesList.length >= maxCount) {
      return;
    }

    if (target.files && filesList.length + target.files.length > maxCount) {
      onMaxCountExceed();
    }

    const selectedFiles = Array.from(target.files || []).reduce<File[]>(
      (acc, item) => {
        const extension = `.${item.name.split('.').pop()?.toLowerCase()}`;
        const isWrongFormat = !accept.includes(extension);

        setWrongFormatFiles((prev) =>
          isWrongFormat ? uniq([...prev, item.name]) : prev
        );

        return filesList.findIndex(
          ({ name: fileName, lastModified }) =>
            lastModified === item.lastModified && fileName === item.name
        ) === -1
          ? [...acc, item]
          : acc;
      },
      [...filesList]
    );

    const newFiles = selectedFiles.slice(0, maxCount);
    onChange(newFiles);
    formRef.current?.reset();
  };

  const onFileRemove = (fileName: string, lastModified: number) => {
    const newFiles = filesList.filter(
      (file) => !(file.name === fileName && file.lastModified === lastModified)
    );
    setWrongFormatFiles((prevState) =>
      prevState.filter((file) => file !== fileName)
    );
    onChange(newFiles);
    formRef.current?.reset();
  };

  useEffect(() => {
    setWrongFiles(wrongFormatFiles);
  }, [wrongFormatFiles, setWrongFiles]);

  useEffect(() => {
    checkSize(filesList);
  }, [filesList, maxSize]);

  return (
    <Box className={containerClass} direction="column" align="center">
      {filesList.length > 0 && showFilesList && (
        <Box
          component="ul"
          className={`${styles.filesList} ${filesListClass}`}
          direction="column"
          padding="0 ms"
          top="l"
        >
          {filesList.map(({ size, name: fileName, lastModified }) => {
            const isWrongFormat = wrongFormatFiles.includes(fileName);

            return (
              <Box
                component="li"
                justify="between"
                align="center"
                className={`${styles.filesListItem} ${filesListItemClass}`}
                key={`${fileName}-${lastModified}`}
              >
                <Box direction="column">
                  <AText size="m">
                    {`${fileName} (${fileSizeFormat(size)})`}
                  </AText>
                  {isWrongFormat && (
                    <AText size="m" breed="R" color="state_error">
                      {wrongFormatText}
                    </AText>
                  )}
                </Box>
                <Icon
                  name="icons/general/action/close"
                  size="m"
                  className={styles.iconClose}
                  color={
                    isWrongFormat
                      ? 'btn_quaternary_color_2'
                      : 'btn_quaternary_color_4'
                  }
                  onClick={() => onFileRemove(fileName, lastModified)}
                />
              </Box>
            );
          })}
        </Box>
      )}
      {overSize && (
        <AText
          breed="R"
          component="span"
          color="state_error"
          className={styles.overSizeError}
        >
          {overSizeLabel}
        </AText>
      )}
      <Box className={`${styles.uploadDocsButton} ${uploadDocsButtonClass}`}>
        {showUploadButton && (
          <Box
            className={styles.uploadDocsLabel}
            justify="center"
            align="center"
          >
            <Icon
              name={uploadIcon}
              color={uploadButtonColor}
              size="s"
              className={styles.uploadDocsIcon}
            />
            <AText size="m" breed="BU" color={uploadButtonColor}>
              {label}
            </AText>
          </Box>
        )}
        <form ref={formRef}>
          <input
            name={name}
            type="file"
            multiple={isMultiple}
            className={styles.uploadInput}
            onChange={onFileSelect}
            accept={accept.join(',')}
          />
        </form>
      </Box>
    </Box>
  );
};
