"use client"

import type React from "react"
import { Dialog, DialogTitle, DialogContent, IconButton, Typography, useTheme, useMediaQuery, Button } from "@mui/material"
import CloseIcon from "@mui/icons-material/Close"


interface ImageModalProps {
    open: boolean
    onClose: () => void
    imageUrl: string
    itemId: string
}

const ImageModal: React.FC<ImageModalProps> = ({ open, onClose, imageUrl, itemId }) => {
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="h6">Image {itemId}</Typography>
                <IconButton onClick={onClose} aria-label="close">
                    <Button variant="contained" endIcon={<CloseIcon />} disableElevation disableRipple disableTouchRipple>Close</Button>

                </IconButton>
            </DialogTitle>
            <DialogContent
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: isMobile ? "calc(100vh - 150px)" : "calc(100vh - 200px)",
                }}
            >
                <img
                    src={imageUrl || "/placeholder.svg"}
                    alt={`Product ${itemId}`}
                    style={{ maxWidth: "100%", maxHeight: "100%" }}
                />
            </DialogContent>
        </Dialog>
    )
}

export default ImageModal

