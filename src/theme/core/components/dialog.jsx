const MuiDialog = {
  styleOverrides: {
    paper: ({ ownerState, theme }) => ({
      boxShadow: theme.customShadows.dialog,
      borderRadius: theme.shape.borderRadius * 2,
      ...(!ownerState.fullScreen && { margin: theme.spacing(2) }),
    }),
    paperFullScreen: { borderRadius: 0 },
  },
};

const MuiDialogTitle = {
  styleOverrides: { root: ({ theme }) => ({ padding: theme.spacing(2.5, 3) }) },
};

const MuiDialogContent = {
  styleOverrides: {
    root: ({ theme }) => ({ padding: theme.spacing(0, 3) }),
    dividers: ({ theme }) => ({
      // Room for the floating label of a first field, which would otherwise be clipped
      paddingTop: theme.spacing(2.5),
      paddingBottom: theme.spacing(3),
    }),
  },
};

const MuiDialogActions = {
  defaultProps: { disableSpacing: true },

  styleOverrides: {
    root: ({ theme }) => ({
      padding: theme.spacing(2, 3),
      '& > :not(:first-of-type)': { marginLeft: theme.spacing(1.5) },
    }),
  },
};

export const dialog = {
  MuiDialog,
  MuiDialogTitle,
  MuiDialogContent,
  MuiDialogActions,
};
