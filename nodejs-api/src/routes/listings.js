const express = require('express');
const ListingController = require('../controllers/ListingController');

const router = express.Router();

// CRUD routes for listings
router.get('/', ListingController.getAllListings);
router.get('/:id', ListingController.getListingById);
router.post('/', ListingController.createListing);
router.put('/:id', ListingController.updateListing);
router.delete('/:id', ListingController.deleteListing);

module.exports = router;