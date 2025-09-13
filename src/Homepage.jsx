import { AppBar, Box, TextField } from "@mui/material";
import { useEffect, useState } from "react"
import { useNavigate } from 'react-router-dom';
import discount from './discount.png'

import { Toolbar, Typography, Button, Container, Grid, Card, CardMedia, CardContent } from "@mui/material";

export default function Homepage({ cart, setCart }) {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [filteredProducts, setFilteredProducts] = useState([]);

    const navigate = useNavigate();
    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then(res => res.json())
            .then(json => {
                setProducts(json);
                setFilteredProducts(json);
            })
    }, [])
    const addToCart = (product) => {
        setCart([...cart, product]);
        alert("Item added to cart");
    }
    const handleLogin = () => {
        navigate("/cart");

    };
    const handleLogot = () => {
        navigate("/");
    };
 const handleSearch = (value) => {
    const filtered = products.filter((item) =>
        item.title.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredProducts(filtered);
 }
    return <>
        <AppBar position="sticky" sx={{ backgroundColor: "#ffffffe8", color: "black" }}>
            <Toolbar sx={{ gap: "30%" }}>
                <Typography variant="h6" sx={{ flexGrow: 1, fontSize: 'x-large', fontWeight: '900' }}>
                    ZOMATO
                </Typography>
                <TextField
                    label="Search for restaurants and food"
                    size="small"
                    sx={{ width: '250px' }}
                    onChange={(e) => {
                        const value = e.target.value;
                        setSearch(value);
                        handleSearch(value);
                    }}
                    value={search}
                />
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button color="" variant="outlined" onClick={handleLogot}>
                        Logout
                    </Button>
                    <Button color="primary" variant="contained" onClick={handleLogin}>
                        Cart ({cart.length})
                    </Button>
                </Box>

            </Toolbar>
        </AppBar>
        <Container sx={{ marginLeft: '250px' }} >
            <Grid container spacing={3}>
                <CardMedia
                    component="img"
                    height="220"
                    image={discount}
                    sx={{ paddingTop: '15px', width: '80%' }}
                />
                {filteredProducts.map((item) => (
                    <Grid item sx={{ width: '300px' }} key={item.id}>
                        <Card sx={{ height: "100%", borderRadius: 3, boxShadow: 4 }}>
                            <CardMedia
                                component="img"
                                height="220"
                                image={item.image}
                                alt={item.title}
                                sx={{ objectFit: "contain", p: 2, width: 200, height: 120 }}
                            />
                            <CardContent>
                                <Typography variant="h6" gutterBottom noWrap>
                                    {item.title}
                                </Typography>
                                <Typography variant="body1" color="text.secondary">
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliqui
                                </Typography>
                                <Typography variant="body1" color="text.secondary">
                                    ${item.price}
                                </Typography>
                                <Button
                                    variant="contained"
                                    color="error"
                                    sx={{ mt: 2 }}
                                    fullWidth
                                    onClick={() => addToCart(item)}
                                >
                                    Add to Cart
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    </>
}
