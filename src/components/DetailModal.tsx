"use client"

import type React from "react"
import { useState, useEffect } from "react"
import {
    Dialog,
    DialogTitle,
    DialogContent,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    useMediaQuery,
    useTheme,
    Card,
    CardContent,
    Typography,
    Box,
    CircularProgress,
    IconButton,
} from "@mui/material"

import HighlightOffTwoToneIcon from "@mui/icons-material/HighlightOffTwoTone"

interface Product {
    sno: number
    image: string
    itemId: string
    specialId: string
    description: string
}

interface DetailModalProps {
    open: boolean
    onClose: () => void
    product: Product | null
}

interface LocationData {
    sno: number
    city: string
    district: string
    state: string
    country: string
}

interface TechnologyData {
    sno: number
    technology: string
    usage: string
    banks: number
    accounts: number
}

interface CryptoCurrencyData {
    sno: number
    name: string
    value: number
    state: string
    isValid: boolean
}

const DetailModal: React.FC<DetailModalProps> = ({ open, onClose, product }) => {
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"))
    const [locationData, setLocationData] = useState<LocationData[]>([])
    const [technologyData, setTechnologyData] = useState<TechnologyData[]>([])
    const [cryptoData, setCryptoData] = useState<CryptoCurrencyData[]>([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (open && product) {
            fetchData()
        }
    }, [open, product])

    const fetchData = async () => {
        setLoading(true)
        try {
            // Simulating API calls with setTimeout
            await new Promise((resolve) => setTimeout(resolve, 1000))

            // Sample mock data Manaki istam vachina API calls tho cheskovachu
            setLocationData([
                { sno: 1, city: "New York", district: "Manhattan", state: "NY", country: "USA" },
                { sno: 2, city: "London", district: "Westminster", state: "England", country: "UK" },
            ])
            setTechnologyData([
                { sno: 1, technology: "AI", usage: "High", banks: 50, accounts: 1000000 },
                { sno: 2, technology: "Blockchain", usage: "Medium", banks: 30, accounts: 500000 },
            ])
            setCryptoData([
                { sno: 1, name: "Bitcoin", value: 50000, state: "Active", isValid: true },
                { sno: 2, name: "Ethereum", value: 3000, state: "Active", isValid: true },
            ])
        } catch (error) {
            console.error("Error fetching data:", error)
        } finally {
            setLoading(false)
        }
    }

    if (!product) return null

    const renderImage = (imageUrl: string, itemId: string) => (
        <img
            src={`https://picsum.photos/seed/${itemId}/200/200`}
            alt={`Product ${itemId}`}
            style={{
                width: 200,
                height: 200,
                objectFit: "cover",
            }}
            onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = "/placeholder.svg?height=200&width=200"
            }}
        />
    )

    const renderTable = (title: string, headers: string[], data: any[]) => (
        <Box sx={{ mt: 4 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
                {title}
            </Typography>
            <TableContainer
                component={Paper}
                sx={{
                    overflowX: isMobile ? "auto" : "hidden",
                    maxWidth: isMobile ? "100%" : "none",
                }}
            >
                <Table sx={{ minWidth: isMobile ? 500 : "auto" }}>
                    <TableHead>
                        <TableRow>
                            {headers.map((header, index) => (
                                <TableCell
                                    key={index}
                                    sx={{ fontWeight: "bold", backgroundColor: theme.palette.primary.main, color: "white" }}
                                >
                                    {header}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.map((row, rowIndex) => (
                            <TableRow key={rowIndex}>
                                {Object.values(row).map((cell: any, cellIndex) => (
                                    <TableCell key={cellIndex}>{typeof cell === "boolean" ? (cell ? "Yes" : "No") : cell}</TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    )

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="lg"
            fullWidth
            sx={{
                "& .MuiDialog-paper": {
                    margin: { xs: 2, sm: 4 },
                },
            }}
        >
            <DialogTitle sx={{ fontWeight: "500", borderBottom: 1, borderColor: "divider" }}>Product Details</DialogTitle>

            <DialogContent sx={{ pt: 2 }}>
                {isMobile ? (
                    <Card>
                        <CardContent>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, alignItems: "center" }}>
                                {renderImage(product.image, product.itemId)}
                                <Box sx={{ textAlign: "center" }}>
                                    <Typography variant="h6" sx={{ fontWeight: "500" }}>
                                        {product.itemId}
                                    </Typography>
                                    <Typography variant="subtitle1" color="text.secondary">
                                        {product.specialId}
                                    </Typography>
                                    <Typography variant="body1">{product.description}</Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                ) : (
                    <TableContainer component={Paper} sx={{ mb: 2 }}>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: "bold", backgroundColor: theme.palette.primary.main, color: "white" }}>
                                        S.No
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: "bold", backgroundColor: theme.palette.primary.main, color: "white" }}>
                                        Image
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: "bold", backgroundColor: theme.palette.primary.main, color: "white" }}>
                                        Item ID
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: "bold", backgroundColor: theme.palette.primary.main, color: "white" }}>
                                        Special ID
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: "bold", backgroundColor: theme.palette.primary.main, color: "white" }}>
                                        Description
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow>
                                    <TableCell>{product.sno}</TableCell>
                                    <TableCell>{renderImage(product.image, product.itemId)}</TableCell>
                                    <TableCell sx={{ fontWeight: "500" }}>{product.itemId}</TableCell>
                                    <TableCell>{product.specialId}</TableCell>
                                    <TableCell>{product.description}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: 200 }}>
                        <CircularProgress />
                    </Box>
                ) : (
                    <>
                        {renderTable("Location Information", ["S.No", "City", "District", "State", "Country"], locationData)}
                        {renderTable(
                            "Technology Information",
                            ["S.No", "Technology", "Usage", "Banks", "Accounts"],
                            technologyData,
                        )}
                        {renderTable(
                            "Cryptocurrency Information",
                            ["S.No", "Cryptocurrency Name", "Currency Value", "Currency State", "Currency Valid"],
                            cryptoData,
                        )}
                    </>
                )}
            </DialogContent>
            <Box sx={{ position: "absolute", top: 8, right: 8 }}>
                <IconButton onClick={onClose} aria-label="close">
                    <HighlightOffTwoToneIcon />
                </IconButton>
            </Box>
        </Dialog>
    )
}

export default DetailModal

