import { CSS } from '@dnd-kit/utilities';
import { arrayMove, useSortable, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSensor, DndContext, useSensors, KeyboardSensor, PointerSensor, closestCenter } from '@dnd-kit/core';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------
// Drag to reorder (mouse, touch and keyboard via the handle), plus explicit
// up/down buttons for users who prefer not to drag.
//
// renderItem(item, { handle, moveUp, moveDown }) -> node
// ----------------------------------------------------------------------

function SortableRow({ id, children }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id });

  const handle = (
    <Tooltip title="Drag to reorder">
      <IconButton
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder"
        sx={{ cursor: 'grab', touchAction: 'none', '&:active': { cursor: 'grabbing' } }}
      >
        <Iconify icon="nimbus:drag-dots" />
      </IconButton>
    </Tooltip>
  );

  return (
    <Box
      ref={setNodeRef}
      component="li"
      sx={{
        transform: CSS.Transform.toString(transform),
        transition,
        position: 'relative',
        zIndex: isDragging ? 2 : 'auto',
        opacity: isDragging ? 0.85 : 1,
        boxShadow: (theme) => (isDragging ? theme.customShadows.z16 : 'none'),
        borderRadius: 1.5,
      }}
    >
      {children(handle)}
    </Box>
  );
}

export function MoveButtons({ onUp, onDown, label }) {
  return (
    <Stack>
      <IconButton size="small" onClick={onUp} disabled={!onUp} aria-label={`Move ${label} up`} sx={{ p: 0.25 }}>
        <Iconify icon="eva:arrow-ios-upward-fill" width={16} />
      </IconButton>
      <IconButton size="small" onClick={onDown} disabled={!onDown} aria-label={`Move ${label} down`} sx={{ p: 0.25 }}>
        <Iconify icon="eva:arrow-ios-downward-fill" width={16} />
      </IconButton>
    </Stack>
  );
}

export function SortableList({ items, getId = (item) => item.id, onReorder, renderItem, spacing = 1.5 }) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
  const ids = items.map(getId);

  const move = (from, to) => onReorder(arrayMove(items, from, to));

  const handleDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;
    move(ids.indexOf(active.id), ids.indexOf(over.id));
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <Stack component="ol" spacing={spacing} sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {items.map((item, index) => (
            <SortableRow key={getId(item)} id={getId(item)}>
              {(handle) =>
                renderItem(item, {
                  handle,
                  moveUp: index > 0 ? () => move(index, index - 1) : undefined,
                  moveDown: index < items.length - 1 ? () => move(index, index + 1) : undefined,
                })
              }
            </SortableRow>
          ))}
        </Stack>
      </SortableContext>
    </DndContext>
  );
}
