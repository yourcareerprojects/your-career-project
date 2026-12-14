import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Box, Stack } from '@mui/material';
import PuzzlePiece from './PuzzlePiece';
import PuzzleConnector from './PuzzleConnector';
import { credentialPromptNeeded } from '../../../constants/studyCredentials';
import { puzzleSaveKey, puzzleSaveTarget } from '../../utils/puzzleJobSaves';
import { PROFILE_SIDE_GUTTER } from './puzzlePieceShape';

/** Same cutoff as the app's phone layout. The open step stays at the top there. */
const MOBILE_TIMELINE_MEDIA = '(max-width: 599.95px)';

function useMobileTimeline() {
  const [mobile, setMobile] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia(MOBILE_TIMELINE_MEDIA).matches
  ));

  useEffect(() => {
    const media = window.matchMedia(MOBILE_TIMELINE_MEDIA);
    const onChange = () => setMobile(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return mobile;
}

/**
 * Vertical spine of placed pieces plus the empty open step.
 * On a phone the open step is at the top and the past continues downward.
 * @param {{
 *   nodes: Array,
 *   onTipSlotClick?: () => void,
 *   onPieceEditClick?: (node) => void,
 *   onPieceMoreClick?: (node) => void,
 *   onPieceToggleCool?: (node) => void,
 *   isPieceCool?: (node) => boolean,
 *   coolPendingKey?: string,
 *   onPieceRemoveClick?: (node) => void,
 *   removingInstanceId?: string|null,
 *   showTipSlot?: boolean,
 *   gapBeforeInstanceId?: string|null,
 *   gapSlot?: import('react').ReactNode,
 *   maxWidth?: number|string,
 *   sideInset?: number,
 * }} props
 */
export default function PuzzleCanvas({
  nodes = [],
  onTipSlotClick,
  onPieceEditClick,
  onPieceMoreClick,
  onPieceToggleCool,
  isPieceCool,
  coolPendingKey = '',
  onPieceRemoveClick,
  removingInstanceId = null,
  showTipSlot = true,
  gapBeforeInstanceId = null,
  gapSlot = null,
  maxWidth = 440,
  sideInset = PROFILE_SIDE_GUTTER,
}) {
  const stackRef = useRef(null);
  const [profileWidth, setProfileWidth] = useState(0);
  const reversed = useMobileTimeline();

  useLayoutEffect(() => {
    const el = stackRef.current;
    if (!el) return undefined;
    const measure = () => {
      const next = Math.round(el.getBoundingClientRect().width * 100) / 100;
      setProfileWidth((prev) => (Math.abs(prev - next) < 0.05 ? prev : next));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth,
        mx: 'auto',
        py: 1,
        px: `${sideInset}px`,
        boxSizing: 'border-box',
        overflow: 'visible',
      }}
    >
      <Stack
        ref={stackRef}
        spacing={0}
        alignItems="stretch"
        sx={{ width: '100%', minWidth: 0 }}
      >
        {reversed && showTipSlot && !gapBeforeInstanceId ? (
          <>
            <PuzzlePiece
              empty
              isTipSlot
              onClick={onTipSlotClick}
            />
            {nodes.length > 0 ? <PuzzleConnector /> : null}
          </>
        ) : null}
        {(reversed
          ? Array.from({ length: nodes.length }, (_, position) => nodes.length - 1 - position)
          : nodes.map((_, index) => index)
        ).map((index) => {
          const node = nodes[index];
          const opensGap = Boolean(gapBeforeInstanceId)
            && node.instanceId === gapBeforeInstanceId;
          const nextNode = nodes[index + 1];
          const nextStartsGap = Boolean(gapBeforeInstanceId)
            && nextNode?.instanceId === gapBeforeInstanceId;
          const joinsPrevious = Boolean(
            node.locked && index > 0 && nodes[index - 1]?.locked && !opensGap
          );
          const joinsNext = Boolean(node.locked && nextNode?.locked && !nextStartsGap);
          const linkToOlder = opensGap
            ? gapSlot
            : index > 0 && !joinsPrevious
              ? <PuzzleConnector key={`${node.instanceId}-link`} />
              : null;
          const coolTarget = node.locked ? null : puzzleSaveTarget(node);
          const coolKey = coolTarget
            ? puzzleSaveKey(coolTarget.entityType, coolTarget.entityId)
            : '';
          const piece = (
            <PuzzlePiece
              node={node}
              profileFit={
                node.locked
                  ? {
                      // On a phone the newer piece sits above the older one,
                      // so the knob still plugs downward into the piece below.
                      socketTop: reversed ? joinsNext : joinsPrevious,
                      knobBottom: reversed ? joinsPrevious : joinsNext,
                      width: profileWidth,
                      seed: node.instanceId || node.pieceKey || String(index),
                      zIndex: index + 1,
                    }
                  : null
              }
              showProfileLabel={Boolean(
                node.locked && (reversed ? !joinsNext : !joinsPrevious)
              )}
              removePending={removingInstanceId === node.instanceId}
              onToggleCool={
                onPieceToggleCool && coolTarget
                  ? () => onPieceToggleCool(node)
                  : undefined
              }
              coolSelected={Boolean(coolTarget && isPieceCool?.(node))}
              coolPending={Boolean(coolKey) && coolPendingKey === coolKey}
              onEditClick={
                onPieceEditClick && (
                  node.locked
                  || (
                    node.entityType === 'schoolform'
                    && credentialPromptNeeded(
                      node.entityId,
                      node.attainableQualifications || node.qualifications
                    )
                  )
                )
                  ? () => onPieceEditClick(node)
                  : undefined
              }
              onMoreClick={
                onPieceMoreClick && (!node.locked || (node.entityType && node.entityId))
                  ? () => onPieceMoreClick(node)
                  : undefined
              }
              onRemoveClick={
                !node.locked && onPieceRemoveClick
                  ? () => onPieceRemoveClick(node)
                  : undefined
              }
            />
          );
          return (
            <React.Fragment key={node.instanceId}>
              {reversed ? null : linkToOlder}
              {piece}
              {reversed ? linkToOlder : null}
            </React.Fragment>
          );
        })}
        {!reversed && showTipSlot && !gapBeforeInstanceId ? (
          <>
            {nodes.length > 0 ? <PuzzleConnector /> : null}
            <PuzzlePiece
              empty
              isTipSlot
              onClick={onTipSlotClick}
            />
          </>
        ) : null}
      </Stack>
    </Box>
  );
}
