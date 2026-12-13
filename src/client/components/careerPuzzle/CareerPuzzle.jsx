import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Slide,
  Snackbar,
  TextField,
  useMediaQuery,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import PuzzleCanvas from './PuzzleCanvas';
import { PROFILE_SIDE_GUTTER } from './puzzlePieceShape';
import PuzzlePiece from './PuzzlePiece';
import PuzzleConnector from './PuzzleConnector';
import NextStepSelector from './NextStepSelector';
import { usePuzzlePhoneLayout, usePuzzleSheetHistory } from './PuzzleDomainFilter';
import PathManager, { PATH_DESKTOP_BUTTON_SX } from './PathManager';
import PuzzlePieceEditDialog from './PuzzlePieceEditDialog';
import SchoolCredentialDialog from './SchoolCredentialDialog';
import { credentialPromptNeeded } from '../../../constants/studyCredentials';
import {
  PUZZLE_CATEGORIES,
  getPreferredNextCategory,
} from '../../../constants/puzzleCategories';
import { fieldContextForNodes, nodesBeforeStep } from '../../../constants/apprenticeshipFields';
import { lookupCatalogItem } from '../../hooks/useCatalogSearch';
import PuzzlePieceDetailDialog, {
  pieceFallbackFromPathNode,
} from './PuzzlePieceDetailDialog';
import {
  useCareerPuzzleQuery,
  usePuzzleNextStepsQuery,
  usePuzzlePieceSearchQuery,
  useAppendPuzzlePieceMutation,
  useUndoPuzzleTipMutation,
  useSavePuzzlePathAndResetMutation,
  useUpdatePuzzlePathNodeMutation,
  useAppendLockedPuzzleNodeMutation,
  useDeleteLockedPuzzleNodeMutation,
  useBeginPuzzleEditSessionMutation,
  useCommitPuzzleEditSessionMutation,
  useDiscardPuzzleEditSessionMutation,
  useSetPuzzleJobSaveMutation,
  deriveCareerPathTitle,
  localizedPuzzleText,
} from '../../hooks/useCareerPuzzleQueries';
import { queryClient } from '../../queryClient';
import { isPuzzleItemSaved, puzzleSaveKey, puzzleSaveTarget } from '../../utils/puzzleJobSaves';
import { PUZZLE_JOB_OVERVIEW_LIMIT } from '../../../constants/puzzleJobOverview';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import { listIndustryOptions } from '../../../constants/industries';
import useConfirmationDialog from '../../hooks/useConfirmationDialog';
import ConfirmationDialog from '../common/ConfirmationDialog';
import { useNavigationGuardContext } from '../../contexts/NavigationGuardContext';

