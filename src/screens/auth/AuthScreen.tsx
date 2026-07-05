/**
 * AuthScreen — Воридшавӣ / Бақайдгирӣ / Меҳмон.
 * Мувофиқи routes/auth.tsx аз лоиҳаи веб.
 *
 * 3 таб: Login, Register, Guest
 * Login: телефон + парол
 * Register: телефон + ном + парол → verification (mock)
 */
import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, Alert, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Text } from '@/components/ui/Text';
import { Card, CardContent } from '@/components/ui/Card';
import { type RootStackParamList } from '@/navigation/routes';
import { colors } from '@/navigation/theme';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

type Tab = 'login' | 'register';

export function AuthScreen() {
  const navigation = useNavigation<Navigation>();
  const { t, lang, setLang } = useLanguage();
  const { signIn, register, continueAsGuest } = useAuth();
  const [tab, setTab] = useState<Tab>('login');
  const [loading, setLoading] = useState(false);

  // Login fields
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  // Register fields
  const [regPhone, setRegPhone] = useState('');
  const [regName, setRegName] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regMethod, setRegMethod] = useState<'whatsapp' | 'telegram'>('whatsapp');
  const [showOtp, setShowOtp] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [sessionId, setSessionId] = useState('');

  const handleLogin = async () => {
    setLoading(true);
    try {
      await signIn(phone, password);
    } catch (e: any) {
      Alert.alert(t('loginFailed'), e?.message || 'Error');
    } finally {
      setLoading(false);
    }
  };

  const startRegister = () => {
    if (!regPhone || !regName || !regPassword) {
      Alert.alert(t('error'), t('fillAllFields'));
      return;
    }
    if (regPassword.length < 6) {
      Alert.alert(t('error'), t('passwordMinError'));
      return;
    }
    setShowOtp(true);
  };

  const handleVerify = async () => {
    setLoading(true);
    try {
      // Дар mock: verification →_registration
      await register({
        phone: regPhone,
        fullName: regName,
        password: regPassword,
        sessionId: sessionId || 'mock-session',
        code: otpCode || '1234',
      });
    } catch (e: any) {
      Alert.alert(t('error'), e?.message || 'Error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-background px-6 pt-12">
      {/* Language switcher */}
      <View className="absolute right-4 top-4 z-10 flex-row items-center gap-2">
        <TouchableOpacity
          onPress={() => setLang(lang === 'tg' ? 'ru' : lang === 'ru' ? 'en' : 'tg')}
          className="rounded-lg border border-border bg-card px-3 py-1.5"
        >
          <Text variant="small">{t('language')}</Text>
        </TouchableOpacity>
      </View>

      {/* Logo */}
      <View className="mb-3 items-center">
        <View className="mb-3 h-24 w-24 items-center justify-center rounded-3xl bg-card shadow-lg">
          <Text className="text-3xl font-bold text-primary">HE</Text>
        </View>
        <Text variant="h2">{t('appName')}</Text>
        <Text variant="muted">{t('tagline')}</Text>
      </View>

      {/* Auth card */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <Card className="flex-1">
          <CardContent>
            {/* Tab switcher */}
            <View className="mb-6 flex-row rounded-xl bg-input p-1">
              {(['login', 'register'] as Tab[]).map((t2) => (
                <TouchableOpacity
                  key={t2}
                  onPress={() => setTab(t2)}
                  className={`flex-1 items-center rounded-lg py-2.5 ${
                    tab === t2 ? 'bg-primary' : 'bg-transparent'
                  }`}
                >
                  <Text
                    className={`text-sm font-semibold ${
                      tab === t2 ? 'text-primary-foreground' : 'text-muted-foreground'
                    }`}
                  >
                    {t2 === 'login' ? t('login') : t('register')}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {tab === 'login' ? (
              // ─── LOGIN ───
              <View className="gap-4">
                <View>
                  <Text variant="label" className="mb-1.5">
                    {t('phone')}
                  </Text>
                  <Input
                    value={phone}
                    onChangeText={setPhone}
                    inputMode="tel"
                    placeholder="+992"
                  />
                </View>
                <View>
                  <Text variant="label" className="mb-1.5">
                    {t('password')}
                  </Text>
                  <Input
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    placeholder="••••••"
                  />
                </View>
                <Button onPress={handleLogin} loading={loading} className="w-full">
                  {t('login')}
                </Button>
                <TouchableOpacity
                  onPress={() => navigation.navigate('ResetPassword')}
                  className="items-center"
                >
                  <Text variant="small" className="underline">
                    {t('forgotPassword')}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : !showOtp ? (
              // ─── REGISTER — Step 1 ───
              <View className="gap-4">
                <View>
                  <Text variant="label" className="mb-1.5">
                    {t('phone')}
                  </Text>
                  <Input
                    value={regPhone}
                    onChangeText={(v) => { setRegPhone(v); setShowOtp(false); }}
                    inputMode="tel"
                    placeholder="+992"
                  />
                </View>
                <View>
                  <Text variant="label" className="mb-1.5">
                    {t('fullName')}
                  </Text>
                  <Input
                    value={regName}
                    onChangeText={(v) => { setRegName(v); setShowOtp(false); }}
                  />
                </View>
                <View>
                  <Text variant="label" className="mb-1.5">
                    {t('password')}
                  </Text>
                  <Input
                    value={regPassword}
                    onChangeText={(v) => { setRegPassword(v); setShowOtp(false); }}
                    secureTextEntry
                    placeholder="••••••"
                  />
                </View>

                {/* Verification method */}
                <View>
                  <Text variant="label" className="mb-2">
                    {t('verifyMethod')}
                  </Text>
                  <View className="flex-row gap-4">
                    {(['whatsapp', 'telegram'] as const).map((m) => (
                      <TouchableOpacity
                        key={m}
                        onPress={() => setRegMethod(m)}
                        className="flex-row items-center gap-2"
                      >
                        <View
                          className={`h-5 w-5 rounded-full border-2 items-center justify-center ${
                            regMethod === m ? 'border-primary' : 'border-muted-foreground'
                          }`}
                        >
                          {regMethod === m && (
                            <View className="h-2.5 w-2.5 rounded-full bg-primary" />
                          )}
                        </View>
                        <Text variant="body">
                          {m === 'whatsapp' ? t('viaWhatsapp') : t('viaTelegram')}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <Button onPress={startRegister} className="w-full">
                  {t('continue')}
                </Button>
              </View>
            ) : (
              // ─── REGISTER — Step 2 (OTP) ───
              <View className="gap-4">
                <Text variant="body" className="text-center">
                  {regMethod === 'telegram'
                    ? t('enterCodeFromTelegram')
                    : t('enter4DigitCode')}
                </Text>
                <Input
                  value={otpCode}
                  onChangeText={setOtpCode}
                  inputMode="numeric"
                  maxLength={6}
                  className="text-center text-2xl font-bold"
                  placeholder="••••"
                />
                <Button onPress={handleVerify} loading={loading} className="w-full">
                  {t('verify')}
                </Button>
              </View>
            )}

            {/* Divider */}
            <View className="mt-6 flex-row items-center gap-3">
              <View className="h-px flex-1 bg-border" />
              <Text variant="small" className="text-muted-foreground">
                ё
              </Text>
              <View className="h-px flex-1 bg-border" />
            </View>

            {/* Guest */}
            <Button
              variant="outline"
              onPress={continueAsGuest}
              className="mt-4 w-full"
            >
              {t('guest')}
            </Button>
          </CardContent>
        </Card>
      </ScrollView>
    </View>
  );
}
