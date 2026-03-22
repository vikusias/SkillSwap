import clsx from "clsx";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import {
  ComponentPropsWithoutRef,
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useState,
} from "react";
import ReactDatePicker, { registerLocale } from "react-datepicker";

import { Button } from "@shared/ui/Button/Button";
import { Icon } from "@shared/ui/icon/Icon";
import { Input } from "@shared/ui/Input/Input";

import styles from "./DatePicker.module.css";
import type { DatePickerProps } from "./type";

registerLocale("ru", ru);

const YEARS_RANGE = 100;

interface DateInputProps extends Omit<
  ComponentPropsWithoutRef<typeof Input>,
  "onChange"
> {
  onClick?: () => void;
}

const DateInput = forwardRef<HTMLInputElement, DateInputProps>(
  (
    {
      value,
      onClick,
      placeholder,
      disabled,
      error,
      label,
      helperText,
      id,
      name,
    },
    ref,
  ) => (
    <div onClick={onClick}>
      <Input
        ref={ref}
        id={id}
        name={name}
        value={typeof value === "string" ? value : ""}
        onChange={() => undefined}
        placeholder={placeholder}
        disabled={disabled}
        error={error}
        label={label}
        helperText={helperText}
        rightIcon={
          <Icon name="Calendar" size="m" className={styles.inputIcon} />
        }
        readOnly
      />
    </div>
  ),
);

DateInput.displayName = "DateInput";

export const DatePicker = ({
  value,
  onChange,
  label,
  helperText,
  error,
  placeholder = "Выберите дату",
  disabled = false,
  minDate,
  maxDate,
  locale = ru,
  dateFormat="dd.MMMM.yyyy", 
  className,
  id,
  name,
  required = false,
  clearable = false,
  closeOnScroll = true,
}: DatePickerProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const [isOpen, setIsOpen] = useState(false);
  const [draftDate, setDraftDate] = useState<Date | null>(value);

  useEffect(() => {
    if (!isOpen) {
      setDraftDate(value);
    }
  }, [isOpen, value]);

  const years = useMemo(() => {
    const currentYear = new Date().getFullYear();

    return Array.from(
      { length: YEARS_RANGE },
      (_, index) => currentYear - YEARS_RANGE / 2 + index,
    );
  }, []);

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
        selected={isOpen ? draftDate : value}
        onChange={(date: Date | null) => setDraftDate(date)}
        onSelect={(date: Date | null) => setDraftDate(date)}
        open={isOpen}
        onInputClick={() => setIsOpen(true)}
        onClickOutside={handleCancel}
        onCalendarOpen={() => {
          setDraftDate(value);
          setIsOpen(true);
        }}
        onCalendarClose={() => setIsOpen(false)}
        locale={locale}
        minDate={minDate}
        maxDate={maxDate}
        dateFormat={dateFormat}
        disabled={disabled}
        required={required}
        closeOnScroll={closeOnScroll}
        shouldCloseOnSelect={false}
        showPopperArrow={false}
        calendarClassName={styles.calendar}
        popperClassName={styles.popper}
        formatWeekDay={(day: string) => day.slice(0, 2).toUpperCase()}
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
                aria-label="Предыдущий месяц"
              >
                <Icon name="ArrowSquareLeft" size="m" />
              </Button>

              <div className={styles.headerGroup}>
                <select
                  className={styles.select}
                  value={date.getMonth()}
                  onChange={(event) => changeMonth(Number(event.target.value))}
                  aria-label="Месяц"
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
                  aria-label="Год"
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
                aria-label="Следующий месяц"
              >
                <Icon name="ArrowSquareRight" size="m" />
              </Button>
            </div>
          );
        }}
        customInput={
          <DateInput
            id={inputId}
            name={name}
            label={label}
            helperText={helperText}
            error={error}
            placeholder={placeholder}
            disabled={disabled}
          />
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
              Очистить
            </Button>
          ) : (
            <Button
              type="button"
              variant="secondary"
              className={styles.footerButton}
              onClick={handleCancel}
            >
              Отменить
            </Button>
          )}

          <Button
            type="button"
            variant="primary"
            className={styles.footerButton}
            onClick={handleApply}
          >
            Выбрать
          </Button>
        </div>
      </ReactDatePicker>
    </div>
  );
};
