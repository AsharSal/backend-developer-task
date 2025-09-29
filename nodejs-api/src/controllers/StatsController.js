const { Agent } = require('../models/mongoose/schemas');
const { asyncHandler, ApiError } = require('../utils/errorHandler');

class StatsController {
  
  static getActiveAgents = asyncHandler(async (req, res) => {
    try {
      const pipeline = [
        // Start with active agents only
        {
          $match: { active: true }
        },
        {
          $lookup: {
            from: 'listings',
            let: { agentId: '$_id' },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $and: [
                      { $eq: ['$agentId', '$$agentId'] },
                      { $gt: ['$price', 300000] } // Only listings > 300,000
                    ]
                  }
                }
              }
            ],
            as: 'qualifiedListings'
          }
        },
        
        {
          $addFields: {
            listingCount: { $size: '$qualifiedListings' }
          }
        },
        
        {
          $addFields: {
            listingIds: { 
              $map: { 
                input: '$qualifiedListings', 
                as: 'listing', 
                in: '$$listing._id' 
              } 
            }
          }
        },
        
        {
          $lookup: {
            from: 'views',
            let: { listingIds: '$listingIds' },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $in: ['$listingId', '$$listingIds']
                  }
                }
              }
            ],
            as: 'views'
          }
        },
        
        // Calculate total views
        {
          $addFields: {
            totalViews: { 
              $sum: '$views.views'
            }
          }
        },
        
        // Sort by total views descending
        {
          $sort: { totalViews: -1 }
        },
        
        {
          $project: {
            _id: 0,
            agent: '$name',
            listings: '$listingCount',
            totalViews: '$totalViews'
          }
        }
      ];

      const result = await Agent.aggregate(pipeline).exec();
      
      res.json(result);
      
    } catch (error) {
      throw new ApiError(`Error fetching active agents: ${error.message}`, 500);
    }
  });
}

module.exports = StatsController;