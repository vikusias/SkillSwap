import NotFoundImage from "@shared/assets/images/404-error.svg?react";
import { ErrorPage } from "@widgets/error-page/ErrorPage";
import { useNavigate } from "react-router-dom";

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <ErrorPage
      image={<NotFoundImage />}
      title="Страница не найдена"
      description="К сожалению, эта страница недоступна. Вернитесь на главную страницу или попробуйте позже"
      onHomeClick={() => navigate("/")}
      onReportClick={() => console.log("report error")}
    />
  );
};
