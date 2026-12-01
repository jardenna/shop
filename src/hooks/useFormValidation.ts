import { useState } from 'react';
import type { ActionMeta, MultiValue, SingleValue } from 'react-select';
import type {
  BlurEventType,
  ChangeInputType,
  ChangeTextAreaType,
} from '../shared/types';
import { allowedExtensions, maxFileSize } from '../utils/utils';
export interface KeyValuePair<T = unknown> {
  [key: string]: T;
}

export type ValidationErrors<T extends Record<string, any>> = Partial<
  Record<keyof T, string>
>;

export interface FormValues {
  [key: string]: string | number | string[] | null;
}

export interface FormValidationProps<T extends object> {
  initialState: T;
  isArray?: boolean;
  isLoading?: boolean;
  callback?: (values: T) => void;
  validate?: (values: T) => ValidationErrors<T>;
}

export interface ValidatedFile {
  file: File;
  id: string;
  name: string;
  size: string;
  url: string;
  reason?: 'invalidFileType' | 'fileTooLarge';
}

export function useFormValidation<T extends object>({
  initialState,
  callback,
  validate,
  isArray,
  isLoading,
}: FormValidationProps<T>) {
  const [values, setValues] = useState<T>(initialState);
  const [errors, setErrors] = useState<KeyValuePair<string>>({});
  const [touched, setTouched] = useState<string[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const [filesData, setFilesData] = useState<File[]>([]);
  const [previewData, setPreviewData] = useState<ValidatedFile[]>([]);

  function clearFieldError(name: string) {
    setErrors((previous) => {
      const updatedErrors = { ...previous };

      delete updatedErrors[name];
      return updatedErrors;
    });
  }

  function onChange(event: ChangeInputType) {
    const { name, value, type, checked } = event.target;

    setValues((previous) => {
      let updatedValue: string | number | null | string[];

      if (type === 'checkbox') {
        const currentValues = previous[name as keyof T] as string[];

        updatedValue = checked
          ? [...currentValues, value]
          : currentValues.filter((item) => item !== value);
      } else if (type === 'number') {
        updatedValue = value === '' ? null : Math.max(0, Number(value));
      } else {
        updatedValue = value;
      }

      return {
        ...previous,
        [name]: updatedValue,
      };
    });

    if (!touched.includes(name)) {
      setTouched((previous) => [...previous, name]);
    }

    clearFieldError(name);
  }

  // Special case for number step
  const handleNumberStepChange = (field: string, amount: number) => {
    setValues((previous) => ({
      ...previous,
      [field]: (previous[field as keyof T] as number) + amount,
    }));
  };

  // Special case for singleCheckbox
  function handleChangeToggleSwitch(event: ChangeInputType) {
    const { name, checked } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: checked,
    }));
  }

  function handleChangeTextArea(event: ChangeTextAreaType) {
    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  const handleFileChange = (event: ChangeInputType) => {
    const selectedFiles = event.target.files;
    if (!selectedFiles) {
      return;
    }

    const formatBytes = (bytes: number) => `${Math.round(bytes / 1000)} KB`;

    const newFiles = Array.from(selectedFiles);

    setFilesData((prev) => [...prev, ...newFiles]);

    const validatedResults: ValidatedFile[] = newFiles.map((file) => {
      const ext = file.name
        .substring(file.name.lastIndexOf('.') + 1)
        .toLowerCase();
      const isValidExt = allowedExtensions.includes(ext);
      const isValidSize = file.size <= maxFileSize;

      let reason: ValidatedFile['reason'];
      if (!isValidExt) {
        reason = 'invalidFileType';
      } else if (!isValidSize) {
        reason = 'fileTooLarge';
      }

      return {
        id: crypto.randomUUID(),
        file,
        name: file.name,
        size: formatBytes(file.size),
        url: URL.createObjectURL(file),
        reason,
      };
    });

    setPreviewData((prev) => [...prev, ...validatedResults]);
  };

  const removePreviewImage = (id: string) => {
    setFilesData((prev) =>
      prev.filter(
        (file) => file !== previewData.find((item) => item.id === id)?.file,
      ),
    );

    setPreviewData((prev) => {
      const removedFile = prev.find((item) => item.id === id);

      if (removedFile) {
        URL.revokeObjectURL(removedFile.url);
      }

      return prev.filter((item) => item.id !== id);
    });
  };

  function handleSelectChange<Option extends { value: string }>(
    selected: SingleValue<Option> | MultiValue<Option>,
    actionMeta: ActionMeta<Option>,
  ) {
    const { name } = actionMeta;

    if (!name) {
      return;
    }

    let selectedValue: string | string[];

    if (selected === null) {
      selectedValue = '';
    } else if ('length' in selected) {
      selectedValue = selected.map((option) => option.value);
    } else {
      selectedValue = selected.value;
    }

    setValues((previous) => ({
      ...previous,
      [name]: selectedValue,
    }));

    clearFieldError(name);
  }

  function handleCustomChange(
    name: string,
    value: Date | string | number | (string | number)[],
  ) {
    setValues((previous) => {
      if (isArray) {
        return {
          ...previous,
          [name]: [
            ...new Set([
              ...(previous[name as keyof T] as (string | number | Date)[]),
              value,
            ]),
          ],
        };
      }

      return {
        ...previous,
        [name]: value,
      };
    });

    clearFieldError(name);
  }

  const handleClearInput = (name: string) => {
    setValues({
      ...values,
      [name]: '',
    });
  };

  const onClearAllValues = () => {
    setValues(initialState);
    setErrors({});
  };

  const onFocus = () => {
    setIsFocused(true);
  };

  const onBlur = (event: BlurEventType) => {
    setIsFocused(false);
    const { name } = event.target;

    if (!touched.includes(name)) {
      setTouched((prev) => [...prev, name]);
    }

    // Validate the specific field on blur
    if (validate) {
      const validationErrors = validate(values);
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: validationErrors[name as keyof T] ?? '',
      }));
    }
  };

  const scrollToFirstError = (errors: KeyValuePair<string>) => {
    const firstErrorField = Object.keys(errors)[0];
    const errorElement = document.querySelector(`[name="${firstErrorField}"]`);

    if (errorElement) {
      errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      (errorElement as HTMLElement).focus();
    }
  };

  const isFormDirty = JSON.stringify(values) !== JSON.stringify(initialState);

  const onSubmit = () => {
    const validationErrors = validate ? validate(values) : {};
    const formHasNoErrors = !Object.keys(validationErrors).length;

    if (isLoading) {
      return;
    }

    if (formHasNoErrors) {
      setErrors({});
      setTouched([]);

      callback?.(values);
      return;
    }

    setErrors(validationErrors);
    scrollToFirstError(validationErrors);
  };

  return {
    onSubmit,
    onChange,
    onChangeTextArea: handleChangeTextArea,
    onCustomChange: handleCustomChange,
    onSelectChange: handleSelectChange,
    onClearInput: handleClearInput,
    isFocused,
    onFocus,
    onBlur,
    values,
    errors,
    onClearAllValues,
    filesData,
    previewData,
    removePreviewImage,
    onFileChange: handleFileChange,
    isFormDirty,
    onNumberStepChange: handleNumberStepChange,
    onChangeToggleSwitch: handleChangeToggleSwitch,
  };
}
