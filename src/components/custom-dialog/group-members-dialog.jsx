import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import PropTypes from 'prop-types';

import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';

const STATUS_COLOR = {
  active: 'success',
  inactive: 'error',
};

export function GroupMembersDialog({ group, open, onClose }) {
  const members = group?.members || [];

  return (
    <Dialog fullWidth maxWidth="xs" open={open} onClose={onClose}>
      <DialogTitle>{group?.name ? `${group.name} — Members` : 'Group Members'}</DialogTitle>

      <DialogContent sx={{ p: 0, pb: 2 }}>
        <Scrollbar sx={{ maxHeight: 480 }}>
          <List disablePadding>
            {members.map((member) => (
              <ListItem key={member._id}>
                <ListItemAvatar>
                  <Avatar alt={member.name} src={member.avatar}>
                    {member.name?.charAt(0)}
                  </Avatar>
                </ListItemAvatar>

                <ListItemText
                  primary={member.name}
                  secondary={member.email}
                  primaryTypographyProps={{ typography: 'subtitle2' }}
                  secondaryTypographyProps={{ typography: 'body2', color: 'text.disabled' }}
                />

                <Label variant="soft" color={STATUS_COLOR[member.status] || 'default'}>
                  {member.status || 'N/A'}
                </Label>
              </ListItem>
            ))}
          </List>

          {members.length === 0 && <Box sx={{ p: 3, textAlign: 'center', typography: 'body2', color: 'text.disabled' }}>No members in this group.</Box>}
        </Scrollbar>
      </DialogContent>

      {/* <DialogActions>
        <Button variant="outlined" onClick={onClose}>
          Close
        </Button>
      </DialogActions> */}
    </Dialog>
  );
}

GroupMembersDialog.propTypes = {
  group: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
