const formatCompactValue = (
  value: number,
  divider: number,
  suffix: string,
): string => {
  const shortenedValue = Math.floor((value / divider) * 10) / 10;
  return `${shortenedValue.toString().replace(".0", "")}${suffix}`;
};

export const formatCounter = (value: number, max?: number): string => {
  if (!Number.isFinite(value) || value < 0) {
    return "0";
  }

  const normalizedValue = Math.floor(value);

  if (normalizedValue >= 1_000_000) {
    return formatCompactValue(normalizedValue, 1_000_000, "M");
  }

  if (normalizedValue >= 1_000) {
    return formatCompactValue(normalizedValue, 1_000, "K");
  }

  if (
    typeof max === "number" &&
    Number.isFinite(max) &&
    max >= 0 &&
    normalizedValue > max
  ) {
    // Ограничение оставляем как опциональный режим badge-счетчика, а не дефолтный формат
    return `${Math.floor(max)}+`;
  }

  return normalizedValue.toString();
};
