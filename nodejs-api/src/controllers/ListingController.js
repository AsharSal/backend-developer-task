const Listing = require('../models/sequelize/Listing');
const { Op } = require('sequelize');
const { 
  ApiError, 
  createSuccessResponse, 
  asyncHandler 
} = require('../utils/errorHandler');

class ListingController {
  // GET /api/listings
  static getAllListings = asyncHandler(async (req, res) => {
    // Build Sequelize query options
    const options = {};
    
    // Add filters if provided
    if (req.query.city) {
      options.where = { ...options.where, city: req.query.city.toLowerCase() };
    }
    if (req.query.minPrice) {
      options.where = { ...options.where, price: { [Op.gte]: req.query.minPrice } };
    }
    if (req.query.maxPrice) {
      options.where = { ...options.where, price: { [Op.lte]: req.query.maxPrice } };
    }
    if (req.query.bedrooms) {
      options.where = { ...options.where, bedrooms: req.query.bedrooms };
    }
    
    const listings = await Listing.findAll(options);
    
    res.json(createSuccessResponse(
      listings,
      `Retrieved ${listings.length} listings`
    ));
  });

  // GET /api/listings/:id
  static getListingById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    
    const listing = await Listing.findByPk(id);
    
    if (!listing) {
      throw new ApiError('Listing not found', 404);
    }
    
    res.json(createSuccessResponse(
      listing,
      'Listing retrieved successfully'
    ));
  });

  // POST /api/listings
  static createListing = asyncHandler(async (req, res) => {
    const { title, city, price, bedrooms, agent_id } = req.body;
    
    // Sequelize model will handle validation
    const listing = await Listing.create({
      title,
      city,
      price,
      bedrooms,
      agent_id
    });
    
    res.status(201).json(createSuccessResponse(
      listing,
      'Listing created successfully'
    ));
  });

  // PUT /api/listings/:id
  static updateListing = asyncHandler(async (req, res) => {
    const { id } = req.params;
    
    const listing = await Listing.findByPk(id);
    
    if (!listing) {
      throw new ApiError('Listing not found', 404);
    }
    
    // Update only provided fields
    const updateData = {};
    if (req.body.title !== undefined) updateData.title = req.body.title;
    if (req.body.city !== undefined) updateData.city = req.body.city;
    if (req.body.price !== undefined) updateData.price = req.body.price;
    if (req.body.bedrooms !== undefined) updateData.bedrooms = req.body.bedrooms;
    if (req.body.agent_id !== undefined) updateData.agent_id = req.body.agent_id;
    
    await listing.update(updateData);
    
    res.json(createSuccessResponse(
      listing,
      'Listing updated successfully'
    ));
  });

  // DELETE /api/listings/:id
  static deleteListing = asyncHandler(async (req, res) => {
    const { id } = req.params;
    
    const listing = await Listing.findByPk(id);
    
    if (!listing) {
      throw new ApiError('Listing not found', 404);
    }
    
    await listing.destroy();
    
    res.json(createSuccessResponse(
      null,
      'Listing deleted successfully'
    ));
  });
}

module.exports = ListingController;