const AddStepSheetTransition = React.forwardRef(function AddStepSheetTransition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

/**
 * Career Puzzle workspace: spine + next-step choices.
 * @param {{ pathId?: string|null, mode?: 'draft'|'saved' }} props
 */
export default function CareerPuzzle({ pathId: pathIdProp = null, mode = 'draft' } = {}) {
  const { t } = useTranslation(['dashboard', 'onboarding']);
  const isSavedMode = mode === 'saved';
  const phoneLayout = usePuzzlePhoneLayout();
  const wideLayout = useMediaQuery('(min-width:900px)', { noSsr: true });
  // A phone, including sideways, and any window narrow enough that the
  // catalog would sit under the path. The green tile opens the sheet there.
  // A wide desktop keeps the next-step column, even when it has a touch screen.
  const sheetLayout = phoneLayout || !wideLayout;
  const [selectorOpen, setSelectorOpen] = useState(!sheetLayout);
  usePuzzleSheetHistory(sheetLayout && selectorOpen, () => setSelectorOpen(false));

  useEffect(() => {
    setSelectorOpen(!sheetLayout);
  }, [sheetLayout]);
  const [editingNode, setEditingNode] = useState(null);
  const [credentialPrompt, setCredentialPrompt] = useState(null);
  const [creatingLocked, setCreatingLocked] = useState(false);
  const [detailNode, setDetailNode] = useState(null);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [pathName, setPathName] = useState('');
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
    linkTo: null,
    linkLabel: null,
  });
  const [copyDialogOpen, setCopyDialogOpen] = useState(false);
  const [copyName, setCopyName] = useState('');
  const [copyNameTouched, setCopyNameTouched] = useState(false);
  const [leaveError, setLeaveError] = useState('');
  const [sessionError, setSessionError] = useState(null);
  const { dialogState, openDialog, handleConfirm, handleCancel } =
    useConfirmationDialog();
  const { registerGuard, unregisterGuard } = useNavigationGuardContext();
  const beginRequestedRef = useRef(false);
  const suspendBeginRef = useRef(false);

  const puzzleQuery = useCareerPuzzleQuery();
  const puzzle = puzzleQuery.data;
  const coolMutation = useSetPuzzleJobSaveMutation();
  const saves = Array.isArray(puzzle?.saves) ? puzzle.saves : [];
  const coolPendingKey = coolMutation.isLoading
    ? puzzleSaveKey(coolMutation.variables?.entityType, coolMutation.variables?.entityId)
    : '';

  const handleToggleCool = (source) => {
    const target = puzzleSaveTarget(source);
    if (!target) return;
    const selected = isPuzzleItemSaved(saves, target);
    coolMutation.mutate(
      {
        ...target,
        saved: !selected,
        fromRanking: false,
        title: source?.title || source?.snapshot?.title || source?.piece?.title,
        category: source?.category || source?.snapshot?.category || source?.piece?.category,
        degreeLevel: source?.degreeLevel || source?.piece?.degreeLevel || null,
        careerPathId: source?.careerPathId || source?.piece?.careerPathId || null,
      },
      {
        onError: (error) => {
          const limitReached = error?.code === 'OVERVIEW_LIMIT';
          setSnackbar({
            open: true,
            message: limitReached
              ? t('simulation.addToPuzzleJob.limitReached', { limit: PUZZLE_JOB_OVERVIEW_LIMIT })
              : (error?.message || t('careerPuzzle.coolSaveFailed')),
            severity: 'error',
            linkTo: null,
          });
        },
      }
    );
  };
  const detailTarget = puzzleSaveTarget(detailNode);
  const detailCoolKey = detailTarget
    ? puzzleSaveKey(detailTarget.entityType, detailTarget.entityId)
    : '';
  const sourcePath = useMemo(() => {
    if (!puzzle || !pathIdProp) return null;
    return (puzzle.paths || []).find((p) => p.pathId === pathIdProp) || null;
  }, [puzzle, pathIdProp]);
  const editSession = useMemo(() => {
    if (!isSavedMode || !puzzle || !pathIdProp) return null;
    return (puzzle.paths || []).find((p) => p.editSourcePathId === pathIdProp) || null;
  }, [isSavedMode, puzzle, pathIdProp]);
  const workingPath = useMemo(() => {
    if (!puzzle) return null;
    if (isSavedMode) return editSession;
    if (pathIdProp) return sourcePath;
    return puzzle.activePath || null;
  }, [puzzle, isSavedMode, editSession, pathIdProp, sourcePath]);
  const pathId = workingPath?.pathId || null;
  const hasUnsavedChanges = Boolean(isSavedMode && editSession?.hasUnsavedChanges);
  const [nextStepPages, setNextStepPages] = useState({});
  const [searchInput, setSearchInput] = useState('');
  const [searchCategory, setSearchCategory] = useState('');
  const [searchDomain, setSearchDomain] = useState('');
  const [domainOffset, setDomainOffset] = useState(0);
  const [debouncedSearch, setDebouncedSearch] = useState({ query: '', category: '' });
  const [searchMatchCategories, setSearchMatchCategories] = useState({
    query: '',
    domain: '',
    categories: [],
  });
  const nextStepAnchor = [
    pathId || '',
    workingPath?.tipInstanceId || '',
    workingPath?.gapBeforeInstanceId || '',
    workingPath?.gapAfterInstanceId || '',
  ].join(':');

  useEffect(() => {
    setNextStepPages({});
    setSearchInput('');
    setSearchCategory('');
    setSearchDomain('');
    setDomainOffset(0);
    setDebouncedSearch({ query: '', category: '' });
    setSearchMatchCategories({ query: '', domain: '', categories: [] });
  }, [nextStepAnchor]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch({
        query: searchInput.trim(),
        category: searchCategory,
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput, searchCategory]);

  const domainBrowse = Boolean(searchDomain);
  const pieceSearchQuery = usePuzzlePieceSearchQuery(pathId, {
    q: debouncedSearch.query.length >= 2 ? debouncedSearch.query : '',
    category: debouncedSearch.category || (domainBrowse ? 'occupation' : ''),
    domain: searchDomain,
    offset: domainOffset,
    pathShape: nextStepAnchor,
    enabled: (
      Boolean(debouncedSearch.category || domainBrowse)
      && (debouncedSearch.query.length >= 2 || domainBrowse)
    ),
  });

  useEffect(() => {
    const data = pieceSearchQuery.data;
    const dataQuery = String(data?.query || '');
    const dataDomain = String(data?.domain || '');
    if (dataQuery.length < 2 && !dataDomain) return;
    const matches = Array.isArray(data.categories) ? data.categories : [];
    setSearchMatchCategories({ query: dataQuery, domain: dataDomain, categories: matches });
    if (!data.category || matches.includes(searchCategory)) return;
    if (!matches.includes(data.category)) return;
    queryClient.setQueryData(
      [
        'career-puzzle',
        'piece-search',
        pathId || 'active',
        dataQuery,
        data.category,
        dataDomain,
        domainOffset,
        nextStepAnchor,
      ],
      data
    );
    setSearchCategory(data.category);
  }, [pieceSearchQuery.data, searchCategory, pathId, nextStepAnchor, domainOffset]);

  const nextStepsQuery = usePuzzleNextStepsQuery(pathId, {
    enabled: Boolean(pathId),
    pages: nextStepPages,
    pathShape: nextStepAnchor,
  });

  const appendMutation = useAppendPuzzlePieceMutation();
  const undoMutation = useUndoPuzzleTipMutation();
  const saveMutation = useSavePuzzlePathAndResetMutation();
  const updateNodeMutation = useUpdatePuzzlePathNodeMutation();
  const appendLockedMutation = useAppendLockedPuzzleNodeMutation();
  const deleteLockedMutation = useDeleteLockedPuzzleNodeMutation();
  const beginSessionMutation = useBeginPuzzleEditSessionMutation();
  const commitSessionMutation = useCommitPuzzleEditSessionMutation();
  const discardSessionMutation = useDiscardPuzzleEditSessionMutation();
  const commitSessionRef = useRef(commitSessionMutation.mutateAsync);
  const discardSessionRef = useRef(discardSessionMutation.mutateAsync);
  commitSessionRef.current = commitSessionMutation.mutateAsync;
  discardSessionRef.current = discardSessionMutation.mutateAsync;

  useEffect(() => {
    setSessionError(null);
    setCopyNameTouched(false);
    setLeaveError('');
    beginRequestedRef.current = false;
    suspendBeginRef.current = false;
  }, [pathIdProp]);

  useEffect(() => {
    if (!isSavedMode || !pathIdProp || !puzzle || suspendBeginRef.current) return undefined;
    if (editSession) {
      beginRequestedRef.current = false;
      return undefined;
    }
    if (!sourcePath?.isFavorite || sessionError || beginRequestedRef.current) return undefined;
    beginRequestedRef.current = true;
    beginSessionMutation.mutate(pathIdProp, {
      onError: (err) => {
        beginRequestedRef.current = false;
        setSessionError(err);
      },
    });
    return undefined;
  }, [
    isSavedMode,
    pathIdProp,
    puzzle,
    editSession,
    sourcePath?.isFavorite,
    sessionError,
    beginSessionMutation.mutate,
  ]);

  const editingNodeLive = useMemo(() => {
    if (!editingNode?.instanceId) return null;
    return (
      (workingPath?.nodes || []).find((n) => n.instanceId === editingNode.instanceId) ||
      editingNode
    );
  }, [editingNode, workingPath?.nodes]);

  const nodes = workingPath?.nodes || [];
  const credentialFieldContext = useMemo(() => {
    if (!credentialPrompt) return null;
    const preceding = nodesBeforeStep(nodes, credentialPrompt.mode === 'edit'
      ? { instanceId: credentialPrompt.instanceId }
      : { gapAfterInstanceId: workingPath?.gapAfterInstanceId || '' });
    return fieldContextForNodes(preceding);
  }, [credentialPrompt, nodes, workingPath?.gapAfterInstanceId]);
  const profileFieldContext = useMemo(() => {
    if (!creatingLocked && !editingNodeLive) return null;
    const preceding = creatingLocked
      ? nodes
      : nodesBeforeStep(nodes, { instanceId: editingNodeLive.instanceId });
    return fieldContextForNodes(preceding);
  }, [creatingLocked, editingNodeLive, nodes]);
  const lang = baseUILanguage();
  const nodeTitle = (node) =>
    localizedPuzzleText(node?.snapshot?.title, lang) ||
    localizedPuzzleText(node?.piece?.title, lang) ||
    '';
  const gapTarget = useMemo(() => {
    const id = workingPath?.gapBeforeInstanceId;
    if (!id) return null;
    return nodes.find((node) => node.instanceId === id) || null;
  }, [workingPath?.gapBeforeInstanceId, nodes]);
  const gapFrom = useMemo(() => {
    if (!gapTarget?.parentInstanceId) return null;
    return nodes.find((node) => node.instanceId === gapTarget.parentInstanceId) || null;
  }, [gapTarget, nodes]);
  const gapInfo = gapTarget
    ? {
        fromTitle: nodeTitle(gapFrom),
        toTitle: nodeTitle(gapTarget),
      }
    : null;
  const lockedStepCount =
    workingPath?.lockedStepCount ?? nodes.filter((n) => n.locked).length;
  const maxLockedSteps = workingPath?.maxLockedSteps || 10;
  const canAddLockedStep =
    !Boolean(workingPath?.atLockedStepLimit) && lockedStepCount < maxLockedSteps;
  const pathCatalogItemKeys = useMemo(() => {
    const editingId = creatingLocked ? '' : editingNodeLive?.instanceId || '';
    return nodes
      .filter((node) => node.instanceId !== editingId)
      .map((node) => (
        node.entityType && node.entityId ? `${node.entityType}:${node.entityId}` : ''
      ))
      .filter(Boolean);
  }, [nodes, creatingLocked, editingNodeLive?.instanceId]);
  const canDeleteEditingNode = Boolean(editingNodeLive?.locked);
  const nextSteps = nextStepsQuery.data?.steps || [];
  const tipNode = useMemo(() => {
    if (!nodes.length) return null;
    if (workingPath?.tipInstanceId) {
      return nodes.find((n) => n.instanceId === workingPath.tipInstanceId) || nodes[nodes.length - 1];
    }
    return nodes[nodes.length - 1];
  }, [nodes, workingPath?.tipInstanceId]);
  const linkFrom = useMemo(() => {
    const node = gapTarget ? gapFrom : tipNode;
    const title = localizedPuzzleText(node?.snapshot?.title, lang)
      || localizedPuzzleText(node?.piece?.title, lang)
      || '';
    if (!title) return null;
    return {
      title,
      category: node?.snapshot?.category || node?.piece?.category || '',
      pieceId: String(node?.pieceId || node?.piece?.id || ''),
      entityType: node?.entityType || node?.piece?.entityType || '',
      entityId: String(node?.entityId || node?.piece?.entityId || ''),
    };
  }, [gapTarget, gapFrom, tipNode, lang]);
  // Stage for next-step chips: tip display category (e.g. edited Realschule),
  // with education-like fallback only for narrative exp.none tips.
  const tipCategory = useMemo(() => {
    const tipCat =
      tipNode?.snapshot?.category || tipNode?.piece?.category || '';
    const tipKey = String(tipNode?.pieceKey || '');
    if (!(tipKey === 'exp.none' && tipCat === 'occupation')) {
      return tipCat || nextStepsQuery.data?.stageCategory || '';
    }
    const tipIdx = nodes.findIndex((n) => n.instanceId === tipNode?.instanceId);
    for (let i = tipIdx - 1; i >= 0; i -= 1) {
      const node = nodes[i];
      if (!node?.locked) continue;
      const cat = node.snapshot?.category || node.piece?.category || '';
      if (cat && cat !== 'occupation') return cat;
    }
    const educationNode = nodes.find(
      (n) => n.locked && String(n.pieceKey || '').startsWith('edu.')
    );
    const eduCat =
      educationNode?.snapshot?.category || educationNode?.piece?.category || '';
    return (
      eduCat ||
      tipCat ||
      nextStepsQuery.data?.stageCategory ||
      ''
    );
  }, [nodes, tipNode, nextStepsQuery.data?.stageCategory]);
  const goalId = workingPath?.gapBeforeInstanceId || '';
  const plannedStepCount = nodes.filter((node) => (
    !node.locked && node.instanceId !== goalId
  )).length;
  const atStepLimit =
    plannedStepCount >= (workingPath?.maxUserSteps || 3) ||
    Boolean(workingPath?.atStepLimit) ||
    Boolean(nextStepsQuery.data?.atStepLimit);
  const profilePathEmpty = !isSavedMode && nodes.length === 0;
  const showTipSlot =
    !profilePathEmpty &&
    !atStepLimit &&
    (nextStepsQuery.isLoading ||
      nextStepsQuery.isFetching ||
      nextSteps.length > 0);
  const canUndo = useMemo(
    () => nodes.some((n) => !n.locked),
    [nodes]
  );

  const pieceDialogSaving =
    updateNodeMutation.isLoading ||
    appendLockedMutation.isLoading ||
    deleteLockedMutation.isLoading;

  const errorMessage =
    puzzleQuery.error?.message ||
    appendMutation.error?.message ||
    undoMutation.error?.message ||
    updateNodeMutation.error?.message ||
    appendLockedMutation.error?.message ||
    deleteLockedMutation.error?.message ||
    (!isSavedMode ? saveMutation.error?.message : null) ||
    (isSavedMode ? sessionError?.message || commitSessionMutation.error?.message : null);

  const handleSearchInput = (value) => {
    setSearchInput(value);
    setDomainOffset(0);
    if (value.trim() && !searchCategory) {
      setSearchCategory(
        getPreferredNextCategory(tipCategory, PUZZLE_CATEGORIES) || PUZZLE_CATEGORIES[0]
      );
    }
  };

  const handleSearchDomainChange = (value) => {
    setSearchDomain(value);
    setDomainOffset(0);
    if (value && !searchCategory) setSearchCategory('occupation');
  };

  const industryOptions = useMemo(() => {
    const options = listIndustryOptions(lang);
    const preferred = new Set(nextStepsQuery.data?.profileDomains || []);
    if (!preferred.size) return options;
    return [...options].sort((left, right) => {
      const rankLeft = preferred.has(left.value) ? 0 : 1;
      const rankRight = preferred.has(right.value) ? 0 : 1;
      if (rankLeft !== rankRight) return rankLeft - rankRight;
      return left.label.localeCompare(right.label, lang === 'de' ? 'de' : 'en');
    });
  }, [lang, nextStepsQuery.data?.profileDomains]);

  const handleSelect = async (piece, placement = 'direct') => {
    const addPlacement = placement === 'gap' ? 'gap' : 'direct';
    if (!piece?.id || !pathId || appendMutation.isLoading || atStepLimit || credentialPrompt) return;
    try {
      if (piece.entityType === 'schoolform' && piece.entityId) {
        const qualifications = Array.isArray(piece.qualifications)
          ? piece.qualifications
          : (
            await lookupCatalogItem(piece.entityType, piece.entityId, baseUILanguage())
          ).qualifications || [];
        if (credentialPromptNeeded(piece.entityId, qualifications)) {
          setCredentialPrompt({
            mode: 'add',
            piece,
            placement: addPlacement,
            formId: piece.entityId,
            qualifications,
            title: localizedPuzzleText(piece.title, baseUILanguage()),
          });
          return;
        }
      }
      await appendMutation.mutateAsync({
        pieceId: piece.id,
        pathId,
        placement: addPlacement,
      });
      setSelectorOpen(!sheetLayout);
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.message || t('careerPuzzle.messages.pieceCreateFailed'),
        severity: 'error',
        linkTo: null,
        linkLabel: null,
      });
    }
  };

  const handleConfirmCredential = async (credential) => {
    if (!pathId || !credentialPrompt) return;
    try {
      if (credentialPrompt.mode === 'add') {
        await appendMutation.mutateAsync({
          pieceId: credentialPrompt.piece.id,
          pathId,
          credential,
          placement: credentialPrompt.placement === 'gap' ? 'gap' : 'direct',
        });
        setCredentialPrompt(null);
        setSelectorOpen(!sheetLayout);
        return;
      }
      const node = nodes.find((item) => item.instanceId === credentialPrompt.instanceId);
      if (!node?.instanceId) return;
      const index = nodes.findIndex((item) => item.instanceId === node.instanceId);
      await updateNodeMutation.mutateAsync({
        pathId,
        instanceId: node.instanceId,
        credential,
        removeFollowing: index >= 0 && nodes.length - index - 1 > 0,
      });
      setCredentialPrompt(null);
      setSnackbar({
        open: true,
        message: t('careerPuzzle.messages.pieceUpdated'),
        severity: 'success',
        linkTo: null,
        linkLabel: null,
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.message || (
          credentialPrompt.mode === 'add'
            ? t('careerPuzzle.messages.pieceCreateFailed')
            : t('careerPuzzle.messages.pieceUpdateFailed')
        ),
        severity: 'error',
        linkTo: null,
        linkLabel: null,
      });
    }
  };

  const getDefaultPathName = () =>
    String(workingPath?.title || '').trim() ||
    deriveCareerPathTitle(
      workingPath,
      baseUILanguage(),
      t('savedLists.savedCareerPaths.unnamed')
    );

  const handleOpenSaveDialog = () => {
    setPathName(getDefaultPathName());
    setSaveDialogOpen(true);
  };

  const handleCloseSaveDialog = () => {
    if (saveMutation.isLoading) return;
    setSaveDialogOpen(false);
  };

  const defaultCopyName = t('careerPuzzle.saveCopyDialog.defaultName', {
    title: getDefaultPathName() || t('savedLists.savedCareerPaths.unnamed'),
  });

  useEffect(() => {
    if (!copyNameTouched) setCopyName(defaultCopyName);
  }, [copyNameTouched, defaultCopyName]);

  const handleOverwriteSavedPath = async () => {
    if (!pathIdProp) {
      throw new Error(t('careerPuzzle.messages.saveFailed'));
    }
    return commitSessionRef.current({
      pathId: pathIdProp,
      mode: 'overwrite',
    });
  };

  const handleCopySavedPath = async (title) => {
    const trimmed = String(title || '').trim();
    if (!trimmed) {
      throw new Error(t('careerPuzzle.saveCopyDialog.nameRequired'));
    }
    if (!pathIdProp || commitSessionMutation.isLoading) {
      throw new Error(t('careerPuzzle.messages.saveFailed'));
    }
    return commitSessionRef.current({
      pathId: pathIdProp,
      mode: 'copy',
      title: trimmed,
    });
  };

  const handleDiscardSavedEdits = async () => {
    if (!pathIdProp) return;
    await discardSessionRef.current(pathIdProp);
  };

  const handleSaveChangesClick = async () => {
    try {
      await handleOverwriteSavedPath();
      setSnackbar({
        open: true,
        message: t('careerPuzzle.messages.changesSaved'),
        severity: 'success',
        linkTo: null,
        linkLabel: null,
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.message || t('careerPuzzle.messages.saveFailed'),
        severity: 'error',
        linkTo: null,
        linkLabel: null,
      });
    }
  };

  const handleOpenCopyDialog = () => {
    if (!hasUnsavedChanges || commitSessionMutation.isLoading) return;
    setCopyDialogOpen(true);
  };

  const handleConfirmCopy = async () => {
    try {
      const result = await handleCopySavedPath(copyName);
      setCopyDialogOpen(false);
      setCopyNameTouched(false);
      setSnackbar({
        open: true,
        message: t('careerPuzzle.messages.copySaved'),
        severity: 'success',
        linkTo: result?.savedPathId ? `/saved-paths/${result.savedPathId}` : '/saved-paths',
        linkLabel: t('careerPuzzle.messages.openCopy'),
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.message || t('careerPuzzle.messages.saveFailed'),
        severity: 'error',
        linkTo: null,
        linkLabel: null,
      });
    }
  };

  useEffect(() => {
    if (!isSavedMode) {
      unregisterGuard('saved-career-path');
      return undefined;
    }
    if (!hasUnsavedChanges) {
      unregisterGuard('saved-career-path');
      return undefined;
    }

    registerGuard('saved-career-path', {
      enabled: true,
      hasUnsavedChanges: true,
      title: t('careerPuzzle.leaveDialog.title'),
      message: t('careerPuzzle.leaveDialog.message'),
      confirmText: t('careerPuzzle.leaveDialog.keepOriginal'),
      cancelText: t('careerPuzzle.leaveDialog.keepEditing'),
      saveText: t('careerPuzzle.leaveDialog.saveChanges'),
      showSaveOption: true,
      showSaveCopyOption: true,
      saveCopyText: t('careerPuzzle.leaveDialog.saveAsCopy'),
      copyName,
      copyNameLabel: t('careerPuzzle.saveCopyDialog.nameLabel'),
      copyNameHint: t('careerPuzzle.saveCopyDialog.hint'),
      saveCopyDisabled: !copyName.trim(),
      confirmColor: 'inherit',
      confirmVariant: 'outlined',
      errorText: leaveError,
      loading: commitSessionMutation.isLoading || discardSessionMutation.isLoading,
      onCopyNameChange: (value) => {
        setCopyNameTouched(true);
        setCopyName(value);
        setLeaveError('');
      },
      onSave: async () => {
        setLeaveError('');
        try {
          await handleOverwriteSavedPath();
        } catch (err) {
          setLeaveError(err?.message || t('careerPuzzle.messages.saveFailed'));
          throw err;
        }
      },
      onSaveCopy: async () => {
        setLeaveError('');
        try {
          await handleCopySavedPath(copyName);
        } catch (err) {
          setLeaveError(err?.message || t('careerPuzzle.messages.saveFailed'));
          throw err;
        }
      },
      onDiscard: async () => {
        setLeaveError('');
        suspendBeginRef.current = true;
        try {
          await handleDiscardSavedEdits();
        } catch (err) {
          suspendBeginRef.current = false;
          setLeaveError(err?.message || t('careerPuzzle.messages.saveFailed'));
          throw err;
        }
      },
    });

    return () => unregisterGuard('saved-career-path');
  }, [
    isSavedMode,
    hasUnsavedChanges,
    copyName,
    leaveError,
    commitSessionMutation.isLoading,
    discardSessionMutation.isLoading,
    registerGuard,
    unregisterGuard,
    t,
  ]);

  useEffect(() => {
    if (!isSavedMode || !hasUnsavedChanges) return undefined;
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = t('careerPuzzle.leaveDialog.message');
      return event.returnValue;
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isSavedMode, hasUnsavedChanges, t]);

  const handleConfirmSave = async () => {
    const trimmed = pathName.trim();
    if (!trimmed || !pathId || saveMutation.isLoading) return;
    try {
      await saveMutation.mutateAsync({
        pathId,
        title: trimmed,
      });
      setSaveDialogOpen(false);
      setSnackbar({
        open: true,
        message: t('careerPuzzle.messages.savedSuccessfully'),
        severity: 'success',
        linkTo: '/saved-paths',
        linkLabel: t('careerPuzzle.messages.openSavedPaths'),
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.message || t('careerPuzzle.messages.saveFailed'),
        severity: 'error',
        linkTo: null,
        linkLabel: null,
      });
    }
  };

  const handleCloseEditDialog = () => {
    if (pieceDialogSaving) return;
    setEditingNode(null);
    setCreatingLocked(false);
  };

  const handleOpenCreateLocked = () => {
    if (!canAddLockedStep || pieceDialogSaving) return;
    setEditingNode(null);
    setCreatingLocked(true);
  };

  const handleRequestDeleteLockedPiece = () => {
    if (
      !pathId ||
      !editingNodeLive?.instanceId ||
      creatingLocked ||
      !canDeleteEditingNode ||
      deleteLockedMutation.isLoading
    ) {
      return;
    }
    openDialog({
      title: t('careerPuzzle.editDialog.deleteDialog.title'),
      message: t('careerPuzzle.editDialog.deleteDialog.message'),
      confirmText: t('careerPuzzle.editDialog.deleteDialog.confirm'),
      cancelText: t('profilePage.actions.cancel', { ns: 'onboarding' }),
      severity: 'error',
      onConfirm: handleDeleteLockedPiece,
    });
  };

  const handleDeleteLockedPiece = async () => {
    if (
      !pathId ||
      !editingNodeLive?.instanceId ||
      creatingLocked ||
      !canDeleteEditingNode ||
      deleteLockedMutation.isLoading
    ) {
      return;
    }
    try {
      await deleteLockedMutation.mutateAsync({
        pathId,
        instanceId: editingNodeLive.instanceId,
      });
      setEditingNode(null);
      setSnackbar({
        open: true,
        message: t('careerPuzzle.messages.pieceDeleted'),
        severity: 'success',
        linkTo: null,
        linkLabel: null,
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.message || t('careerPuzzle.messages.pieceDeleteFailed'),
        severity: 'error',
        linkTo: null,
        linkLabel: null,
      });
      throw err;
    }
  };

  const handleRemoveNodeFromPath = async (node) => {
    if (
      !pathId ||
      !node?.instanceId ||
      node.locked ||
      deleteLockedMutation.isLoading
    ) {
      return;
    }
    try {
      await deleteLockedMutation.mutateAsync({
        pathId,
        instanceId: node.instanceId,
      });
      if (detailNode?.instanceId === node.instanceId) {
        setDetailNode(null);
      }
      setSnackbar({
        open: true,
        message: t('careerPuzzle.messages.stepRemoved'),
        severity: 'success',
        linkTo: null,
        linkLabel: null,
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.message || t('careerPuzzle.messages.stepRemoveFailed'),
        severity: 'error',
        linkTo: null,
        linkLabel: null,
      });
    }
  };

  const handleSavePieceEdit = async (payload) => {
    if (!pathId || pieceDialogSaving) return;
    try {
      if (creatingLocked) {
        await appendLockedMutation.mutateAsync({
          pathId,
          category: payload.category,
          title: payload.title,
          shortDescription: payload.shortDescription,
          endDate: payload.endDate,
          endpoint: payload.endpoint,
          credential: payload.credential,
        });
        setCreatingLocked(false);
        setSnackbar({
          open: true,
          message: t('careerPuzzle.messages.pieceCreated'),
          severity: 'success',
          linkTo: null,
          linkLabel: null,
        });
        return;
      }

      if (!editingNodeLive?.instanceId) return;
      await updateNodeMutation.mutateAsync({
        pathId,
        instanceId: editingNodeLive.instanceId,
        category: payload.category,
        title: payload.title,
        shortDescription: payload.shortDescription,
        endDate: payload.endDate,
        endpoint: payload.endpoint,
        credential: payload.credential,
      });
      setEditingNode(null);
      setSnackbar({
        open: true,
        message: t('careerPuzzle.messages.pieceUpdated'),
        severity: 'success',
        linkTo: null,
        linkLabel: null,
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message:
          err?.message === 'This item is already on this path'
            ? t('careerPuzzle.messages.pieceAlreadyOnPath')
            : err?.message ||
              (creatingLocked
                ? t('careerPuzzle.messages.pieceCreateFailed')
                : t('careerPuzzle.messages.pieceUpdateFailed')),
        severity: 'error',
        linkTo: null,
        linkLabel: null,
      });
    }
  };

  const waitingForSession = isSavedMode
    && Boolean(sourcePath?.isFavorite)
    && !editSession
    && !sessionError;

  if (puzzleQuery.isLoading || waitingForSession) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isSavedMode && sessionError && !editSession) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {sessionError.message || t('careerPuzzle.messages.editSessionFailed')}
      </Alert>
    );
  }

  if (puzzleQuery.isError && !puzzle) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {puzzleQuery.error?.message || t('careerPuzzle.loadError')}
      </Alert>
    );
  }

  if (!workingPath) {
    return (
      <Alert severity="warning" sx={{ mt: 2 }}>
        {t('savedLists.savedCareerPaths.errors.pathNotFound')}
      </Alert>
    );
  }

  const addStepSheetTitle = gapInfo
    ? t('careerPuzzle.gapTitle', { from: gapInfo.fromTitle, to: gapInfo.toTitle })
    : atStepLimit
      ? t('careerPuzzle.pathCompleteTitle')
      : t('careerPuzzle.chooseNext');

  const closeAddStepSheet = () => setSelectorOpen(false);

  const renderNextStepSelector = (inSheet) => (
    <NextStepSelector
      inSheet={inSheet}
      steps={atStepLimit ? [] : nextSteps}
      optionCounts={atStepLimit ? {} : (nextStepsQuery.data?.optionCounts || {})}
      pages={nextStepPages}
      onPageChange={(category, offset) => {
        setNextStepPages((current) => {
          const next = { ...current };
          if (offset > 0) next[category] = offset;
          else delete next[category];
          return next;
        });
      }}
      pageLoading={!atStepLimit && nextStepsQuery.isFetching && !nextStepsQuery.isLoading}
      tipCategory={
        gapInfo
          ? (nextStepsQuery.data?.stageCategory || gapFrom?.snapshot?.category || '')
          : tipCategory
      }
      loading={!atStepLimit && nextStepsQuery.isLoading}
      selecting={appendMutation.isLoading}
      atStepLimit={atStepLimit}
      isCool={(piece) => isPuzzleItemSaved(saves, piece)}
      onToggleCool={handleToggleCool}
      coolPendingKey={coolPendingKey}
      maxUserSteps={workingPath?.maxUserSteps || 3}
      onSelect={handleSelect}
      gap={gapInfo}
      searchQuery={searchInput}
      onSearchQueryChange={handleSearchInput}
      searchCategory={searchCategory}
      onSearchCategoryChange={(category) => {
        setDomainOffset(0);
        setSearchCategory(category);
      }}
      searchDomain={searchDomain}
      onSearchDomainChange={handleSearchDomainChange}
      domainOptions={industryOptions}
      searchResults={pieceSearchQuery.data?.results || []}
      searchTotal={Number(pieceSearchQuery.data?.total) || 0}
      searchOffset={domainOffset}
      onSearchPageChange={setDomainOffset}
      searchMatchCategories={
        searchMatchCategories.domain === searchDomain
        && searchMatchCategories.query === (debouncedSearch.query.length >= 2 ? debouncedSearch.query : '')
          ? searchMatchCategories.categories
          : []
      }
      searchLoading={
        (
          searchInput.trim().length >= 2
          || Boolean(searchDomain)
        )
        && (
          (searchInput.trim().length >= 2 && searchInput.trim() !== debouncedSearch.query)
          || (
            Boolean(searchCategory)
            && pieceSearchQuery.data?.category
            && searchCategory !== pieceSearchQuery.data.category
            && (pieceSearchQuery.data?.domain || '') === searchDomain
          )
          || (
            (pieceSearchQuery.isLoading || pieceSearchQuery.isFetching)
            && (
              (pieceSearchQuery.data?.query || '') !== (debouncedSearch.query.length >= 2 ? debouncedSearch.query : '')
              || (pieceSearchQuery.data?.domain || '') !== searchDomain
              || (Number(pieceSearchQuery.data?.offset) || 0) !== domainOffset
            )
          )
        )
      }
      searchError={pieceSearchQuery.error?.message || ''}
      linkFrom={linkFrom}
      pathId={pathId || ''}
    />
  );

  return (
    <>
      <PathManager
        hidden={profilePathEmpty}
        canUndo={canUndo}
        canSave={canUndo}
        isFavorite={Boolean(workingPath?.isFavorite)}
        undoPending={undoMutation.isLoading}
        savePending={isSavedMode ? commitSessionMutation.isLoading : saveMutation.isLoading}
        showSave={!isSavedMode}
        savedEdit={isSavedMode}
        hasUnsavedChanges={hasUnsavedChanges}
        onUndo={() => undoMutation.mutate({ pathId })}
        onSaveClick={isSavedMode ? handleSaveChangesClick : handleOpenSaveDialog}
        onSaveCopyClick={handleOpenCopyDialog}
      />
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: { xs: 3, md: 4 },
          alignItems: 'flex-start',
        }}
      >
        <Box sx={{ flex: 1, width: '100%' }}>
          {profilePathEmpty ? (
            <Box sx={{ maxWidth: 520, mx: 'auto', textAlign: 'center', px: 2, py: 2 }}>
              {errorMessage ? (
                <Alert severity="error" sx={{ mb: 2, textAlign: 'left' }}>
                  {errorMessage}
                </Alert>
              ) : null}
              {canAddLockedStep ? (
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<AddIcon />}
                  onClick={handleOpenCreateLocked}
                  disabled={pieceDialogSaving}
                  sx={PATH_DESKTOP_BUTTON_SX}
                >
                  {t('careerPuzzle.addProfileStep')}
                </Button>
              ) : null}
            </Box>
          ) : (
          <>
          <PuzzleCanvas
            nodes={nodes}
            onTipSlotClick={() => setSelectorOpen(true)}
            onPieceEditClick={(node) => {
              if (!node?.locked && node?.entityType === 'schoolform') {
                const lang = baseUILanguage();
                setCredentialPrompt({
                  mode: 'edit',
                  instanceId: node.instanceId,
                  formId: node.entityId,
                  title: localizedPuzzleText(node.snapshot?.title, lang)
                    || localizedPuzzleText(node.piece?.title, lang),
                });
                return;
              }
              setCreatingLocked(false);
              setEditingNode(node);
            }}
            onPieceMoreClick={(node) => {
              setDetailNode(node);
            }}
            onPieceToggleCool={handleToggleCool}
            isPieceCool={(node) => isPuzzleItemSaved(saves, node)}
            coolPendingKey={coolPendingKey}
            onPieceRemoveClick={handleRemoveNodeFromPath}
            removingInstanceId={
              deleteLockedMutation.isLoading
                ? deleteLockedMutation.variables?.instanceId || null
                : null
            }
            showTipSlot={showTipSlot}
            gapBeforeInstanceId={gapTarget?.instanceId || null}
            gapSlot={gapInfo ? (
              <>
                {gapFrom ? <PuzzleConnector /> : null}
                <PuzzlePiece
                  empty
                  isTipSlot
                  onClick={() => setSelectorOpen(true)}
                />
                <PuzzleConnector />
              </>
            ) : null}
          />
          {canAddLockedStep ? (
            <Box
              sx={{
                width: '100%',
                maxWidth: 440,
                mx: 'auto',
                mt: 2,
                px: `${PROFILE_SIDE_GUTTER}px`,
                boxSizing: 'border-box',
              }}
            >
              <Button
                fullWidth
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={handleOpenCreateLocked}
                disabled={pieceDialogSaving}
              >
                {t('careerPuzzle.addProfileStep')}
              </Button>
            </Box>
          ) : null}
          </>
          )}
        </Box>

        {profilePathEmpty ? null : sheetLayout ? (
          <Dialog
            fullScreen
            open={selectorOpen}
            onClose={closeAddStepSheet}
            TransitionComponent={AddStepSheetTransition}
            aria-labelledby="puzzle-add-step-title"
            PaperProps={{
              sx: { display: 'flex', flexDirection: 'column' },
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                pt: 'env(safe-area-inset-top, 0px)',
                pb: 'env(safe-area-inset-bottom, 0px)',
              }}
            >
              <DialogTitle
                id="puzzle-add-step-title"
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 1,
                  pr: 1,
                  flexShrink: 0,
                }}
              >
                <Box sx={{ flex: 1, pt: 0.5 }}>{addStepSheetTitle}</Box>
                <IconButton
                  aria-label={t('roleSearch.domainFilterClose')}
                  onClick={closeAddStepSheet}
                  edge="end"
                >
                  <CloseIcon />
                </IconButton>
              </DialogTitle>
              <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', px: 2, pb: 2 }}>
                {errorMessage ? (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {errorMessage}
                  </Alert>
                ) : null}
                {renderNextStepSelector(true)}
              </Box>
            </Box>
          </Dialog>
        ) : (
          <Box
            data-puzzle-next-step-scroller=""
            sx={{
              flex: 1,
              width: '100%',
              maxWidth: { md: 420 },
              alignSelf: { md: 'flex-start' },
              // Room for the tile hover (scale + shadow) without a nested scroll area.
              px: 1.5,
              display: (gapInfo || selectorOpen) ? 'block' : 'none',
            }}
          >
            {errorMessage ? (
              <Alert severity="error" sx={{ mb: 2 }}>
                {errorMessage}
              </Alert>
            ) : null}
            {renderNextStepSelector(false)}
          </Box>
        )}

        <SchoolCredentialDialog
          open={
            credentialPrompt?.mode === 'add'
            || (
              credentialPrompt?.mode === 'edit'
              && nodes.some((node) => node.instanceId === credentialPrompt.instanceId)
            )
          }
          mode={credentialPrompt?.mode || 'add'}
          title={(() => {
            if (credentialPrompt?.mode !== 'edit') return credentialPrompt?.title || '';
            const node = nodes.find((item) => item.instanceId === credentialPrompt.instanceId);
            const lang = baseUILanguage();
            return localizedPuzzleText(node?.snapshot?.title, lang)
              || localizedPuzzleText(node?.piece?.title, lang)
              || credentialPrompt.title
              || '';
          })()}
          formId={credentialPrompt?.formId || ''}
          fieldContext={credentialFieldContext}
          qualifications={
            credentialPrompt?.mode === 'edit'
              ? (
                nodes.find((node) => node.instanceId === credentialPrompt.instanceId)?.attainableQualifications
                || nodes.find((node) => node.instanceId === credentialPrompt.instanceId)?.qualifications
                || []
              )
              : (credentialPrompt?.qualifications || [])
          }
          initialCredential={
            credentialPrompt?.mode === 'edit'
              ? nodes.find((node) => node.instanceId === credentialPrompt.instanceId)?.snapshot?.credential
              : null
          }
          followingCount={(() => {
            if (credentialPrompt?.mode !== 'edit') return 0;
            const index = nodes.findIndex((node) => node.instanceId === credentialPrompt.instanceId);
            return index < 0 ? 0 : nodes.length - index - 1;
          })()}
          saving={appendMutation.isLoading || updateNodeMutation.isLoading}
          onClose={() => {
            if (appendMutation.isLoading || updateNodeMutation.isLoading) return;
            setCredentialPrompt(null);
          }}
          onConfirm={handleConfirmCredential}
        />

        <PuzzlePieceEditDialog
          open={Boolean(editingNodeLive) || creatingLocked}
          node={creatingLocked ? null : editingNodeLive}
          mode={creatingLocked ? 'create' : 'edit'}
          saving={
            updateNodeMutation.isLoading || appendLockedMutation.isLoading
          }
          deleting={deleteLockedMutation.isLoading}
          canDelete={!creatingLocked && canDeleteEditingNode}
          excludedItemKeys={pathCatalogItemKeys}
          fieldContext={profileFieldContext}
          onClose={handleCloseEditDialog}
          onSave={handleSavePieceEdit}
          onDelete={handleRequestDeleteLockedPiece}
        />

        <PuzzlePieceDetailDialog
          pieceId={
            detailNode?.piece?.id ||
            (detailNode?.pieceId != null ? String(detailNode.pieceId) : null)
          }
          pieceFallback={pieceFallbackFromPathNode(detailNode)}
          catalogEndpoint={
            detailNode
              ? { entityType: detailNode.entityType, entityId: detailNode.entityId }
              : null
          }
          open={Boolean(detailNode)}
          onClose={() => setDetailNode(null)}
          showAdd={false}
          coolSelected={Boolean(detailTarget && isPuzzleItemSaved(saves, detailTarget))}
          coolPending={Boolean(detailCoolKey) && coolPendingKey === detailCoolKey}
          onToggleCool={detailTarget ? () => handleToggleCool(detailNode) : undefined}
          onRemove={
            detailNode && !detailNode.locked
              ? () => handleRemoveNodeFromPath(detailNode)
              : undefined
          }
          removing={
            deleteLockedMutation.isLoading
            && deleteLockedMutation.variables?.instanceId === detailNode?.instanceId
          }
        />
      </Box>

      <ConfirmationDialog
        open={dialogState.open}
        onClose={handleCancel}
        onConfirm={handleConfirm}
        title={dialogState.title}
        message={dialogState.message}
        confirmText={dialogState.confirmText}
        cancelText={dialogState.cancelText}
        severity={dialogState.severity}
        loading={dialogState.loading || deleteLockedMutation.isLoading}
      />

      {!isSavedMode ? (
        <Dialog open={saveDialogOpen} onClose={handleCloseSaveDialog} fullWidth maxWidth="sm">
          <DialogTitle>{t('careerPuzzle.saveDialog.title')}</DialogTitle>
          <DialogContent>
            <DialogContentText sx={{ mb: 2 }}>
              {t('careerPuzzle.saveDialog.hint')}
            </DialogContentText>
            <TextField
              autoFocus
              margin="dense"
              label={t('careerPuzzle.saveDialog.nameLabel')}
              fullWidth
              variant="outlined"
              value={pathName}
              onChange={(e) => setPathName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleConfirmSave();
                }
              }}
              disabled={saveMutation.isLoading}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseSaveDialog} disabled={saveMutation.isLoading}>
              {t('profilePage.actions.cancel', { ns: 'onboarding' })}
            </Button>
            <Button
              onClick={handleConfirmSave}
              variant="contained"
              color="primary"
              disabled={!pathName.trim() || saveMutation.isLoading}
            >
              {saveMutation.isLoading ? (
                <CircularProgress size={20} />
              ) : (
                t('profilePage.actions.save', { ns: 'onboarding' })
              )}
            </Button>
          </DialogActions>
        </Dialog>
      ) : null}

      {isSavedMode ? (
        <Dialog
          open={copyDialogOpen}
          onClose={() => {
            if (!commitSessionMutation.isLoading) setCopyDialogOpen(false);
          }}
          fullWidth
          maxWidth="sm"
        >
          <DialogTitle>{t('careerPuzzle.saveCopyDialog.title')}</DialogTitle>
          <DialogContent>
            <DialogContentText sx={{ mb: 2 }}>
              {t('careerPuzzle.saveCopyDialog.pageHint')}
            </DialogContentText>
            <TextField
              autoFocus
              margin="dense"
              label={t('careerPuzzle.saveCopyDialog.nameLabel')}
              fullWidth
              variant="outlined"
              value={copyName}
              onChange={(event) => {
                setCopyNameTouched(true);
                setCopyName(event.target.value);
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  handleConfirmCopy();
                }
              }}
              disabled={commitSessionMutation.isLoading}
            />
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => setCopyDialogOpen(false)}
              disabled={commitSessionMutation.isLoading}
            >
              {t('profilePage.actions.cancel', { ns: 'onboarding' })}
            </Button>
            <Button
              onClick={handleConfirmCopy}
              variant="contained"
              disabled={!copyName.trim() || commitSessionMutation.isLoading}
            >
              {commitSessionMutation.isLoading ? (
                <CircularProgress size={20} />
              ) : (
                t('careerPuzzle.saveAsCopy')
              )}
            </Button>
          </DialogActions>
        </Dialog>
      ) : null}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          action={
            snackbar.linkTo ? (
              <Button
                color="inherit"
                size="small"
                component={RouterLink}
                to={snackbar.linkTo}
              >
                {snackbar.linkLabel}
              </Button>
            ) : null
          }
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
