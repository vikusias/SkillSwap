import { Button } from "@shared/ui/Button/Button";
import { Icon } from "@shared/ui/icon/Icon";
import { Input } from "@shared/ui/Input/Input";
import { Typography } from "@shared/ui/Typography/Typography";
import clsx from "clsx";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import {
  ComponentPropsWithoutRef,
  forwardRef,
  useId,
  useMemo,
  useState,
} from "react";
import ReactDatePicker from "react-datepicker";

import styles from "./DatePicker.module.css";
import type { DatePickerProps, DatePickerTranslations } from "./type";

const DEFAULT_PAST_YEARS = 120;
const DEFAULT_FUTURE_YEARS = 20;
const WEEKDAY_LABELS: Record<string, string> = {
  воскресенье: "вс",
  понедельник: "пн",
  вторник: "вт",
  среда: "ср",
  четверг: "чт",
  пятница: "пт",
  суббота: "сб",
};
const DEFAULT_TRANSLATIONS: DatePickerTranslations = {
  placeholder: "Выберите дату",
  previousMonthAriaLabel: "Предыдущий месяц",
  nextMonthAriaLabel: "Следующий месяц",
  monthSelectAriaLabel: "Месяц",
  yearSelectAriaLabel: "Год",
  clearButtonLabel: "Очистить",
  cancelButtonLabel: "Отменить",
  confirmButtonLabel: "Выбрать",
};

type DateInputProps = Omit<ComponentPropsWithoutRef<typeof Input>, "onChange">;

const DateInput = forwardRef<HTMLInputElement, DateInputProps>(
  ({ value, rightIcon, ...props }, ref) => (
    <Input
      {...props}
      ref={ref}
      value={typeof value === "string" ? value : ""}
      rightIcon={
        rightIcon ?? (
          <Icon name="Calendar" size="m" className={styles.inputIcon} />
        )
      }
      readOnly
    />
  ),
);

DateInput.displayName = "DateInput";

export const DatePicker = ({
  value,
  onChange,
  label,
  helperText,
  error,
  placeholder,
  disabled = false,
  minDate,
  maxDate,
  locale = ru,
  dateFormat = "dd.MM.yyyy",
  translations,
  className,
  id,
  name,
  required = false,
  clearable = false,
  closeOnScroll = true,
}: DatePickerProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const resolvedTranslations = {
    ...DEFAULT_TRANSLATIONS,
    ...translations,
  };
  const resolvedPlaceholder = placeholder ?? resolvedTranslations.placeholder;

  const [isOpen, setIsOpen] = useState(false);
  const [draftDate, setDraftDate] = useState<Date | null>(value);

  const years = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const startYear =
      minDate?.getFullYear() ?? currentYear - DEFAULT_PAST_YEARS;
    const endYear =
      maxDate?.getFullYear() ?? currentYear + DEFAULT_FUTURE_YEARS;
    const safeEndYear = Math.max(startYear, endYear);

    return Array.from(
      { length: safeEndYear - startYear + 1 },
      (_, index) => startYear + index,
    );
  }, [maxDate, minDate]);

  const handleOpen = (): void => {
    if (disabled || isOpen) {
      return;
    }

    setDraftDate(value);
    setIsOpen(true);
  };

  const handleApply = (): void => {
    onChange(draftDate);
    setIsOpen(false);
  };

  const handleCancel = (): void => {
    setDraftDate(value);
    setIsOpen(false);
  };

  return (
    <div className={clsx(styles.root, className)}>
      <ReactDatePicker
        id={inputId}
        name={name}
        selected={isOpen ? draftDate : value}
        onChange={(date: Date | null) => setDraftDate(date)}
        onSelect={(date: Date | null) => setDraftDate(date)}
        open={isOpen}
        onInputClick={handleOpen}
        onClickOutside={handleCancel}
        onFocus={handleOpen}
        onCalendarClose={() => setIsOpen(false)}
        locale={locale}
        minDate={minDate}
        maxDate={maxDate}
        dateFormat={dateFormat}
        placeholderText={resolvedPlaceholder}
        disabled={disabled}
        required={required}
        closeOnScroll={closeOnScroll}
        shouldCloseOnSelect={false}
        showPopperArrow={false}
        calendarClassName={styles.calendar}
        popperClassName={styles.popper}
        formatWeekDay={(day: string) =>
          WEEKDAY_LABELS[day.toLowerCase()] ?? day.slice(0, 2).toLowerCase()
        }
        renderCustomHeader={({
          date,
          changeYear,
          changeMonth,
          decreaseMonth,
          increaseMonth,
          prevMonthButtonDisabled,
          nextMonthButtonDisabled,
        }) => {
          const monthOptions = Array.from(
            { length: 12 },
            (_, monthIndex) => monthIndex,
          );

          return (
            <div className={styles.header}>
              <Button
                type="button"
                variant="secondary"
                className={styles.navButton}
                onClick={decreaseMonth}
                disabled={prevMonthButtonDisabled}
                aria-label={resolvedTranslations.previousMonthAriaLabel}
              >
                <Icon name="ArrowSquareLeft" size="m" />
              </Button>

              <div className={styles.headerGroup}>
                <select
                  className={styles.select}
                  value={date.getMonth()}
                  onChange={(event) => changeMonth(Number(event.target.value))}
                  aria-label={resolvedTranslations.monthSelectAriaLabel}
                >
                  {monthOptions.map((month) => (
                    <option key={month} value={month}>
                      {format(new Date(date.getFullYear(), month, 1), "LLLL", {
                        locale,
                      })}
                    </option>
                  ))}
                </select>

                <select
                  className={styles.select}
                  value={date.getFullYear()}
                  onChange={(event) => changeYear(Number(event.target.value))}
                  aria-label={resolvedTranslations.yearSelectAriaLabel}
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              <Button
                type="button"
                variant="secondary"
                className={styles.navButton}
                onClick={increaseMonth}
                disabled={nextMonthButtonDisabled}
                aria-label={resolvedTranslations.nextMonthAriaLabel}
              >
                <Icon name="ArrowSquareRight" size="m" />
              </Button>
            </div>
          );
        }}
        customInput={
          <DateInput label={label} helperText={helperText} error={error} />
        }
      >
        <div className={styles.footer}>
          {clearable ? (
            <Button
              type="button"
              variant="secondary"
              className={styles.footerButton}
              onClick={() => {
                setDraftDate(null);
                onChange(null);
                setIsOpen(false);
              }}
            >
              <Typography as="span" variant="body1">
                {resolvedTranslations.clearButtonLabel}
              </Typography>
            </Button>
          ) : (
            <Button
              type="button"
              variant="secondary"
              className={styles.footerButton}
              onClick={handleCancel}
            >
              <Typography as="span" variant="body1">
                {resolvedTranslations.cancelButtonLabel}
              </Typography>
            </Button>
          )}

          <Button
            type="button"
            variant="primary"
            className={styles.footerButton}
            onClick={handleApply}
          >
            <Typography as="span" variant="body1">
              {resolvedTranslations.confirmButtonLabel}
            </Typography>
          </Button>
        </div>
      </ReactDatePicker>
    </div>
  );
};
