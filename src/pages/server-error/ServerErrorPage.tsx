import { useNavigate } from 'react-router-dom';
import { ErrorPage } from '@widgets/error-page';
import ServerErrorImage from '@shared/assets/images/500-error.svg?react';

export const ServerError = () => {
  const navigate = useNavigate();

  return (
    <ErrorPage
      image={<ServerErrorImage />}
      title="На сервере произошла ошибка"
      description="Попробуйте позже или вернитесь на главную страницу"
      onHomeClick={() => navigate('/')}
      onReportClick={() => console.log('report error')}
    />
  );
};