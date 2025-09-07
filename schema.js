const joi = require('joi');

module.exports.listingSchema = joi.object({
    listing:joi.object({
        title:joi.string().required(),
        description:joi.string().required(),
        country:joi.string().required(),
        location:joi.string().required().min(1),
        price:joi.number().required().min(0),
        image:joi.string().required()

    })
})