'use client';

import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useMemo, useState } from 'react';
import { login, signUp } from '@/features/auth/auth';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { getErrorMessage } from '@/features/auth/auth-error';
import { CommonModal } from '@/components/common/common-modal';

const Page = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const searchParams = useSearchParams();
  const error = searchParams.get('error');
  const isOpen = useMemo(() => !!error, [error]);
  const message = useMemo(() => {
    if (error) {
      return getErrorMessage(error);
    }
    return '';
  }, [error]);
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className={'flex flex-col'}>
      <Field>
        <FieldLabel htmlFor={'email'}>ID</FieldLabel>
        <Input
          id={'email'}
          type={'email'}
          placeholder={'Enter your email'}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor={'password'}>Password</FieldLabel>
        <Input
          id={'password'}
          type={'password'}
          placeholder={'Enter your password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </Field>
      <div className={'grid grid-cols-2 gap-2.5'}>
        <Button
          onClick={async () => {
            await login(email, password);
          }}
        >
          Login
        </Button>
        <Button
          onClick={async () => {
            await signUp(email, password);
          }}
        >
          Sign Up
        </Button>
      </div>
      <CommonModal
        isOpen={isOpen}
        onClose={() => {
          const params = new URLSearchParams(searchParams);
          params.delete('error');
          router.replace(
            `${pathname}${params.toString() ? '?' + params.toString() : ''}`
          );
        }}
        title={'오류'}
        message={message}
      />
    </div>
  );
};

export default Page;
