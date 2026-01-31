import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
} from "@mui/material";

const ResumeModal = ({ open, onClose, resumeUrl, applicantName }) => {
  return (
    <Dialog
      open={open}
      fullWidth
      maxWidth="md"
      disableEscapeKeyDown
      onClose={(event, reason) => {
        if (reason === "backdropClick") return;
      }}
    >
      <DialogTitle>
        Resume – {applicantName}
      </DialogTitle>

      <DialogContent dividers>
        <Box
          sx={{
            height: "70vh",
            border: "1px solid #ddd",
          }}
        >
          <iframe
            src={resumeUrl}
            title="Resume"
            width="100%"
            height="100%"
            style={{ border: "none" }}
          />
        </Box>
      </DialogContent>

      <DialogActions>
        <Button
          variant="contained"
          color="error"
          onClick={onClose}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ResumeModal;
