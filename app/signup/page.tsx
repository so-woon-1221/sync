'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Eye, EyeOff, Lock, Mail, Palette, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { CommonModal } from '@/components/common/common-modal';
import { useModal } from '@/hooks/use-modal';

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const { modalState, closeModal, showError, showSuccess } = useModal();

  const passwordRequirements = [
    { label: '8자 이상', met: formData.password.length >= 8 },
    { label: '영문 포함', met: /[a-zA-Z]/.test(formData.password) },
    { label: '숫자 포함', met: /[0-9]/.test(formData.password) },
    {
      label: '특수문자 포함',
      met: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password),
    },
  ];

  const isPasswordValid = passwordRequirements.every((req) => req.met);
  const doPasswordsMatch =
    formData.password === formData.confirmPassword &&
    formData.confirmPassword.length > 0;

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      showError('입력 오류', '모든 필수 항목을 입력해주세요.');
      return;
    }

    if (!isPasswordValid) {
      showError('비밀번호 오류', '비밀번호 요구사항을 모두 충족해주세요.');
      return;
    }

    if (!doPasswordsMatch) {
      showError('비밀번호 오류', '비밀번호가 일치하지 않습니다.');
      return;
    }

    if (!formData.agreeTerms) {
      showError('약관 동의 필요', '서비스 이용약관에 동의해주세요.');
      return;
    }

    setIsLoading(true);

    // TODO: Supabase 회원가입 구현
    setTimeout(() => {
      setIsLoading(false);
      showSuccess(
        '회원가입 안내',
        'Supabase 연동이 필요합니다. 연동 후 회원가입이 가능합니다.'
      );
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-card via-secondary to-card p-12 flex-col justify-between relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-64 h-64 border border-primary rounded-full" />
          <div className="absolute bottom-40 right-20 w-96 h-96 border border-primary rounded-full" />
          <div className="absolute top-1/2 left-1/3 w-48 h-48 border border-primary rounded-full" />
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <Palette className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">Sync</span>
          </Link>
        </div>

        {/* Main content */}
        <div className="relative z-10 space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-4 leading-tight text-balance">
              지금 바로
              <br />
              아티스트가 되세요
            </h1>
            <p className="text-lg text-muted-foreground max-w-md">
              무료로 가입하고 전 세계 크리에이터들과 함께 당신의 작품을
              공유하세요.
            </p>
          </div>

          {/* Benefits */}
          <div className="space-y-4">
            {[
              '무제한 작품 업로드',
              '아티스트 네트워크',
              '실시간 피드백과 협업',
              '포트폴리오 관리 도구',
            ].map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <p className="text-sm text-muted-foreground">
            2024 Artfolio. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right - Signup Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-6">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-6">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Palette className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Sync</span>
            </Link>
          </div>

          {/* Header */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-foreground">회원가입</h2>
            <p className="mt-2 text-muted-foreground">
              새 계정을 만들고 시작하세요
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSignup} className="space-y-5">
            <div className="space-y-4">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name">이름 (닉네임)</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="아티스트 이름"
                    className="pl-10 h-12 bg-secondary border-border"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">이메일</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    className="pl-10 h-12 bg-secondary border-border"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password">비밀번호</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="비밀번호를 입력하세요"
                    className="pl-10 pr-10 h-12 bg-secondary border-border"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {/* Password requirements */}
                {formData.password && (
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {passwordRequirements.map((req) => (
                      <div
                        key={req.label}
                        className={cn(
                          'flex items-center gap-1.5 text-xs',
                          req.met ? 'text-primary' : 'text-muted-foreground'
                        )}
                      >
                        <div
                          className={cn(
                            'w-4 h-4 rounded-full flex items-center justify-center',
                            req.met ? 'bg-primary/20' : 'bg-secondary'
                          )}
                        >
                          {req.met && <Check className="w-3 h-3" />}
                        </div>
                        {req.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">비밀번호 확인</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="비밀번호를 다시 입력하세요"
                    className={cn(
                      'pl-10 pr-10 h-12 bg-secondary border-border',
                      formData.confirmPassword &&
                        (doPasswordsMatch
                          ? 'border-primary'
                          : 'border-destructive')
                    )}
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        confirmPassword: e.target.value,
                      })
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {formData.confirmPassword && !doPasswordsMatch && (
                  <p className="text-xs text-destructive">
                    비밀번호가 일치하지 않습니다
                  </p>
                )}
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start space-x-2">
              <Checkbox
                id="terms"
                checked={formData.agreeTerms}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, agreeTerms: checked as boolean })
                }
                className="mt-0.5"
              />
              <Label
                htmlFor="terms"
                className="text-sm text-muted-foreground cursor-pointer leading-relaxed"
              >
                <Link href="/terms" className="text-primary hover:underline">
                  서비스 이용약관
                </Link>
                과{' '}
                <Link href="/privacy" className="text-primary hover:underline">
                  개인정보 처리방침
                </Link>
                에 동의합니다
              </Label>
            </div>

            {/* Signup Button */}
            <Button
              type="submit"
              className="w-full h-12 text-base font-medium"
              disabled={isLoading}
            >
              {isLoading ? '가입 처리 중...' : '회원가입'}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-background text-muted-foreground">
                또는
              </span>
            </div>
          </div>

          {/* Social Signup */}
          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              className="h-12 gap-2 bg-transparent"
              onClick={() =>
                showError(
                  '소셜 가입',
                  'Supabase 연동 후 소셜 가입을 사용할 수 있습니다.'
                )
              }
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </Button>
          </div>

          {/* Login link */}
          <div className="text-center pt-4 border-t border-border">
            <p className="text-muted-foreground">
              이미 계정이 있으신가요?{' '}
              <Link
                href="/login"
                className="text-primary font-medium hover:underline"
              >
                로그인
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Common Modal */}
      <CommonModal {...modalState} onClose={closeModal} />
    </div>
  );
}
