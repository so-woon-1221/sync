'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getErrorCode } from '@/features/auth/auth-error';

export const signUp = async ({
  email,
  password,
  nickname,
}: {
  email: string;
  password: string;
  nickname: string;
}) => {
  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        nickname,
      },
    },
  });

  if (error) {
    const code = getErrorCode(error);

    redirect(`/login?error=${encodeURIComponent(code ?? error.message)}`);
  }

  redirect('/');
};

export const login = async (email: string, password: string) => {
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    const code = getErrorCode(error);

    redirect(`/login?error=${encodeURIComponent(code ?? error.message)}`);
  }

  redirect('/');
};
