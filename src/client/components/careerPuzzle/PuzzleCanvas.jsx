import React, { useLayoutEffect, useRef, useState } from 'react';
import { Box, Stack } from '@mui/material';
import PuzzlePiece from './PuzzlePiece';
import PuzzleConnector from './PuzzleConnector';
import { credentialPromptNeeded } from '../../../constants/studyCredentials';
import { puzzleSaveKey, puzzleSaveTarget } from '../../utils/puzzleJobSaves';
import { PROFILE_SIDE_GUTTER } from './puzzlePieceShape';

/**
 * Vertical linear spine of placed pieces + optional empty tip slot.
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
 *   tipDropEnabled?: boolean,
 *   removeDragDisabled?: boolean,
 *   showTipSlot?: boolean,
 *   gapBeforeInstanceId?: string|null,
 *   gapSlot?: import('react').ReactNode,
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
  tipDropEnabled = true,
  removeDragDisabled = false,
  showTipSlot = true,
  gapBeforeInstanceId = null,
  gapSlot = null,
}) {
  const lastNode = nodes.length ? nodes[nodes.length - 1] : null;
  const removableInstanceId =
    !gapBeforeInstanceId && lastNode && !lastNode.locked ? lastNode.instanceId : null;
  const stackRef = useRef(null);
  const [profileWidth, setProfileWidth] = useState(0);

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
        maxWidth: 440,
        mx: 'auto',
        py: 1,
        px: `${PROFILE_SIDE_GUTTER}px`,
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
        {nodes.map((node, index) => {
          const opensGap = Boolean(gapBeforeInstanceId)
            && node.instanceId === gapBeforeInstanceId;
          const nextNode = nodes[index + 1];
          const nextStartsGap = Boolean(gapBeforeInstanceId)
            && nextNode?.instanceId === gapBeforeInstanceId;
          const joinsPrevious = Boolean(
            node.locked && index > 0 && nodes[index - 1]?.locked && !opensGap
          );
          const joinsNext = Boolean(node.locked && nextNode?.locked && !nextStartsGap);
          const coolTarget = node.locked ? null : puzzleSaveTarget(node);
          const coolKey = coolTarget
            ? puzzleSaveKey(coolTarget.entityType, coolTarget.entityId)
            : '';
          return (
          <React.Fragment key={node.instanceId}>
            {opensGap ? gapSlot : index > 0 && !joinsPrevious ? <PuzzleConnector /> : null}
            <PuzzlePiece
              node={node}
              profileFit={
                node.locked
                  ? {
                      socketTop: joinsPrevious,
                      knobBottom: joinsNext,
                      width: profileWidth,
                      seed: node.instanceId || node.pieceKey || String(index),
                      zIndex: index + 1,
                    }
                  : null
              }
              showProfileLabel={Boolean(node.locked && !joinsPrevious)}
              removable={node.instanceId === removableInstanceId}
              removeDragDisabled={removeDragDisabled}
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
          </React.Fragment>
          );
        })}
        {showTipSlot && !gapBeforeInstanceId ? (
          <>
            {nodes.length > 0 ? <PuzzleConnector /> : null}
            <PuzzlePiece
              empty
              isTipSlot
              onClick={onTipSlotClick}
              dropEnabled={tipDropEnabled}
            />
          </>
        ) : null}
      </Stack>
    </Box>
  );
}
