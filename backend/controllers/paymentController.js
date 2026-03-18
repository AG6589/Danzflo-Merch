const Stripe = require('stripe');

const createCheckoutSession = async (req, res) => {
    try {
        const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
        const { cartItems } = req.body;

        if (!cartItems || cartItems.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        const lineItems = cartItems.map((item) => ({
            price_data: {
                currency: 'usd',
                product_data: {
                    name: item.title,
                },
                unit_amount: Math.round(item.price * 100),
            },
            quantity: item.quantity,
        }));

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            success_url: `${process.env.FRONTEND_URL}/success`,
            cancel_url: `${process.env.FRONTEND_URL}/checkout?canceled=true`,
        });

        res.json({ id: session.id, url: session.url });
    } catch (error) {
        // Fallback for development/demo if Stripe key is placeholder
        if (process.env.STRIPE_SECRET_KEY === 'sk_test_1234567890') {
             return res.json({ 
                id: 'mock_session_id', 
                url: `${process.env.FRONTEND_URL}/success` 
            });
        }
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createCheckoutSession };
