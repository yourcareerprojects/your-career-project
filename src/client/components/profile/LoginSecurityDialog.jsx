import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import axios from 'axios';
import LoginSecuritySection from './LoginSecuritySection';
import { useAuth } from '../../contexts/AuthContext';

/**
 * Login & Security dialog. Loads account details when opened and keeps the
 * signed-in email in sync after a change.
 */
const LoginSecurityDialog = ({ open, onClose }) => {
  const { t } = useTranslation('onboarding');
  const { user, updateUser } = useAuth();
  const [loginSecurity, setLoginSecurity] = useState({
    data: null,
    loading: false,
    error: null,
  });

  const fetchLoginSecurity = useCallback(async () => {
    try {
      setLoginSecurity((prev) => ({ ...prev, loading: true, error: null }));
      const res = await axios.get('/api/auth/login-security');
      setLoginSecurity({
        data: res.data,
        loading: false,
        error: null,
      });
    } catch (err) {
      setLoginSecurity({
        data: null,
        loading: false,
        error: err.response?.data?.error || t('profilePage.loginSecurity.loadFailed'),
      });
    }
  }, [t]);

  useEffect(() => {
    if (!open) return undefined;
    fetchLoginSecurity();
    return undefined;
  }, [open, fetchLoginSecurity]);

  useEffect(() => {
    if (loginSecurity?.data?.email && loginSecurity.data.email !== user?.email) {
      updateUser({ email: loginSecurity.data.email });
    }
  }, [loginSecurity?.data?.email, user?.email, updateUser]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      scroll="paper"
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <LockIcon color="primary" />
        {t('profilePage.loginSecurity.title')}
      </DialogTitle>
      <DialogContent dividers>
        <LoginSecuritySection
          layout="dialog"
          loginSecurity={loginSecurity.data}
          loading={loginSecurity.loading}
          error={loginSecurity.error}
          onRefresh={fetchLoginSecurity}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{t('profilePage.actions.close')}</Button>
      </DialogActions>
    </Dialog>
  );
};

export default LoginSecurityDialog;
