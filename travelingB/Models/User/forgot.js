const moongoose = require('mongoose');

const forgotSchema = new moongoose.Schema({
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    }
});
module.exports = moongoose.model('forgot', forgotSchema);