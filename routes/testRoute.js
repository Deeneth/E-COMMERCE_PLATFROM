const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Server is running',
        timestamp: new Date().toISOString(),
        endpoints: {
            auth: {
                register: 'POST /api/auth/register',
                login: 'POST /api/auth/login'
            },
            products: {
                getAll: 'GET /api/getproduct',
                create: 'POST /api/postProduct (Admin)',
                update: 'PUT /api/updateProduct/:id (Admin)',
                delete: 'DELETE /api/deleteProduct/:id (Admin)'
            }
        }
    });
});

module.exports = router;