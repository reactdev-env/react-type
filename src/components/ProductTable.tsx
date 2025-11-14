"use client"

import type React from "react"
import { useState, useEffect } from "react"
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    TablePagination,
    TextField,
    Button,
    Box,
    Card,
    CardContent,
    Typography,
    Skeleton,
    useMediaQuery,
    useTheme,
    Grid,
} from "@mui/material"
import { faker } from "@faker-js/faker"
import DetailModal from "./DetailModal"
import ImageModal from "./ImageModal"

interface Product {
    sno: number
    image: string
    itemId: string
    specialId: string
    description: string
}

const generateMockData = (count: number): Product[] => {
    return Array.from({ length: count }, (_, index) => ({
        sno: index + 1,
        image: faker.image.url(),
        itemId: faker.string.alphanumeric(8).toUpperCase(),
        specialId: faker.string.alphanumeric(10).toUpperCase(),
        description: faker.commerce.productDescription(),
    }))
}

const ProductTable: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([])
    const [page, setPage] = useState(0)
    const [rowsPerPage, setRowsPerPage] = useState(10)
    const [searchTerm, setSearchTerm] = useState("")
    const [modalOpen, setModalOpen] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [imageModalOpen, setImageModalOpen] = useState(false)
    const [selectedImage, setSelectedImage] = useState<{ url: string; itemId: string } | null>(null)

    const theme = useTheme()
    const isXsScreen = useMediaQuery(theme.breakpoints.only("xs"))
    const isSmScreen = useMediaQuery(theme.breakpoints.only("sm"))
    const isMdScreen = useMediaQuery(theme.breakpoints.only("md"))

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true)
            await new Promise((resolve) => setTimeout(resolve, 1000))
            const data = generateMockData(50)
            setProducts(data)
            setLoading(false)
        }
        fetchData()
    }, [])

    const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage)
    }

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(Number.parseInt(event.target.value, 10))
        setPage(0)
    }

    const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value)
        setPage(0)
    }

    const handleImageClick = (imageUrl: string, itemId: string) => {
        setSelectedImage({ url: imageUrl, itemId })
        setImageModalOpen(true)
    }

    const filteredProducts = products.filter(
        (product) =>
            product.itemId.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.specialId.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase()),
    )

    const handleViewDetails = (product: Product) => {
        setSelectedProduct(product)
        setModalOpen(true)
    }

    const renderImage = (imageUrl: string, itemId: string) => (
        <img
            src={`https://picsum.photos/seed/${itemId}/200/200`}
            alt={`Product ${itemId}`}
            style={{
                width: "100%",
                maxWidth: "100px",
                height: "auto",
                objectFit: "cover",
                cursor: "pointer",
                transition: "transform 0.2s ease",
            }}
            onClick={() => handleImageClick(`https://picsum.photos/seed/${itemId}/800/800`, itemId)}
            onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = "/placeholder.svg?height=200&width=200"
            }}
        />
    )

    const renderTableView = () => (
        <TableContainer component={Paper} elevation={3}>
            <Table sx={{ minWidth: 300 }} aria-label="product table">
                <TableHead>
                    <TableRow>
                        {!isXsScreen && (
                            <TableCell
                                sx={{
                                    fontWeight: "bold",
                                    backgroundColor: theme.palette.primary.main,
                                    color: "white",
                                    padding: "16px",
                                }}
                            >
                                S.No
                            </TableCell>
                        )}
                        <TableCell
                            sx={{ fontWeight: "bold", backgroundColor: theme.palette.primary.main, color: "white", padding: "16px" }}
                        >
                            Image
                        </TableCell>
                        <TableCell
                            sx={{ fontWeight: "bold", backgroundColor: theme.palette.primary.main, color: "white", padding: "16px" }}
                        >
                            Item ID
                        </TableCell>
                        {!isXsScreen && !isSmScreen && (
                            <TableCell
                                sx={{
                                    fontWeight: "bold",
                                    backgroundColor: theme.palette.primary.main,
                                    color: "white",
                                    padding: "16px",
                                }}
                            >
                                Special ID
                            </TableCell>
                        )}
                        {!isXsScreen && !isSmScreen && !isMdScreen && (
                            <TableCell
                                sx={{
                                    fontWeight: "bold",
                                    backgroundColor: theme.palette.primary.main,
                                    color: "white",
                                    padding: "16px",
                                }}
                            >
                                Description
                            </TableCell>
                        )}
                        <TableCell
                            sx={{ fontWeight: "bold", backgroundColor: theme.palette.primary.main, color: "white", padding: "16px" }}
                        >
                            Details
                        </TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {loading
                        ? Array.from(new Array(rowsPerPage)).map((_, index) => (
                            <TableRow key={index}>
                                {!isXsScreen && (
                                    <TableCell>
                                        <Skeleton animation="wave" />
                                    </TableCell>
                                )}
                                <TableCell>
                                    <Skeleton animation="wave" variant="rectangular" width={50} height={50} />
                                </TableCell>
                                <TableCell>
                                    <Skeleton animation="wave" />
                                </TableCell>
                                {!isXsScreen && !isSmScreen && (
                                    <TableCell>
                                        <Skeleton animation="wave" />
                                    </TableCell>
                                )}
                                {!isXsScreen && !isSmScreen && !isMdScreen && (
                                    <TableCell>
                                        <Skeleton animation="wave" />
                                    </TableCell>
                                )}
                                <TableCell>
                                    <Skeleton animation="wave" width={100} />
                                </TableCell>
                            </TableRow>
                        ))
                        : filteredProducts.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((product) => (
                            <TableRow
                                key={product.itemId}
                                sx={{
                                    "&:nth-of-type(odd)": { backgroundColor: theme.palette.action.hover },
                                    transition: "background-color 0.2s ease",
                                    "&:hover": {
                                        backgroundColor: theme.palette.action.selected,
                                    },
                                }}
                            >
                                {!isXsScreen && <TableCell sx={{ padding: "16px" }}>{product.sno}</TableCell>}
                                <TableCell sx={{ padding: "16px" }}>{renderImage(product.image, product.itemId)}</TableCell>
                                <TableCell sx={{ padding: "16px", fontWeight: "500" }}>{product.itemId}</TableCell>
                                {!isXsScreen && !isSmScreen && <TableCell sx={{ padding: "16px" }}>{product.specialId}</TableCell>}
                                {!isXsScreen && !isSmScreen && !isMdScreen && (
                                    <TableCell sx={{ padding: "16px" }}>{product.description}</TableCell>
                                )}
                                <TableCell sx={{ padding: "16px" }}>
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        onClick={() => handleViewDetails(product)}
                                        size="small"
                                        sx={{
                                            textTransform: "none",
                                            boxShadow: "none",
                                            "&:hover": {
                                                boxShadow: "none",
                                            },
                                        }}
                                    >
                                        View
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                </TableBody>
            </Table>
        </TableContainer>
    )

    const renderCardView = () => (
        <Grid container spacing={2}>
            {loading
                ? Array.from(new Array(rowsPerPage)).map((_, index) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                        <Skeleton animation="wave" variant="rectangular" height={200} />
                    </Grid>
                ))
                : filteredProducts.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((product) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={product.itemId}>
                        <Card
                            sx={{
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                                "&:hover": {
                                    transform: "translateY(-2px)",
                                    boxShadow: theme.shadows[4],
                                },
                            }}
                        >
                            <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
                                <Box sx={{ mb: 2, display: "flex", justifyContent: "center" }}>
                                    {renderImage(product.image, product.itemId)}
                                </Box>
                                <Typography variant="subtitle1" sx={{ fontWeight: "500" }}>
                                    {product.itemId}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {product.specialId}
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 2, flexGrow: 1 }}>
                                    {product.description}
                                </Typography>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={() => handleViewDetails(product)}
                                    size="small"
                                    sx={{
                                        textTransform: "none",
                                        boxShadow: "none",
                                        "&:hover": {
                                            boxShadow: "none",
                                        },
                                    }}
                                >
                                    View Details
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
        </Grid>
    )

    return (
        <Box sx={{ width: "100%", overflow: "hidden", mx: "auto" }}>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    mb: 2,
                    position: "sticky",
                    top: 0,
                    zIndex: 1,
                    backgroundColor: "background.default",
                    padding: "16px 0",
                }}
            >
                <TextField
                    placeholder="Search by Item ID, Special ID, or Description"
                    variant="outlined"
                    value={searchTerm}
                    onChange={handleSearch}
                    size="small"
                    sx={{
                        width: { xs: "100%", sm: "300px" },
                        "& .MuiOutlinedInput-root": {
                            backgroundColor: "background.paper",
                        },
                    }}
                />
            </Box>
            {isXsScreen ? renderCardView() : renderTableView()}
            <TablePagination
                rowsPerPageOptions={[5, 10, 25, 50]}
                component="div"
                count={filteredProducts.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                sx={{
                    position: "sticky",
                    bottom: 0,
                    backgroundColor: "background.paper",
                    borderTop: 1,
                    borderColor: "divider",
                }}
            />
            <DetailModal open={modalOpen} onClose={() => setModalOpen(false)} product={selectedProduct} />
            {selectedImage && (
                <ImageModal
                    open={imageModalOpen}
                    onClose={() => setImageModalOpen(false)}
                    imageUrl={selectedImage.url}
                    itemId={selectedImage.itemId}
                />
            )}
        </Box>
    )
}

export default ProductTable

