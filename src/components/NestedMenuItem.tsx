"use client"

import type React from "react"
import { useRef, useEffect } from "react"
import { MenuItem, Menu } from "@mui/material"
import { KeyboardArrowRight } from "@mui/icons-material"

interface NestedMenuItemProps {
    label: string
    items: string[]
    parentMenuOpen: boolean
    handleMouseLeave: () => void
    isOpen: boolean
    onSubMenuOpen: () => void
}

const NestedMenuItem: React.FC<NestedMenuItemProps> = ({
    label,
    items,
    parentMenuOpen,
    handleMouseLeave,
    isOpen,
    onSubMenuOpen,
}) => {
    const menuItemRef = useRef<HTMLLIElement>(null)

    useEffect(() => {
        if (isOpen && menuItemRef.current) {
            menuItemRef.current.focus()
        }
    }, [isOpen])

    const handleMouseEnter = () => {
        onSubMenuOpen()
    }

    const handleClick = (item: string) => {
        console.log(`Clicked on ${item}`)
        handleMouseLeave() // Closing all menus when an item is clicked
    }

    return (
        <MenuItem ref={menuItemRef} onMouseEnter={handleMouseEnter} sx={{ cursor: "default" }}>
            {label}
            <KeyboardArrowRight />
            <Menu
                anchorEl={menuItemRef.current}
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
                transformOrigin={{
                    vertical: "top",
                    horizontal: "left",
                }}
                open={isOpen && parentMenuOpen}
                onClose={handleMouseLeave}
                sx={{ pointerEvents: "none" }}
            >
                <div onMouseEnter={(e) => e.stopPropagation()} style={{ pointerEvents: "auto" }}>
                    {items.map((item, index) => (
                        <MenuItem key={index} onClick={() => handleClick(item)}>
                            {item}
                        </MenuItem>
                    ))}
                </div>
            </Menu>
        </MenuItem>
    )
}

export default NestedMenuItem

