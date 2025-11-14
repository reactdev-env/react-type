"use client"

import React, { useState } from "react"
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Menu,
    Box,
    IconButton,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    Collapse,
    useTheme,
    useMediaQuery,
} from "@mui/material"
import { KeyboardArrowDown, KeyboardArrowRight, Menu as MenuIcon } from "@mui/icons-material"
import NestedMenuItem from "./NestedMenuItem"

interface MenuItem {
    label: string
    items: string[]
}

interface MenuItems {
    [key: string]: MenuItem[]
}

const Navbar: React.FC = () => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const [menuItem, setMenuItem] = useState<string | null>(null)
    const [openSubMenu, setOpenSubMenu] = useState<string | null>(null)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [mobileSubMenuOpen, setMobileSubMenuOpen] = useState<string | null>(null)

    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down("md"))

    const handleMouseEnter = (event: React.MouseEvent<HTMLElement>, item: string) => {
        if (!isMobile) {
            setAnchorEl(event.currentTarget)
            setMenuItem(item)
        }
    }

    const handleMouseLeave = () => {
        if (!isMobile) {
            setAnchorEl(null)
            setMenuItem(null)
            setOpenSubMenu(null)
        }
    }

    const handleSubMenuOpen = (label: string) => {
        setOpenSubMenu(label)
    }

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen)
    }

    const handleMobileSubMenuToggle = (label: string) => {
        setMobileSubMenuOpen(mobileSubMenuOpen === label ? null : label)
    }

    const menuItems: MenuItems = {
        A: [
            { label: "Electronics", items: ["Phones", "Laptops", "Tablets"] },
            { label: "Clothing", items: ["Men", "Women", "Kids"] },
            { label: "Books", items: ["Fiction", "Non-fiction", "Educational"] },
        ],
        B: [
            { label: "Consulting", items: ["IT Consulting", "Business Consulting", "Financial Consulting"] },
            { label: "Design", items: ["Graphic Design", "UX/UI Design", "Industrial Design"] },
            { label: "Development", items: ["Web Development", "Mobile Development", "Software Development"] },
        ],
        C: [
            { label: "Company", items: ["History", "Mission", "Vision"] },
            { label: "Team", items: ["Management", "Developers", "Designers"] },
            { label: "Careers", items: ["Open Positions", "Internships", "Benefits"] },
        ],
    }

    const drawer = (
        <List>
            {Object.entries(menuItems).map(([key, value]) => (
                <React.Fragment key={key}>
                    <ListItemButton onClick={() => handleMobileSubMenuToggle(key)}>
                        <ListItemText primary={key} />
                        {mobileSubMenuOpen === key ? <KeyboardArrowDown /> : <KeyboardArrowRight />}
                    </ListItemButton>
                    <Collapse in={mobileSubMenuOpen === key} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            {value.map((item, index) => (
                                <ListItemButton key={index} sx={{ pl: 4 }}>
                                    <ListItemText primary={item.label} />
                                </ListItemButton>
                            ))}
                        </List>
                    </Collapse>
                </React.Fragment>
            ))}
        </List>
    )

    return (
        <AppBar position="static">
            <Toolbar sx={{ display: "flex", justifyContent: "flex-start", alignItems: "center" }}>
                <Typography
                    variant="h6"
                    component="div"
                    sx={{
                        marginRight: { xs: 2, md: 20 },
                        fontSize: { xs: "1.25rem", md: "1.5rem" },
                    }}
                >
                    NG
                </Typography>
                {isMobile ? (
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ ml: "auto" }}
                    >
                        <MenuIcon />
                    </IconButton>
                ) : (
                    <Box sx={{ display: "flex" }}>
                        {Object.entries(menuItems).map(([key, value]) => (
                            <Box key={key} onMouseEnter={(e) => handleMouseEnter(e, key)} onMouseLeave={handleMouseLeave}>
                                <Button
                                    color="inherit"
                                    sx={{
                                        textTransform: "capitalize",
                                        display: "flex",
                                        alignItems: "center",
                                        fontSize: { sm: "0.875rem", md: "1rem" },
                                        padding: { sm: "6px 8px", md: "8px 16px" },
                                    }}
                                >
                                    {key}
                                    <KeyboardArrowDown sx={{ ml: 0.5, fontSize: { sm: 16, md: 20 } }} />
                                </Button>
                                <Menu
                                    anchorEl={anchorEl}
                                    open={Boolean(anchorEl) && menuItem === key}
                                    onClose={handleMouseLeave}
                                    MenuListProps={{
                                        onMouseLeave: handleMouseLeave,
                                    }}
                                    sx={{ pointerEvents: "none" }}
                                    anchorOrigin={{
                                        vertical: "bottom",
                                        horizontal: "left",
                                    }}
                                    transformOrigin={{
                                        vertical: "top",
                                        horizontal: "left",
                                    }}
                                >
                                    <Box sx={{ pointerEvents: "auto" }}>
                                        {Array.isArray(value) &&
                                            value.map((item, index) => (
                                                <NestedMenuItem
                                                    key={index}
                                                    label={item.label}
                                                    items={item.items}
                                                    parentMenuOpen={Boolean(anchorEl) && menuItem === key}
                                                    handleMouseLeave={handleMouseLeave}
                                                    isOpen={openSubMenu === item.label}
                                                    onSubMenuOpen={() => handleSubMenuOpen(item.label)}
                                                />
                                            ))}
                                    </Box>
                                </Menu>
                            </Box>
                        ))}
                    </Box>
                )}
            </Toolbar>
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                ModalProps={{
                    keepMounted: true,
                }}
                sx={{
                    display: { xs: "block", md: "none" },
                    "& .MuiDrawer-paper": { boxSizing: "border-box", width: 240 },
                }}
            >
                {drawer}
            </Drawer>
        </AppBar>
    )
}

export default Navbar

