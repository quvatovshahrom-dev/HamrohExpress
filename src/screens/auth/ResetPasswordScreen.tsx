/**
 * ResetPasswordScreen — барқарорсозии парол.
 * Мувофиқи routes/reset-password.tsx аз лоиҳаи веб.
 */
import React, { useState } from 'react';
import { View, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ArrowLeft } from 'lucide-react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import { api } from '@/services';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Text } from '@/components/ui/Text';
import { Card, CardContent } from '@/components/ui/Card';
import { type RootStackParamList } from '@/navigation/routes';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export function ResetPasswordScreen() {
  const navigation = useNavigation<Navigation>();
  const { t } = useLanguage();
  const [phone, setPhone] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    if (!phone || !newPassword) {
      Alert.alert(t('error'), t('fillAllFields'));
      return;
    }
    if (newPassword.length < 6) {
      Alert.alert(t('error'), t('passwordMinError'));
      return;
    }
    setLoading(true);
    try {
      await api.auth.resetPassword(phone, newPassword);
      Alert.alert(t('passwordUpdated'), t('passwordUpdatedLogin'), [
        { text: t('backToLogin'), onPress: () => navigation.goBack() },
      ]);
    } catch (e: any) {
      Alert.alert(t('error'), e?.message || 'Error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-background px-6 pt-12">
      <TouchableOpacity onPress={() => navigation.goBack()} className="mb-6">
        <ArrowLeft size={24} color="#F6F7F8" />
      </TouchableOpacity>

      <Text variant="h2" className="mb-2">
        {t('resetPasswordTitle')}
      </Text>
      <Text variant="muted" className="mb-6">
        {t('enterPhonePlease')}
      </Text>

      <Card>
        <CardContent>
          <View className="gap-4">
            <View>
              <Text variant="label" className="mb-1.5">
                {t('phone')}
              </Text>
              <Input value={phone} onChangeText={setPhone} inputMode="tel" placeholder="+992" />
            </View>
            <View>
              <Text variant="label" className="mb-1.5">
                {t('newPassword')}
              </Text>
              <Input value={newPassword} onChangeText={setNewPassword} secureTextEntry placeholder="••••••" />
            </View>
            <Button onPress={handleReset} loading={loading} className="w-full">
              {t('submit')}
            </Button>
          </View>
        </CardContent>
      </Card>
    </View>
  );
}
