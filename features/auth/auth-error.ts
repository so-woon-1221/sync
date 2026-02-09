import { AuthError } from '@supabase/auth-js';

export const getErrorMessage = (code: string) => {
  switch (code) {
    case 'weak_password': {
      return '비밀번호는 최소 8자 이상이며, 영어 소문자, 대문자, 숫자, 특수문자를 포함해야 합니다.';
    }
    case 'already_exists': {
      return '이미 사용 중인 이메일 주소입니다.';
    }
    case 'not_found': {
      return '이메일 또는 비밀번호가 올바르지 않습니다.';
    }
    case 'email_address_invalid': {
      return '유효한 이메일 주소를 입력해주세요.';
    }
    case 'email_not_confirmed': {
      return '이메일 인증이 완료되지 않았습니다. 이메일을 확인해주세요.';
    }
    case 'validation_failed': {
      return '입력한 정보가 올바르지 않습니다. 다시 확인해주세요.';
    }
    case 'over_request_rate_limit': {
      return '요청이 너무 많습니다. 잠시 후 다시 시도해주세요.';
    }
    case 'over_email_send_rate_limit': {
      return '이메일 전송 요청이 너무 많습니다. 잠시 후 다시 시도해주세요.';
    }
    default: {
      return '알 수 없는 오류가 발생했습니다. 잠시 후 다시 시도해주세요.';
    }
  }
};

export const getErrorCode = (error: AuthError) => {
  switch (error.code) {
    case 'weak_password': {
      return 'weak_password';
    }
    case 'email_exists':
    case 'identity_already_exists':
    case 'user_already_exists': {
      return 'already_exists';
    }
    case 'invalid_credentials':
    case 'user_not_found': {
      return 'not_found';
    }
    case 'email_address_invalid': {
      return 'email_address_invalid';
    }
    case 'email_not_confirmed': {
      return 'email_not_confirmed';
    }
    case 'validation_failed': {
      return 'validation_failed';
    }
    case 'over_request_rate_limit': {
      return 'over_request_rate_limit';
    }
    case 'over_email_send_rate_limit': {
      return 'over_email_send_rate_limit';
    }
    default: {
      return null;
    }
  }
};
