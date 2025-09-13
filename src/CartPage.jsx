import{ Button, Card, CardContent, Container, Typography } from "@mui/material";
export default function CartPage({ cart, setCart }) {
  const removeFromCart = (id) => {
    setCart(cart.filter((_, index) => index !== id));
  };
console.log(cart,'cart');

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        My Cart
      </Typography>
      {cart.length === 0 ? (
        <Typography>No items in cart</Typography>
      ) : (
        cart.map((item, index) => (
          <Card
            key={index}
            sx={{ mb: 2, borderRadius: 2, boxShadow: 2 }}
          >
            <CardContent
              sx={{ display: "flex", alignItems: "center", gap: 2 }}
            >
              <img
                src={item.image}
                alt={item.title}
                style={{ width: 80, height: 80, objectFit: "contain" }}
              />
              <Typography sx={{ flexGrow: 1 }}>{item.title}</Typography>
              <Button
                color="error"
                variant="outlined"
                onClick={() => removeFromCart(index)}
              >
                Remove
              </Button>
            </CardContent>
          </Card>
        ))
      )}
    </Container>
  );
}