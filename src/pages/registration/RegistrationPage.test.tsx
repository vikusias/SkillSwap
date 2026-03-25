import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";

const navigateMock = jest.fn();

jest.mock("./model", () => {
  const actual = jest.requireActual("./model");

  return {
    ...actual,
    buildRegistrationSubmissionPayload: jest.fn(
      actual.buildRegistrationSubmissionPayload,
    ),
  };
});

jest.mock("@shared/model", () => ({
  useAppDispatch: () => jest.fn(),
}));

jest.mock("react-router-dom", () => {
  const actual = jest.requireActual("react-router-dom");

  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

jest.mock("@shared/ui", () => ({
  Button: ({
    children,
    type = "button",
    variant: _variant,
    size: _size,
    leftIcon: _leftIcon,
    rightIcon: _rightIcon,
    isLoading: _isLoading,
    ...props
  }: any) => (
    <button type={type} {...props}>
      {children}
    </button>
  ),
  Icon: ({
    ariaLabel,
    name,
    size: _size,
    color: _color,
    className: _className,
  }: any) => <span aria-label={ariaLabel ?? name}>{name}</span>,
  Typography: ({
    as: Component = "div",
    children,
    variant: _variant,
    color: _color,
    ...props
  }: any) => <Component {...props}>{children}</Component>,
}));

jest.mock("@shared/ui/icon/Icon", () => ({
  Icon: ({
    ariaLabel,
    name,
    size: _size,
    color: _color,
    className: _className,
  }: any) => <span aria-label={ariaLabel ?? name}>{name}</span>,
}));

jest.mock(
  "@entities",
  () => ({
    SkillDetailsCard: ({
      title,
      category,
      subcategory,
      description,
      onEditClick,
      onConfirmClick,
    }: any) => (
      <section>
        <h2>Ваше предложение</h2>
        <p>{title}</p>
        {category && <p>{category}</p>}
        {subcategory && <p>{subcategory}</p>}
        <p>{description}</p>
        <button type="button" onClick={onEditClick}>
          Редактировать
        </button>
        <button type="button" onClick={onConfirmClick}>
          Готово
        </button>
      </section>
    ),
    userActions: {
      setAuthData: (payload: unknown) => ({
        payload,
        type: "user/setAuthData",
      }),
    },
  }),
  { virtual: true },
);

jest.mock("@widgets/auth-shell", () => ({
  AuthShell: ({ header, children, asideTitle, asideDescription }: any) => (
    <div>
      <div>{header}</div>
      <h1>{asideTitle}</h1>
      <p>{asideDescription}</p>
      <div>{children}</div>
    </div>
  ),
}));

jest.mock("@shared/ui/modal/modal", () => ({
  Modal: ({ isModalOpened, children }: any) =>
    isModalOpened ? <div role="dialog">{children}</div> : null,
}));

jest.mock("@shared/ui/multi-select", () => ({
  MultiSelect: ({
    inputId,
    options,
    value,
    onChange,
    placeholder,
    error,
    isMulti = false,
    isDisabled = false,
  }: any) => {
    const selectedValues = Array.isArray(value)
      ? value.map((item: { value: string }) => String(item.value))
      : value
        ? [String(value.value)]
        : [];

    return (
      <div>
        <select
          id={inputId}
          multiple={isMulti}
          disabled={isDisabled}
          value={isMulti ? selectedValues : (selectedValues[0] ?? "")}
          onChange={(event) => {
            if (isMulti) {
              const selectedOptions = Array.from(
                event.currentTarget.selectedOptions,
              ).map((option) => ({
                label: option.text,
                value: option.value,
              }));

              onChange(selectedOptions);
              return;
            }

            const nextValue = event.currentTarget.value;
            const nextOption =
              options.find(
                (option: { value: string }) =>
                  String(option.value) === nextValue,
              ) ?? null;

            onChange(nextOption);
          }}
        >
          {!isMulti && (
            <option value="">{placeholder ? "" : "Выберите значение"}</option>
          )}
          {options.map((option: { label: string; value: string }) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <p>{error}</p>}
      </div>
    );
  },
}));

jest.mock("@shared/ui/date-picker", () => ({
  DatePicker: ({
    id,
    label,
    value,
    onChange,
    error,
    disabled = false,
    maxDate,
  }: any) => {
    const inputId = id ?? "birth-date";
    const formatDate = (date: Date | null | undefined) =>
      date
        ? new Date(date.getTime() - date.getTimezoneOffset() * 60000)
            .toISOString()
            .slice(0, 10)
        : "";

    return (
      <div>
        {label && <label htmlFor={inputId}>{label}</label>}
        <input
          id={inputId}
          type="date"
          value={formatDate(value)}
          max={formatDate(maxDate)}
          disabled={disabled}
          onChange={(event) =>
            onChange(
              event.currentTarget.value
                ? new Date(`${event.currentTarget.value}T00:00:00`)
                : null,
            )
          }
        />
        {error && <p>{error}</p>}
      </div>
    );
  },
}));

import * as registrationModel from "./model";
import { RegistrationPage } from "./RegistrationPage";

const buildRegistrationSubmissionPayloadMock =
  registrationModel.buildRegistrationSubmissionPayload as jest.MockedFunction<
    typeof registrationModel.buildRegistrationSubmissionPayload
  >;

const originalFetch = global.fetch;
const fetchMock = jest.fn();

const expectCurrentStep = (step: number) => {
  expect(screen.getByRole("progressbar")).toHaveAttribute(
    "aria-valuenow",
    String(step),
  );
};

const changeInputValue = (label: string, value: string) => {
  fireEvent.change(screen.getByLabelText(label), {
    target: { value },
  });
};

const selectSingleValue = (label: string, value: string) => {
  fireEvent.change(screen.getByLabelText(label), {
    target: { value },
  });
};

const selectMultipleValues = (label: string, values: string[]) => {
  const select = screen.getByLabelText(label) as HTMLSelectElement;

  Array.from(select.options).forEach((option) => {
    option.selected = values.includes(option.value);
  });

  fireEvent.change(select);
};

const setDateValue = (label: string, value: string) => {
  fireEvent.change(screen.getByLabelText(label), {
    target: { value },
  });
};

const formatDateForInput = (date: Date): string =>
  new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);

const submitAccountStep = () => {
  const form = screen.getByRole("button", { name: "Далее" }).closest("form");

  if (!form) {
    throw new Error("Не удалось найти форму шага аккаунта");
  }

  fireEvent.submit(form);
};

const getMultiSelectValues = (label: string) =>
  Array.from(
    (screen.getByLabelText(label) as HTMLSelectElement).selectedOptions,
  ).map((option) => option.value);

const fillAccountStep = ({
  email = "anna@example.com",
  password = "password123",
}: {
  email?: string;
  password?: string;
} = {}) => {
  changeInputValue("Email", email);
  changeInputValue("Пароль", password);
};

const fillProfileStep = ({
  name = "Анна",
  birthDate = "1995-05-12",
  gender = "female",
  city = "moscow",
  learnCategory = ["languages"],
  learnSubcategory = ["english"],
}: {
  name?: string;
  birthDate?: string;
  gender?: string;
  city?: string;
  learnCategory?: string[];
  learnSubcategory?: string[];
} = {}) => {
  changeInputValue("Имя", name);
  setDateValue("Дата рождения", birthDate);
  selectSingleValue("Пол", gender);
  selectSingleValue("Город", city);
  selectMultipleValues(
    "Категория навыка, которому хотите научиться",
    learnCategory,
  );
  selectMultipleValues(
    "Подкатегория навыка, которому хотите научиться",
    learnSubcategory,
  );
};

const fillSkillStep = ({
  skillName = "Портретная фотография",
  teachCategory = "creativity",
  teachSubcategory = "photography",
  description = "Покажу, как работать со светом и композицией",
}: {
  skillName?: string;
  teachCategory?: string;
  teachSubcategory?: string;
  description?: string;
} = {}) => {
  changeInputValue("Название навыка", skillName);
  selectSingleValue("Категория навыка", teachCategory);
  selectSingleValue("Подкатегория навыка", teachSubcategory);
  changeInputValue("Описание", description);
};

const goToStep2 = async () => {
  fillAccountStep();
  submitAccountStep();

  await waitFor(() => {
    expectCurrentStep(2);
  });
};

const goToStep3 = async () => {
  await goToStep2();
  fillProfileStep();
  fireEvent.click(screen.getByRole("button", { name: "Продолжить" }));

  await waitFor(() => {
    expectCurrentStep(3);
  });
};

describe("RegistrationPage", () => {
  beforeAll(() => {
    Object.defineProperty(global, "fetch", {
      configurable: true,
      writable: true,
      value: fetchMock,
    });
  });

  afterAll(() => {
    Object.defineProperty(global, "fetch", {
      configurable: true,
      writable: true,
      value: originalFetch,
    });
  });

  beforeEach(() => {
    jest.clearAllMocks();
    fetchMock.mockReset();
    navigateMock.mockReset();
  });

  test("не переходит на шаг 2 с пустым email", async () => {
    render(<RegistrationPage />);

    fillAccountStep({ email: "" });

    submitAccountStep();

    expect(screen.getByText("Введите email")).toBeInTheDocument();
    expectCurrentStep(1);

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Далее" })).toBeInTheDocument();
    });
  });

  test("не переходит на шаг 2 с некорректным email", () => {
    render(<RegistrationPage />);

    fillAccountStep({ email: "anna-at-example.com" });

    submitAccountStep();

    expect(screen.getByText("Введите корректный email")).toBeInTheDocument();
    expectCurrentStep(1);
  });

  test("не переходит на шаг 2 с паролем короче 8 символов", () => {
    render(<RegistrationPage />);

    fillAccountStep({ password: "short" });

    submitAccountStep();

    expect(
      screen.getByText("Пароль должен содержать не менее 8 знаков"),
    ).toBeInTheDocument();
    expectCurrentStep(1);
  });

  test("переходит на шаг 2 при валидных данных аккаунта", async () => {
    render(<RegistrationPage />);

    await goToStep2();

    expect(screen.getByLabelText("Имя")).toBeInTheDocument();
  });

  test("не переходит на шаг 3 без обязательных данных профиля", async () => {
    render(<RegistrationPage />);

    await goToStep2();

    fireEvent.click(screen.getByRole("button", { name: "Продолжить" }));

    expect(screen.getByText("Введите имя")).toBeInTheDocument();
    expect(screen.getByText("Выберите дату рождения")).toBeInTheDocument();
    expect(screen.getByText("Выберите пол")).toBeInTheDocument();
    expect(screen.getByText("Выберите город")).toBeInTheDocument();
    expect(
      screen.getByText("Выберите хотя бы одну категорию"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Выберите хотя бы одну подкатегорию"),
    ).toBeInTheDocument();
    expectCurrentStep(2);
  });

  test("не переходит на шаг 3 с датой рождения в будущем", async () => {
    const futureDate = new Date();

    futureDate.setFullYear(futureDate.getFullYear() + 1);

    const futureDateValue = formatDateForInput(futureDate);

    render(<RegistrationPage />);

    await goToStep2();
    fillProfileStep({ birthDate: futureDateValue });

    fireEvent.click(screen.getByRole("button", { name: "Продолжить" }));

    expect(
      screen.getByText("Дата рождения не может быть в будущем"),
    ).toBeInTheDocument();
    expectCurrentStep(2);
  });

  test("переходит на шаг 3 при валидных данных профиля", async () => {
    render(<RegistrationPage />);

    await goToStep3();

    expect(screen.getByLabelText("Название навыка")).toBeInTheDocument();
  });

  test("сохраняет данные при возврате назад между шагами", async () => {
    render(<RegistrationPage />);

    await goToStep3();
    fillSkillStep();

    fireEvent.click(screen.getByRole("button", { name: "Назад" }));

    await waitFor(() => {
      expectCurrentStep(2);
    });

    expect(screen.getByLabelText("Имя")).toHaveValue("Анна");
    expect(screen.getByLabelText("Дата рождения")).toHaveValue("1995-05-12");
    expect(screen.getByLabelText("Пол")).toHaveValue("female");
    expect(screen.getByLabelText("Город")).toHaveValue("moscow");
    expect(
      getMultiSelectValues("Категория навыка, которому хотите научиться"),
    ).toEqual(["languages"]);
    expect(
      getMultiSelectValues("Подкатегория навыка, которому хотите научиться"),
    ).toEqual(["english"]);

    fireEvent.click(screen.getByRole("button", { name: "Назад" }));

    await waitFor(() => {
      expectCurrentStep(1);
    });

    expect(screen.getByLabelText("Email")).toHaveValue("anna@example.com");
    expect(screen.getByLabelText("Пароль")).toHaveValue("password123");

    submitAccountStep();

    await waitFor(() => {
      expectCurrentStep(2);
    });

    fireEvent.click(screen.getByRole("button", { name: "Продолжить" }));

    await waitFor(() => {
      expectCurrentStep(3);
    });

    expect(screen.getByLabelText("Название навыка")).toHaveValue(
      "Портретная фотография",
    );
    expect(screen.getByLabelText("Категория навыка")).toHaveValue("creativity");
    expect(screen.getByLabelText("Подкатегория навыка")).toHaveValue(
      "photography",
    );
    expect(screen.getByLabelText("Описание")).toHaveValue(
      "Покажу, как работать со светом и композицией",
    );
  });

  test("не открывает review без обязательных данных навыка", async () => {
    render(<RegistrationPage />);

    await goToStep3();

    fireEvent.click(
      screen.getByRole("button", { name: "Завершить регистрацию" }),
    );

    expect(screen.getByText("Введите название навыка")).toBeInTheDocument();
    expect(screen.getByText("Выберите категорию навыка")).toBeInTheDocument();
    expect(
      screen.getByText("Выберите подкатегорию навыка"),
    ).toBeInTheDocument();
    expect(screen.getByText("Добавьте описание навыка")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Редактировать" }),
    ).not.toBeInTheDocument();
    expectCurrentStep(3);
  });

  test("показывает review, возвращает на редактирование и затем редиректит в каталог без backend-запроса", async () => {
    render(<RegistrationPage />);

    await goToStep3();
    fillSkillStep();

    fireEvent.click(
      screen.getByRole("button", { name: "Завершить регистрацию" }),
    );

    const reviewDialog = screen.getByRole("dialog");

    expect(
      within(reviewDialog).getByRole("heading", { name: "Ваше предложение" }),
    ).toBeInTheDocument();
    expect(
      within(reviewDialog).getByText("Портретная фотография"),
    ).toBeInTheDocument();
    expect(
      within(reviewDialog).getByText("Творчество и искусство"),
    ).toBeInTheDocument();
    expect(within(reviewDialog).getByText("Фотография")).toBeInTheDocument();
    expect(
      within(reviewDialog).getByText(
        "Покажу, как работать со светом и композицией",
      ),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Редактировать" }));

    await waitFor(() => {
      expectCurrentStep(3);
    });

    expect(screen.getByLabelText("Название навыка")).toHaveValue(
      "Портретная фотография",
    );
    expect(screen.getByLabelText("Категория навыка")).toHaveValue("creativity");
    expect(screen.getByLabelText("Подкатегория навыка")).toHaveValue(
      "photography",
    );
    expect(screen.getByLabelText("Описание")).toHaveValue(
      "Покажу, как работать со светом и композицией",
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Завершить регистрацию" }),
    );

    fireEvent.click(screen.getByRole("button", { name: "Готово" }));

    await waitFor(() => {
      expect(navigateMock).toHaveBeenCalledWith("/", { replace: true });
    });
    expect(buildRegistrationSubmissionPayloadMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
