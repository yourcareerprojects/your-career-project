import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

/**
 * Global Navigation Guard Context
 * Provides application-wide navigation protection for unsaved changes
 */
const NavigationGuardContext = createContext();

export const useNavigationGuardContext = () => {
  const context = useContext(NavigationGuardContext);
  if (!context) {
    throw new Error('useNavigationGuardContext must be used within a NavigationGuardProvider');
  }
  return context;
};

export const NavigationGuardProvider = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const locationRef = useRef(location);
  locationRef.current = location;
  const historyIdxRef = useRef(window.history.state?.idx ?? 0);
  const suppressPopRef = useRef(false);
  const ignorePopCountRef = useRef(0);
  const revertingRef = useRef(false);
  
  // State for global navigation guard
  const [showConfirmationDialog, setShowConfirmationDialog] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState(null);
  const [isBlocking, setIsBlocking] = useState(false);
  const dialogOpenRef = useRef(false);
  dialogOpenRef.current = showConfirmationDialog;
  
  // Registry of components that have unsaved changes
  const [registeredGuards, setRegisteredGuards] = useState(new Map());
  const registeredGuardsRef = useRef(new Map());
  
  // Update ref when state changes
  useEffect(() => {
    registeredGuardsRef.current = registeredGuards;
  }, [registeredGuards]);

  /**
   * Register a component as having unsaved changes
   * @param {string} componentId - Unique identifier for the component
   * @param {Object} guardConfig - Configuration for the guard
   */
  const registerGuard = useCallback((componentId, guardConfig) => {
    setRegisteredGuards(prev => {
      const newMap = new Map(prev);
      newMap.set(componentId, {
        ...guardConfig,
        registeredAt: Date.now()
      });
      return newMap;
    });
  }, []);

  /**
   * Unregister a component's guard
   * @param {string} componentId - Unique identifier for the component
   */
  const unregisterGuard = useCallback((componentId) => {
    setRegisteredGuards(prev => {
      const newMap = new Map(prev);
      newMap.delete(componentId);
      return newMap;
    });
  }, []);

  /**
   * Check if any registered guards are active
   */
  const hasActiveGuards = useCallback(() => {
    const guards = registeredGuardsRef.current;
    for (const [componentId, guardConfig] of guards) {
      if (guardConfig.enabled && guardConfig.hasUnsavedChanges) {
        return { componentId, guardConfig };
      }
    }
    return null;
  }, []);

  /**
   * Global guarded navigate function
   */
  const guardedNavigate = useCallback((to, options = {}) => {
    console.log('🛡️ Global Navigation Guard Check:', {
      targetPath: to,
      currentPath: location.pathname,
      registeredGuards: Array.from(registeredGuardsRef.current.keys())
    });

    // Check if we're navigating to the same page (should be allowed)
    const currentPath = location.pathname;
    const rawTarget = typeof to === 'string' ? to : to?.pathname || '';
    const targetPath = String(rawTarget).split('?')[0];
    
    if (currentPath === targetPath) {
      console.log('✅ Navigation allowed - same page');
      return navigate(to, options);
    }

    // Check for active guards
    const activeGuard = hasActiveGuards();
    
    if (!activeGuard) {
      // No active guards, proceed with navigation
      console.log('✅ Navigation allowed - no active guards');
      return navigate(to, options);
    }

    // In-flow role detail pages (session-backed) should not require confirming "leave simulation".
    // Evaluation progress is persisted on the simulation results screen separately.
    const normalizedTarget = (typeof targetPath === 'string' ? targetPath : String(targetPath || '')).split('?')[0];
    const isSimulationRoleDetail =
      normalizedTarget.startsWith('/simulation/result/') ||
      /^\/saved-simulation\/[^/]+\/career-step\//.test(normalizedTarget);
    if (isSimulationRoleDetail) {
      console.log('✅ Navigation allowed - simulation role detail (guard bypass)');
      return navigate(to, options);
    }

    // Block navigation and show confirmation dialog
    console.log('🚫 Navigation blocked - showing confirmation dialog', {
      componentId: activeGuard.componentId,
      guardConfig: activeGuard.guardConfig
    });
    
    setPendingNavigation({ to, options });
    setShowConfirmationDialog(true);
    setIsBlocking(true);
    
    // Don't call navigate - the dialog will handle it
    return;
  }, [navigate, location.pathname, hasActiveGuards]);

  const finishNavigation = useCallback((pending) => {
    if (!pending) return;
    setIsBlocking(false);
    setShowConfirmationDialog(false);
    setPendingNavigation(null);

    if (pending.viaHistory && typeof pending.historyDelta === 'number' && pending.historyDelta !== 0) {
      suppressPopRef.current = true;
      window.history.go(pending.historyDelta);
      return;
    }

    navigate(pending.to, pending.options);
  }, [navigate]);

  /**
   * Leave without writing the edits (discard when the guard provides it).
   */
  const confirmNavigation = useCallback(async () => {
    const pending = pendingNavigation;
    if (!pending) return;
    const activeGuard = hasActiveGuards();
    if (activeGuard?.guardConfig.onDiscard) {
      try {
        await activeGuard.guardConfig.onDiscard();
      } catch (error) {
        console.error('Error discarding changes:', error);
        return;
      }
    }
    finishNavigation(pending);
  }, [pendingNavigation, hasActiveGuards, finishNavigation]);

  /**
   * Cancel navigation and stay on current page
   */
  const cancelNavigation = useCallback(() => {
    // Reset blocking state
    setIsBlocking(false);
    
    // Close dialog and clear pending navigation
    setShowConfirmationDialog(false);
    setPendingNavigation(null);
  }, []);

  /**
   * Save changes and then navigate
   */
  const saveAndNavigate = useCallback(async () => {
    const pending = pendingNavigation;
    if (!pending) return;
    const activeGuard = hasActiveGuards();

    if (activeGuard && activeGuard.guardConfig.onSave && typeof activeGuard.guardConfig.onSave === 'function') {
      try {
        await activeGuard.guardConfig.onSave();
      } catch (error) {
        console.error('Error saving changes:', error);
        return;
      }
    }
    finishNavigation(pending);
  }, [pendingNavigation, hasActiveGuards, finishNavigation]);

  const saveCopyAndNavigate = useCallback(async () => {
    const pending = pendingNavigation;
    if (!pending) return;
    const activeGuard = hasActiveGuards();
    if (activeGuard?.guardConfig.onSaveCopy) {
      try {
        await activeGuard.guardConfig.onSaveCopy();
      } catch (error) {
        console.error('Error saving a copy:', error);
        return;
      }
    }
    finishNavigation(pending);
  }, [pendingNavigation, hasActiveGuards, finishNavigation]);

  // Get the current active guard's configuration for the dialog
  const getDialogConfig = useCallback(() => {
    const activeGuard = hasActiveGuards();
    
    if (!activeGuard) {
      return {
        open: false,
        title: 'Unsaved Changes Detected',
        message: 'You have unsaved changes. Are you sure you want to leave?',
        confirmText: 'Leave Anyway',
        cancelText: 'Stay on Page',
        saveText: 'Save Changes',
        showSaveOption: false,
        showSaveCopyOption: false,
        saveCopyText: 'Save as copy',
        copyName: '',
        copyNameLabel: '',
        copyNameHint: '',
        saveCopyDisabled: false,
        confirmColor: 'error',
        confirmVariant: 'contained',
        errorText: '',
        changeSummary: null,
        loading: false,
        onConfirm: confirmNavigation,
        onCancel: cancelNavigation,
        onSave: saveAndNavigate,
        onSaveCopy: saveCopyAndNavigate,
        onCopyNameChange: undefined,
      };
    }

    const { guardConfig } = activeGuard;
    
    return {
      open: showConfirmationDialog,
      title: guardConfig.title || 'Unsaved Changes Detected',
      message: guardConfig.message || 'You have unsaved changes. Are you sure you want to leave?',
      confirmText: guardConfig.confirmText || 'Leave Anyway',
      cancelText: guardConfig.cancelText || 'Stay on Page',
      saveText: guardConfig.saveText || 'Save Changes',
      showSaveOption: guardConfig.showSaveOption || false,
      showSaveCopyOption: guardConfig.showSaveCopyOption || false,
      saveCopyText: guardConfig.saveCopyText || 'Save as copy',
      copyName: guardConfig.copyName || '',
      copyNameLabel: guardConfig.copyNameLabel || '',
      copyNameHint: guardConfig.copyNameHint || '',
      saveCopyDisabled: Boolean(guardConfig.saveCopyDisabled),
      confirmColor: guardConfig.confirmColor || 'error',
      confirmVariant: guardConfig.confirmVariant || 'contained',
      errorText: guardConfig.errorText || '',
      changeSummary: guardConfig.changeSummary || null,
      loading: guardConfig.loading || false,
      onConfirm: confirmNavigation,
      onCancel: cancelNavigation,
      onSave: saveAndNavigate,
      onSaveCopy: saveCopyAndNavigate,
      onCopyNameChange: guardConfig.onCopyNameChange,
    };
  }, [
    showConfirmationDialog,
    hasActiveGuards,
    confirmNavigation,
    cancelNavigation,
    saveAndNavigate,
    saveCopyAndNavigate,
  ]);

  const guardedNavigateRef = useRef(guardedNavigate);
  guardedNavigateRef.current = guardedNavigate;

  useEffect(() => {
    if (revertingRef.current) return;
    historyIdxRef.current = window.history.state?.idx ?? historyIdxRef.current;
  }, [location]);

  useEffect(() => {
    const onPopState = () => {
      if (suppressPopRef.current) {
        suppressPopRef.current = false;
        historyIdxRef.current = window.history.state?.idx ?? historyIdxRef.current;
        return;
      }
      if (ignorePopCountRef.current > 0) {
        ignorePopCountRef.current -= 1;
        revertingRef.current = false;
        historyIdxRef.current = window.history.state?.idx ?? historyIdxRef.current;
        return;
      }
      if (!hasActiveGuards()) return;

      const attempted = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      const stay = locationRef.current;
      const stayUrl = `${stay.pathname}${stay.search}${stay.hash}`;
      if (!attempted || attempted === stayUrl) return;

      const destIdx = window.history.state?.idx;
      const originIdx = historyIdxRef.current;
      const delta = (
        typeof destIdx === 'number' && typeof originIdx === 'number'
          ? destIdx - originIdx
          : -1
      );
      if (delta === 0) return;

      revertingRef.current = true;
      ignorePopCountRef.current += 1;
      window.history.go(-delta);
      setPendingNavigation({
        to: attempted,
        options: {},
        viaHistory: true,
        historyDelta: delta,
      });
      setShowConfirmationDialog(true);
      setIsBlocking(true);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [hasActiveGuards]);

  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target?.closest?.('a[href]');
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;
      let url;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      const next = `${url.pathname}${url.search}${url.hash}`;
      const stay = locationRef.current;
      const current = `${stay.pathname}${stay.search}${stay.hash}`;
      if (next === current || !hasActiveGuards()) return;
      event.preventDefault();
      event.stopPropagation();
      if (dialogOpenRef.current) return;
      guardedNavigateRef.current(next);
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [hasActiveGuards]);

  const contextValue = {
    registerGuard,
    unregisterGuard,
    guardedNavigate,
    hasActiveGuards,
    getDialogConfig,
    isBlocking
  };

  return (
    <NavigationGuardContext.Provider value={contextValue}>
      {children}
    </NavigationGuardContext.Provider>
  );
};

export default NavigationGuardContext;
